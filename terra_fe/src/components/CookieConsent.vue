<template>
  <Transition name="cc">
    <div v-if="bannerOpen" class="fixed inset-x-3 bottom-20 z-[60] mx-auto max-w-3xl rounded-xl border border-terra-gold/40 bg-white p-4 shadow-2xl md:bottom-5 md:p-5" role="dialog" aria-live="polite" :aria-label="t('cookie.title')">
      <div class="flex flex-col gap-4 md:flex-row md:items-center">
        <p class="flex-1 text-sm leading-relaxed text-terra-dark">
          {{ t('cookie.text') }}
          <router-link :to="lp('/chinh-sach-cookie')" class="font-semibold text-terra-red underline underline-offset-2">{{ t('footer.cookie') }}</router-link>.
        </p>
        <div class="flex shrink-0 gap-2">
          <button type="button" class="flex-1 rounded border border-gray-300 px-4 py-2.5 text-sm font-semibold text-terra-ink hover:bg-gray-50 md:flex-none" @click="setConsent('denied')">{{ t('cookie.decline') }}</button>
          <button type="button" class="flex-1 rounded bg-terra-red px-5 py-2.5 text-sm font-bold text-white hover:bg-terra-red-deep md:flex-none" @click="setConsent('granted')">{{ t('cookie.accept') }}</button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { bannerOpen, setConsent } from '@/utils/consent'
import { lp, t } from '@/i18n'
</script>

<style scoped>
.cc-enter-active, .cc-leave-active { transition: opacity 0.25s ease, transform 0.25s ease; }
.cc-enter-from, .cc-leave-to { opacity: 0; transform: translateY(12px); }
</style>
