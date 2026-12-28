<script setup lang="ts">
/** Drawn as SVG because Windows does not display flag emojis. */
const { locale } = defineProps<{ locale: 'fr' | 'nl' | 'en' }>()
</script>

<template>
  <svg v-if="locale === 'fr'" class="flag" aria-hidden="true" viewBox="0 0 60 40">
    <path fill="#fff" d="M0 0h60v40H0z" />
    <path fill="#000091" d="M0 0h20v40H0z" />
    <path fill="#e1000f" d="M40 0h20v40H40z" />
  </svg>
  <svg v-else-if="locale === 'nl'" class="flag" aria-hidden="true" viewBox="0 0 60 40">
    <path fill="#fff" d="M0 0h60v40H0z" />
    <path fill="#ae1c28" d="M0 0h60v13.33H0z" />
    <path fill="#21468b" d="M0 26.67h60V40H0z" />
  </svg>
  <svg v-else class="flag" aria-hidden="true" viewBox="0 0 60 40">
    <path fill="#012169" d="M0 0h60v40H0z" />
    <path stroke="#fff" stroke-width="8" d="m0 0 60 40M60 0 0 40" />
    <path stroke="#c8102e" stroke-width="3" d="m0 0 60 40M60 0 0 40" />
    <path stroke="#fff" stroke-width="13" d="M30 0v40M0 20h60" />
    <path stroke="#c8102e" stroke-width="8" d="M30 0v40M0 20h60" />
  </svg>
</template>

<style scoped>
.flag {
  flex: none;
  width: 30px;
  height: 20px;
  border-radius: 3px;
}
</style>
