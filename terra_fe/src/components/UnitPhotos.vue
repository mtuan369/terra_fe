<template>
  <span v-if="items.length">
    <button type="button" class="inline-flex items-center gap-1.5 text-sm font-semibold text-terra-gold-dark underline underline-offset-4 hover:text-terra-red" @click="open = 0">
      <BrandIcon name="image" :size="16" /> {{ label }}
    </button>
    <Lightbox v-model="open" :items="items" />
  </span>
</template>

<script setup>
import { computed, ref } from 'vue'
import BrandIcon from './BrandIcon.vue'
import Lightbox from './Lightbox.vue'
import { unitPhotos } from '@/data/units'
import { pick } from '@/i18n'

const props = defineProps({ project: { type: String, required: true }, type: { type: String, required: true } })
const open = ref(null)
const items = computed(() => unitPhotos[props.project]?.[props.type] || [])
const label = computed(() => pick({ vi: `Xem ${items.value.length} ảnh căn hộ`, en: `View ${items.value.length} photos`, zh: `查看 ${items.value.length} 张实景图` }))
</script>
