<template>
  <section id="phap-ly" class="border-t border-terra-gold/30 bg-white py-14 md:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading :sub="t('docs.sub')">{{ t('docs.title') }}</SectionHeading>

      <div class="mt-10 grid gap-8 lg:grid-cols-2">
        <div v-for="col in cols" :key="col.key" class="rounded-sm border border-terra-gold/30 bg-terra-paper p-5 md:p-7">
          <h3 class="flex items-center gap-2 font-serif text-xl font-bold text-terra-ink md:text-2xl">
            <span class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-terra-red text-white"><BrandIcon :name="col.icon" :size="18" /></span>
            {{ col.label }}
          </h3>
          <ul class="mt-5 space-y-3">
            <li v-for="d in col.items" :key="d.href">
              <a :href="d.href" target="_blank" rel="noopener" class="group flex items-start gap-3 rounded-sm border border-transparent bg-white p-4 shadow-sm transition-colors hover:border-terra-red" @click="track(d)">
                <span class="mt-0.5 shrink-0 rounded bg-terra-red/10 px-1.5 py-0.5 text-[10px] font-bold uppercase text-terra-red">{{ d.external ? 'Link' : 'PDF' }}</span>
                <span class="min-w-0 flex-1">
                  <span class="block font-semibold text-terra-ink group-hover:text-terra-red">{{ d.title }}</span>
                  <span v-if="d.note" class="mt-1 block text-xs text-terra-mid">{{ d.note }}</span>
                </span>
                <span class="shrink-0 text-xs font-bold text-terra-gold-dark group-hover:text-terra-red">{{ t('docs.view') }} ↗</span>
              </a>
            </li>
            <li v-if="!col.items.length" class="rounded-sm bg-white p-4 text-sm text-terra-mid">
              <button type="button" class="font-semibold text-terra-red underline underline-offset-4" @click="ask(col.label)">{{ t('docs.request') }}</button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import axios from 'axios'
import BrandIcon from './BrandIcon.vue'
import SectionHeading from './SectionHeading.vue'
import { projectDocs } from '@/data/projectDocs'
import { useLeadModal } from '@/composables/useLeadModal'
import { API_BASE, assetUrl } from '@/utils/assets'
import { trackEvent } from '@/utils/tracking'
import { t } from '@/i18n'

const props = defineProps({ projectCode: { type: String, required: true } })
const cfg = projectDocs[props.projectCode] || { files: [], links: [] }
const adminDocs = ref({ legal: [], policy: [] })

const normalize = (type) => [
  ...(cfg.files || []).filter((f) => f.type === type).map((f) => ({ title: f.title, note: f.note, href: f.src })),
  ...(cfg.links || []).filter((f) => f.type === type).map((f) => ({ title: f.title, note: f.note, href: f.href, external: true })),
  ...adminDocs.value[type]
]
const legal = computed(() => normalize('legal'))
const policy = computed(() => normalize('policy'))
const cols = computed(() => [
  { key: 'legal', label: t('docs.legal'), icon: 'shield', items: legal.value },
  { key: 'policy', label: t('docs.policy'), icon: 'tag', items: policy.value }
])

const { openLead } = useLeadModal()
const ask = (what) => openLead({ project: props.projectCode, interest: what, source: 'docs-request' })
const track = (d) => trackEvent('View_Document', { project: props.projectCode, document: d.title })

onMounted(async () => {
  const get = (cat) => axios.get(`${API_BASE}/public/media/${props.projectCode}/${cat}`).then((r) => r.data?.data || []).catch(() => [])
  const [l, p] = await Promise.all([get('LEGAL'), get('SALES_POLICY')])
  const map = (list) => list.map((m) => ({ title: m.caption || m.altText || 'Tài liệu', href: assetUrl(m.filePath) }))
  adminDocs.value = { legal: map(l), policy: map(p) }
})
</script>
