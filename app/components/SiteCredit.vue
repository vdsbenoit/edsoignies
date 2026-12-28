<script setup lang="ts">
const localePath = useLocalePath()
</script>

<template>
  <p class="small site-credit">
    {{ $t('credit') }}
    <a class="link" href="https://frites.dev">frites.dev</a>
    <span aria-hidden="true"> • </span>
    <NuxtLink class="link site-credit__privacy" :to="localePath('privacy')">{{ $t('nav.privacy') }}</NuxtLink>
  </p>
</template>

<style scoped>
.site-credit {
  text-align: center;
}

.site-credit__privacy {
  white-space: nowrap;
}
</style>
