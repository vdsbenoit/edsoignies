<script setup lang="ts">
const localeHead = useLocaleHead()

useHead({
  htmlAttrs: {
    lang: () => localeHead.value.htmlAttrs.lang,
  },
  link: () => localeHead.value.link,
  meta: () => localeHead.value.meta,
  script: [
    { innerHTML: dyslexiaInitScript, tagPosition: 'head', tagPriority: 'critical' },
  ],
})
</script>

<template>
  <a href="#contenu" class="button skip-link visually-hidden">{{ $t('nav.skip') }}</a>
  <NuxtRouteAnnouncer />
  <NuxtPage />
</template>
