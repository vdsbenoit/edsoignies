<script setup lang="ts">
const { name, size = 20 } = defineProps<{ name: keyof typeof paths, size?: number }>()
</script>

<script lang="ts">
const paths = {
  arrowUp: 'M12 19V5M5 12l7-7 7 7',
  book: 'M12 6c-2-2-6-2-10-1v14c4-1 8-1 10 1 2-2 6-2 10-1V5c-4-1-8-1-10 1zM12 6v14',
  check: 'M5 12l5 5L20 7',
  chevron: 'm6 9 6 6 6-6',
  close: 'M5 5l14 14M19 5L5 19',
  facebook: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z',
  globe: 'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20',
  mail: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM2 7l10 7 10-7',
  qr: 'M4 3h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM15 3h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM4 14h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1zM14 14h3v3M21 14v.01M14 21h.01M18 21h3v-3',
}
</script>

<template>
  <svg
    class="icon"
    aria-hidden="true"
    viewBox="0 0 24 24"
    :width="size"
    :height="size"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path :d="paths[name]" />
  </svg>
</template>

<style scoped>
.icon {
  flex: none;
}
</style>
