<template>
  <div>
    <!-- Thành công -->
    <div v-if="status === 'success'" class="py-4 text-center" role="status">
      <span class="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-terra-gold/20 text-terra-gold">
        <BrandIcon name="check" :size="30" />
      </span>
      <h3 class="font-serif text-2xl font-bold" :class="dark ? 'text-terra-gold-light' : 'text-terra-ink'">{{ t('form.successTitle') }}</h3>
      <p class="mt-3 leading-relaxed" :class="dark ? 'text-terra-light' : 'text-terra-dark'">
        {{ t('form.successText') }}
        <a :href="`tel:${company.hotline}`" class="font-bold underline underline-offset-2" :class="dark ? 'text-terra-gold-light' : 'text-terra-red'">{{ company.hotlineText }}</a>.
      </p>
      <button type="button" class="mt-6 text-sm underline underline-offset-4" :class="dark ? 'text-terra-light' : 'text-terra-mid'" @click="reset">{{ t('form.again') }}</button>
    </div>

    <!-- Form -->
    <form v-else novalidate class="space-y-5" @submit.prevent="submit">
      <div v-if="!project">
        <label :for="id('project')" class="mb-1 block text-sm font-semibold" :class="labelClass">{{ t('form.project') }}</label>
        <select :id="id('project')" v-model="projectCode" :class="inputClass" required>
          <option value="" disabled>{{ t('form.chooseProject') }}</option>
          <option v-for="p in projectOptions" :key="p.code" :value="p.code">{{ p.label }}</option>
        </select>
      </div>

      <div v-if="interests.length">
        <label :for="id('interest')" class="mb-1 block text-sm font-semibold" :class="labelClass">{{ t('form.interest') }} <span class="font-normal opacity-70">{{ t('form.optional') }}</span></label>
        <select :id="id('interest')" v-model="form.interest" :class="inputClass">
          <option value="">{{ t('form.notChosen') }}</option>
          <option v-for="o in interests" :key="o" :value="o">{{ o }}</option>
        </select>
      </div>

      <div>
        <label :for="id('name')" class="mb-1 block text-sm font-semibold" :class="labelClass">{{ t('form.name') }}</label>
        <input :id="id('name')" v-model="form.fullName" type="text" autocomplete="name" maxlength="100" :placeholder="t('form.namePh')" :class="[inputClass, errors.fullName ? errorBorder : '']" :aria-invalid="!!errors.fullName" :aria-describedby="errors.fullName ? id('name-err') : undefined" />
        <p v-if="errors.fullName" :id="id('name-err')" class="mt-1 text-sm text-terra-red-blush">{{ errors.fullName }}</p>
      </div>

      <div>
        <label :for="id('phone')" class="mb-1 block text-sm font-semibold" :class="labelClass">{{ t('form.phone') }}</label>
        <input :id="id('phone')" v-model="form.phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" :placeholder="t('form.phonePh')" :class="[inputClass, errors.phone ? errorBorder : '']" :aria-invalid="!!errors.phone" :aria-describedby="errors.phone ? id('phone-err') : undefined" />
        <p v-if="errors.phone" :id="id('phone-err')" class="mt-1 text-sm text-terra-red-blush">{{ errors.phone }}</p>
      </div>

      <!-- Bẫy bot: người thật không thấy ô này -->
      <div class="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>Website <input v-model="form.website" type="text" tabindex="-1" autocomplete="off" /></label>
      </div>

      <p v-if="serverError" class="rounded-sm border border-terra-red-soft/60 bg-terra-red/10 px-3 py-2 text-sm" :class="dark ? 'text-terra-red-blush' : 'text-terra-red'" role="alert">
        {{ serverError }}
      </p>

      <button type="submit" :disabled="status === 'sending'" class="w-full bg-terra-red px-6 py-4 font-bold text-white shadow-lg transition-colors hover:bg-terra-red-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-terra-gold-light focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70" :class="dark ? 'focus-visible:ring-offset-terra-ink' : ''">
        {{ status === 'sending' ? t('form.sending') : (ctaLabel || t('form.cta')) }}
      </button>

      <p class="text-xs leading-relaxed" :class="dark ? 'text-terra-gray' : 'text-terra-mid'">
        {{ t('form.privacy') }}
        <router-link :to="lp('/chinh-sach-bao-mat')" class="underline underline-offset-2 hover:text-terra-red" target="_blank">{{ t('footer.privacy') }}</router-link>
      </p>
    </form>
  </div>
</template>

<script setup>
import { computed, reactive, ref, watch } from 'vue'
import BrandIcon from './BrandIcon.vue'
import { company } from '@/data/company'
import { qterra, qterraI18n } from '@/data/qterra'
import { simona, simonaI18n } from '@/data/simona'
import { thesailing, thesailingI18n } from '@/data/thesailing'
import { oceanresort, oceanresortI18n } from '@/data/oceanresort'
import { altara, altaraI18n } from '@/data/altara'
import { cyraestero, cyraesteroI18n } from '@/data/cyraestero'
import { locale, localize, lp, t } from '@/i18n'
import { registerLead } from '@/utils/api'
import { markSubmitted } from '@/utils/leadStatus'
import { isValidPhone, normalizePhone } from '@/utils/phone'
import { attributionNote, trackEvent } from '@/utils/tracking'

const props = defineProps({
  project: { type: String, default: '' }, // 'SimonaHeights' | 'QTerra' | '' (cho khách tự chọn)
  presetInterest: { type: String, default: '' },
  source: { type: String, default: 'form' }, // vị trí nút/form để đo hiệu quả (hero, bảng giá, modal...)
  ctaLabel: { type: String, default: '' }, // trống = dùng chữ mặc định theo ngôn ngữ
  tone: { type: String, default: 'light' } // light | dark
})
const emit = defineEmits(['success'])

const dark = computed(() => props.tone === 'dark')
// Danh sách dự án + loại sản phẩm theo ngôn ngữ đang chọn
const projectOptions = computed(() =>
  [
    [simona, simonaI18n],
    [qterra, qterraI18n],
    [thesailing, thesailingI18n],
    [oceanresort, oceanresortI18n],
    [altara, altaraI18n],
    [cyraestero, cyraesteroI18n]
  ].map(([base, tr]) => {
    const p = localize(base, tr)
    return { code: p.code, label: p.name, interests: p.productOptions || [] }
  })
)

const projectCode = ref(props.project)
const form = reactive({ fullName: '', phone: '', interest: props.presetInterest, website: '' })
const errors = reactive({ fullName: '', phone: '' })
const status = ref('idle') // idle | sending | success
const serverError = ref('')

const interests = computed(() => projectOptions.value.find((p) => p.code === projectCode.value)?.interests || [])

watch(
  () => props.project,
  (v) => {
    projectCode.value = v
  }
)
watch(
  () => props.presetInterest,
  (v) => {
    form.interest = v
  }
)
watch(projectCode, () => {
  if (!interests.value.includes(form.interest)) form.interest = ''
})

// id duy nhất cho mỗi form để label trỏ đúng khi có nhiều form trên cùng trang
const uid = Math.random().toString(36).slice(2, 7)
const id = (name) => `lead-${uid}-${name}`

const labelClass = computed(() => (dark.value ? 'text-terra-light' : 'text-terra-ink'))
const errorBorder = 'border-terra-red-soft'
const inputClass = computed(() =>
  [
    'w-full rounded-sm border bg-transparent px-3 py-3 transition-colors focus:outline-none focus:ring-2',
    dark.value
      ? 'border-terra-gold/40 text-white placeholder-terra-gray focus:border-terra-gold focus:ring-terra-gold/40 [&>option]:text-terra-ink'
      : 'border-terra-gold/50 text-terra-ink placeholder-terra-gray focus:border-terra-gold-dark focus:ring-terra-gold/40'
  ].join(' ')
)

const validate = () => {
  errors.fullName = form.fullName.trim().length >= 2 ? '' : t('form.errName')
  errors.phone = isValidPhone(form.phone) ? '' : t('form.errPhone')
  if (!projectCode.value) {
    serverError.value = t('form.errProject')
    return false
  }
  return !errors.fullName && !errors.phone
}

const buildNotes = () => {
  const parts = []
  // Ghi chú cho đội kinh doanh luôn bằng tiếng Việt + ghi rõ ngôn ngữ khách dùng
  if (locale.value !== 'vi') parts.push(`Ngôn ngữ: ${locale.value.toUpperCase()} (khách nước ngoài)`)
  if (form.interest) parts.push(`Quan tâm: ${form.interest}`)
  parts.push(`Vị trí form: ${props.source}`)
  parts.push(`Trang: ${window.location.pathname}`)
  const attr = attributionNote()
  if (attr) parts.push(attr)
  return parts.join(' | ')
}

const reset = () => {
  status.value = 'idle'
  form.fullName = ''
  form.phone = ''
  serverError.value = ''
}

const submit = async () => {
  serverError.value = ''
  if (!validate()) return

  // Bot điền ô ẩn: giả vờ thành công, không gửi lên server
  if (form.website) {
    status.value = 'success'
    return
  }

  status.value = 'sending'
  try {
    await registerLead({
      fullName: form.fullName.trim(),
      phone: normalizePhone(form.phone),
      targetProject: projectCode.value,
      notes: buildNotes()
    })
    const evt = { project: projectCode.value, interest: form.interest || 'none', source: props.source }
    trackEvent('Submit_Consultation', evt) // tên sự kiện theo file yêu cầu đo lường
    trackEvent('generate_lead', evt) // sự kiện chuẩn GA4 / Meta "Lead"
    markSubmitted() // không hiện lại bảng đăng ký tự bật lên
    status.value = 'success'
    emit('success')
  } catch (err) {
    status.value = 'idle'
    const body = err?.response?.data
    const firstFieldError = body?.data && typeof body.data === 'object' ? Object.values(body.data)[0] : ''
    // Lỗi từ máy chủ viết bằng tiếng Việt -> chỉ hiển thị nguyên văn ở trang tiếng Việt
    serverError.value = err?.response
      ? (locale.value === 'vi' ? firstFieldError || body?.message : '') || t('form.errServer')
      : t('form.errNetwork', { phone: company.hotlineText })
  }
}
</script>
