<script setup lang="ts">
const { level = 2, position = '50% 50%' } = defineProps<{
  title: string
  image: string
  imageAlt: string
  level?: 1 | 2
  position?: string
  contain?: boolean
  tint?: boolean
}>()
</script>

<template>
  <section class="section easy-section" :class="{ 'section--tint': tint }">
    <div class="container split split--top easy-section__content">
      <NuxtImg
        class="easy-section__image"
        :class="{ 'easy-section__image--contain': contain }"
        :style="{ objectPosition: position }"
        :src="image"
        :alt="imageAlt"
        width="768"
        sizes="xs:100vw sm:384px"
        format="webp"
        :loading="level === 1 ? 'eager' : 'lazy'"
      />
      <div class="stack stack--start easy-section__text">
        <component :is="`h${level}`" class="easy-section__title" :class="{ 'easy-section__title--main': level === 1 }">
          {{ title }}
        </component>
        <slot />
      </div>
    </div>
  </section>
</template>

<style scoped>
.easy-section {
  padding-block: clamp(2.5rem, 5vw, 4.5rem);
}

.easy-section__content {
  max-width: calc(66rem + 2 * var(--space-gutter));
}

.easy-section__content > .easy-section__image {
  flex: 1 1 18rem;
  max-width: 24rem;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: var(--radius);
}

.easy-section__image--contain {
  object-fit: contain !important;
}

.easy-section__content > .easy-section__text {
  --stack-gap: 0.9rem;

  flex: 1.6 1 24rem;
}

.easy-section__title {
  margin-bottom: 0.5rem;
  font-size: clamp(1.8rem, 3vw, 2.4rem);
  line-height: 1.25;
}

.easy-section__title--main {
  font-size: clamp(2.2rem, 4vw, 3.2rem);
}
</style>
