<template>
  <div class="bg-terra-paper pb-20 pt-10 md:pt-14">
    <article class="mx-auto max-w-3xl px-4 sm:px-6">
      <nav class="mb-6 text-xs text-terra-mid" :aria-label="t('legal.breadcrumb')">
        <router-link :to="lp('/')" class="hover:text-terra-red">{{ t('nav.home') }}</router-link>
        <span class="mx-2">/</span><span class="text-terra-ink">{{ title }}</span>
      </nav>
      <h1 class="font-serif text-3xl font-bold text-terra-red md:text-5xl">{{ title }}</h1>
      <div class="mt-4 h-[3px] w-14 rounded-full bg-brand-strip"></div>
      <p class="mt-4 text-sm text-terra-mid">{{ t('legal.updated') }} {{ LEGAL_UPDATED }}</p>
      <p v-if="locale !== 'vi'" class="mt-4 rounded border border-terra-gold/40 bg-terra-gold-bg px-4 py-3 text-sm text-terra-dark">{{ t('legal.viOnly') }}</p>

      <!-- Mục lục -->
      <nav class="mt-8 rounded-sm border border-terra-gold/30 bg-white p-5 shadow-sm" :aria-label="t('legal.toc')">
        <p class="mb-3 text-sm font-bold uppercase tracking-wider text-terra-gold-dark">{{ t('legal.toc') }}</p>
        <ol class="grid gap-1.5 text-sm sm:grid-cols-2">
          <li v-for="(s, i) in page.sections" :key="i"><a :href="`#muc-${i + 1}`" class="text-terra-ink hover:text-terra-red">{{ s.h }}</a></li>
        </ol>
      </nav>

      <div class="article-body mt-10" lang="vi">
        <section v-for="(s, i) in page.sections" :id="`muc-${i + 1}`" :key="i" class="scroll-mt-28">
          <h2>{{ s.h }}</h2>
          <p v-for="(x, k) in s.p || []" :key="'p' + k">{{ fill(x) }}</p>
          <ul v-if="s.ul"><li v-for="(x, k) in s.ul" :key="'u' + k">{{ fill(x) }}</li></ul>
          <p v-for="(x, k) in s.p2 || []" :key="'q' + k">{{ fill(x) }}</p>
        </section>
      </div>

      <div class="mt-12 flex flex-wrap gap-3 border-t border-terra-gold/30 pt-6 text-sm">
        <router-link v-for="s in others" :key="s" :to="lp('/' + s)" class="rounded-full border border-terra-gold/50 px-4 py-2 font-semibold hover:border-terra-red hover:text-terra-red">{{ pick(legalPages[s].title) }}</router-link>
        <button v-if="slug === 'chinh-sach-cookie'" type="button" class="rounded-full bg-terra-ink px-4 py-2 font-semibold text-white hover:bg-terra-red" @click="openCookieSettings">{{ t('footer.cookieSettings') }}</button>
      </div>
    </article>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { company, companyText } from '@/data/company'
import { LEGAL_SLUGS, LEGAL_UPDATED, legalPages } from '@/data/legal'
import { useSeo } from '@/composables/useSeo'
import { openCookieSettings } from '@/utils/consent'
import { locale, lp, pick, t } from '@/i18n'

const route = useRoute()
const slug = computed(() => route.path.split('/').filter(Boolean).pop())
const page = computed(() => legalPages[slug.value] || legalPages['chinh-sach-bao-mat'])
const title = computed(() => pick(page.value.title))
const others = computed(() => LEGAL_SLUGS.filter((s) => s !== slug.value))

const fill = (s) =>
  s.replace(/\{(\w+)\}/g, (_, k) => ({
    company: company.name,
    email: company.email,
    hotline: company.hotlineText,
    address: companyText('address') || company.address,
    taxCode: company.taxCode,
    site: (company.siteUrl || '').replace(/^https?:\/\//, '')
  })[k] ?? '')

useSeo({ title: computed(() => `${title.value} | Terra Việt Land`), description: computed(() => page.value.desc) })
</script>
