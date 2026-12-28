<script setup lang="ts">
import type { NuxtError } from '#app'

const { error } = defineProps<{ error: NuxtError }>()
const { t } = useI18n()
const localePath = useLocalePath()

const message = computed(() => error.statusCode === 404
  ? t('error.notFound')
  : t('error.generic'))

useHead({ title: message })
</script>

<template>
  <main class="container section stack stack--start">
    <img src="/images/symbole.png" alt="" width="124" height="141">
    <h1 class="title">
      {{ message }}
    </h1>
    <a class="button" :href="localePath('index')">{{ $t('error.home') }}</a>
  </main>
</template>
