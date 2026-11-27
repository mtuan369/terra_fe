<template>
  <section class="mx-auto max-w-2xl px-4 py-32 text-center">
    <h1 class="font-serif text-4xl font-black text-terra-red">{{ t('notFound.title') }}</h1>
    <p class="mt-4 text-terra-dark">{{ t('notFound.text') }}</p>
    <div class="mt-8 flex flex-wrap justify-center gap-3">
      <router-link :to="lp('/')" class="btn-red">{{ t('notFound.home') }}</router-link>
      <router-link :to="lp('/du-an')" class="inline-flex items-center border border-terra-gold px-8 py-4 font-bold text-terra-ink hover:bg-terra-gold-bg">{{ t('nav.projects') }}</router-link>
      <router-link :to="lp('/lien-he')" class="inline-flex items-center border border-terra-gold px-8 py-4 font-bold text-terra-ink hover:bg-terra-gold-bg">{{ t('nav.contact') }}</router-link>
    </div>
  </section>
</template>

<script setup>
import { lp, t } from '@/i18n'
import { useSeo } from '@/composables/useSeo'

useSeo({ title: t('notFound.seo'), noindex: true })
</script>
