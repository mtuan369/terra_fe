<template>
  <div class="space-y-5">
    <!-- Điểm SEO -->
    <div class="rounded-lg border bg-white p-4 text-center shadow-sm" :class="result.score >= 75 ? 'border-green-400' : result.score >= 50 ? 'border-amber-400' : 'border-red-400'">
      <p class="text-xs font-bold uppercase tracking-wider text-gray-500">Điểm SEO</p>
      <p class="text-4xl font-black" :class="scoreColor(result.score)">{{ result.score }}<span class="text-base text-gray-400">/100</span></p>
      <div class="mt-2 h-2 w-full rounded-full bg-gray-200"><div class="h-2 rounded-full transition-all" :class="scoreBg(result.score)" :style="{ width: result.score + '%' }"></div></div>
      <p class="mt-2 text-xs text-gray-500">{{ result.score >= 75 ? 'Tốt, có thể xuất bản.' : result.score >= 50 ? 'Khá, nên cải thiện thêm vài mục.' : 'Cần cải thiện trước khi xuất bản.' }}</p>
    </div>

    <!-- Đề xuất -->
    <div class="rounded-lg border border-gray-200 bg-white">
      <button type="button" class="flex w-full items-center justify-between px-4 py-3 text-sm font-bold text-terra-ink" @click="showChecks = !showChecks">
        Đề xuất cải thiện ({{ result.checks.filter((c) => !c.ok).length }})
        <span class="text-gray-400">{{ showChecks ? '▲' : '▼' }}</span>
      </button>
      <ul v-show="showChecks" class="max-h-80 space-y-2 overflow-y-auto border-t px-4 py-3">
        <li v-for="c in result.checks" :key="c.id" class="flex gap-2 text-xs leading-relaxed">
          <span class="mt-0.5 inline-block h-2.5 w-2.5 shrink-0 rounded-full" :class="c.ok ? 'bg-green-500' : c.level === 'warn' ? 'bg-amber-400' : 'bg-red-500'"></span>
          <span>
            <span class="font-semibold" :class="c.ok ? 'text-gray-600' : 'text-terra-ink'">{{ c.label }}</span>
            <span v-if="!c.ok" class="block text-gray-500">{{ c.tip }}</span>
          </span>
        </li>
      </ul>
    </div>

    <!-- Xem trước trên Google -->
    <div class="rounded-lg border border-gray-200 bg-white p-4">
      <p class="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">Xem trước trên Google</p>
      <p class="truncate text-xs text-[#202124]">{{ host }}{{ previewPath }}</p>
      <p class="mt-0.5 line-clamp-1 text-lg leading-snug text-[#1a0dab]">{{ form.seoTitle || title || 'Tiêu đề trang' }}</p>
      <p class="mt-0.5 line-clamp-2 text-sm text-[#4d5156]">{{ form.seoDescription || 'Chưa có Meta Description – Google sẽ tự lấy một đoạn trong bài.' }}</p>
    </div>

    <!-- Trường SEO -->
    <div class="space-y-3">
      <label class="block">
        <span class="mb-1 block text-xs font-bold text-terra-dark">Từ khóa chính (Focus Keyword)</span>
        <input v-model="form.focusKeyword" type="text" maxlength="100" placeholder="VD: căn hộ biển Quy Nhơn" class="field" />
      </label>
      <label class="block">
        <span class="mb-1 flex justify-between text-xs font-bold text-terra-dark">SEO Title <em class="font-normal" :class="len(form.seoTitle) > 65 ? 'text-red-500' : 'text-gray-400'">{{ len(form.seoTitle) }}/65</em></span>
        <input v-model="form.seoTitle" type="text" maxlength="255" :placeholder="title || 'Để trống sẽ dùng tiêu đề'" class="field" />
      </label>
      <label class="block">
        <span class="mb-1 flex justify-between text-xs font-bold text-terra-dark">Meta Description <em class="font-normal" :class="len(form.seoDescription) > 160 ? 'text-red-500' : 'text-gray-400'">{{ len(form.seoDescription) }}/160</em></span>
        <textarea v-model="form.seoDescription" rows="3" maxlength="300" placeholder="1–2 câu tóm tắt lợi ích, có từ khóa và lời mời (VD: Xem bảng giá...)" class="field"></textarea>
      </label>
      <label v-if="showSlug" class="block">
        <span class="mb-1 block text-xs font-bold text-terra-dark">URL Slug</span>
        <div class="flex items-center rounded border bg-white focus-within:ring-2 focus-within:ring-terra-gold/40">
          <span class="whitespace-nowrap pl-3 text-xs text-gray-400">{{ pathPrefix }}</span>
          <input :value="form.slug" type="text" class="w-full bg-transparent px-1 py-2 text-sm outline-none" @input="onSlug($event.target.value)" />
        </div>
        <span class="mt-1 block text-[11px] text-gray-400">Chỉ chữ thường không dấu, số và dấu gạch ngang. Trùng sẽ tự thêm -2, -3.</span>
      </label>
      <label class="block">
        <span class="mb-1 block text-xs font-bold text-terra-dark">Canonical URL <em class="font-normal text-gray-400">(không bắt buộc)</em></span>
        <input v-model="form.canonicalUrl" type="text" placeholder="Để trống = chính URL của trang" class="field" />
      </label>
      <details v-if="showOg" class="rounded border border-gray-200 bg-white px-3 py-2">
        <summary class="cursor-pointer text-xs font-bold text-terra-dark">Open Graph (khi chia sẻ Facebook / Zalo)</summary>
        <div class="mt-3 space-y-3">
          <input v-model="form.ogTitle" type="text" maxlength="255" placeholder="Tiêu đề khi chia sẻ (để trống = SEO Title)" class="field" />
          <textarea v-model="form.ogDescription" rows="2" maxlength="300" placeholder="Mô tả khi chia sẻ (để trống = Meta Description)" class="field"></textarea>
          <p class="text-[11px] text-gray-400">Ảnh chia sẻ = ảnh đại diện.</p>
        </div>
      </details>
      <label class="flex items-center gap-2 pt-1">
        <input v-model="form.isIndex" type="checkbox" class="h-4 w-4 accent-terra-red" />
        <span class="text-sm font-semibold">Cho phép Google lập chỉ mục (index)</span>
      </label>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { analyzeSeo, scoreBg, scoreColor } from '@/utils/seoScore'
import { slugify } from '@/utils/slug'

/**
 * form: object reactive chứa focusKeyword, seoTitle, seoDescription, slug, canonicalUrl, ogTitle, ogDescription, isIndex
 * (component sửa trực tiếp các thuộc tính của object này)
 */
const props = defineProps({
  form: { type: Object, required: true },
  title: { type: String, default: '' },
  content: { type: String, default: '' },
  thumbnailAlt: { type: String, default: '' },
  pathPrefix: { type: String, default: '/tin-tuc/' },
  fixedPath: { type: String, default: '' },
  showSlug: { type: Boolean, default: true },
  showOg: { type: Boolean, default: true }
})
const emit = defineEmits(['slug-edited'])

const showChecks = ref(true)
const host = typeof window !== 'undefined' ? window.location.host : 'terravietland.com.vn'
const len = (s) => (s || '').length
const previewPath = computed(() => props.fixedPath || props.pathPrefix + (props.form.slug || slugify(props.title)))

const result = computed(() =>
  analyzeSeo({
    title: props.title,
    seoTitle: props.form.seoTitle,
    seoDescription: props.form.seoDescription,
    slug: props.fixedPath ? slugify(props.fixedPath) : props.form.slug || slugify(props.title),
    content: props.content,
    focusKeyword: props.form.focusKeyword,
    thumbnailAlt: props.thumbnailAlt
  })
)

const onSlug = (v) => {
  // eslint-disable-next-line vue/no-mutating-props
  props.form.slug = slugify(v.replace(/\s+/g, '-')) + (v.endsWith('-') ? '-' : '')
  emit('slug-edited')
}

defineExpose({ result })
</script>

<style scoped>
.field {
  @apply w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-terra-gold focus:ring-2 focus:ring-terra-gold/30;
}
</style>
