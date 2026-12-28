<script setup lang="ts">
const { lines, tag = 'p' } = defineProps<{ lines: string[], tag?: 'p' | 'li' }>()

/** Text between double asterisks is a key word, shown in bold. */
function split(line: string) {
  return line.split('**').map((text, index) => ({ text, bold: index % 2 === 1 }))
}
</script>

<template>
  <component :is="tag" v-for="line in lines" :key="line" class="easy-line">
    <template v-for="(part, index) in split(line)" :key="index">
      <strong v-if="part.bold">{{ part.text }}</strong>
      <template v-else>
        {{ part.text }}
      </template>
    </template>
  </component>
</template>

<style scoped>
.easy-line {
  font-size: 1.4rem;
  line-height: var(--leading-body);
  overflow-wrap: anywhere;
}
</style>
