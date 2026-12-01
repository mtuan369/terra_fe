<template><span hidden /></template>

<script setup>
/**
 * KÊU GỌI HÀNH ĐỘNG GIỮA TRANG: khi khách đọc được khoảng 1/2 trang dự án, tự mở bảng
 * đăng ký tư vấn — chỉ 1 lần mỗi lượt truy cập, không hiện lại trong 3 ngày nếu khách bấm đóng,
 * và KHÔNG BAO GIỜ hiện với khách đã để lại thông tin (nhận diện qua trình duyệt + IP).
 */
import { onBeforeUnmount, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useLeadModal } from '@/composables/useLeadModal'
import { hasSubmitted } from '@/utils/leadStatus'
import { trackEvent } from '@/utils/tracking'
import { t } from '@/i18n'

const PROJECTS = {
  simona: ['SimonaHeights', 'Simona Heights'],
  qterra: ['QTerra', "Q'Terra"],
  'the-sailing': ['TheSailing', 'The Sailing'],
  'ocean-resort': ['OceanResort', 'The Ocean Resort'],
  altara: ['Altara', 'Altara Residences'],
  'cyra-estero': ['CyraEstero', 'Cyra Estero']
}
const DISMISS_KEY = 'terra_cta_dismissed'
const DISMISS_DAYS = 3

const route = useRoute()
const { state, openLead } = useLeadModal()
let project = null
let shownThisVisit = false
let ticking = false

const dismissedRecently = () => {
  try {
    const at = Number(localStorage.getItem(DISMISS_KEY) || 0)
    return Date.now() - at < DISMISS_DAYS * 86400000
  } catch { return false }
}

const onScroll = () => {
  if (ticking || !project || shownThisVisit) return
  ticking = true
  requestAnimationFrame(async () => {
    ticking = false
    const doc = document.documentElement
    const progress = (window.scrollY + window.innerHeight) / doc.scrollHeight
    if (progress < 0.5 || state.open || shownThisVisit) return
    shownThisVisit = true
    if (dismissedRecently() || (await hasSubmitted())) return
    const [code, name] = project
    openLead({
      project: code,
      source: 'halfway-popup',
      kicker: t('cta.kicker'),
      title: t('cta.title', { name }),
      sub: t('cta.sub')
    })
    trackEvent('Show_Halfway_CTA', { project: code })
    // Khách đóng mà chưa gửi -> nhớ 3 ngày không làm phiền
    const stop = watch(() => state.open, (open) => {
      if (!open) {
        try { localStorage.setItem(DISMISS_KEY, String(Date.now())) } catch { /* bỏ qua */ }
        stop()
      }
    })
  })
}

watch(
  () => route.name,
  (name) => {
    const base = String(name || '').replace(/-(en|zh)$/, '')
    project = PROJECTS[base] || null
    if (project) window.addEventListener('scroll', onScroll, { passive: true })
    else window.removeEventListener('scroll', onScroll)
  },
  { immediate: true }
)
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>
