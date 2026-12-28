<script setup lang="ts">
const { label, icon } = defineProps<{
  label: string
  icon: 'globe' | 'book'
  accessibleLabel?: string
}>()

const open = ref(false)
const root = useTemplateRef('root')
const trigger = useTemplateRef('trigger')
const panelId = useId()

function close() {
  open.value = false
}

function closeOnEscape(event: KeyboardEvent) {
  if (event.key !== 'Escape' || !open.value)
    return
  close()
  trigger.value?.focus()
}

function closeFromOutside(event: Event) {
  if (!root.value?.contains(event.target as Node))
    close()
}

onMounted(() => {
  document.addEventListener('pointerdown', closeFromOutside)
  document.addEventListener('focusin', closeFromOutside)
  document.addEventListener('keydown', closeOnEscape)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', closeFromOutside)
  document.removeEventListener('focusin', closeFromOutside)
  document.removeEventListener('keydown', closeOnEscape)
})
</script>

<template>
  <div ref="root" class="menu">
    <button
      ref="trigger"
      type="button"
      class="menu__trigger"
      :aria-label="accessibleLabel"
      :aria-expanded="open"
      :aria-controls="panelId"
      @click="open = !open"
    >
      <AppIcon :name="icon" />
      {{ label }}
      <AppIcon name="chevron" />
    </button>
    <ul v-show="open" :id="panelId" class="menu__panel">
      <slot :close="close" />
    </ul>
  </div>
</template>

<style>
.menu {
  position: relative;
}

.menu__trigger {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.75rem;
  padding: 0 0.6rem;
  border-radius: 0.75rem;
  font-size: 1rem;
  font-weight: 600;
}

.menu__trigger:hover,
.menu__trigger[aria-expanded='true'] {
  background: var(--color-tint);
}

.menu__panel {
  position: absolute;
  z-index: 10;
  right: 0;
  width: max-content;
  min-width: 12rem;
  max-width: 20rem;
  margin-top: 0.4rem;
  padding: 0.5rem;
  border: 2px solid var(--color-leaf);
  border-radius: 1rem;
  background: #fff;
  box-shadow: 0 0.75rem 2rem rgb(0 60 30 / 0.18);
}

.menu__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  width: 100%;
  min-height: 2.75rem;
  padding: 0.55rem 0.75rem;
  border-radius: 0.6rem;
  color: var(--color-ink);
  font-size: 1rem;
  line-height: 1.4;
  text-align: left;
  text-decoration: none;
}

.menu__item:hover {
  background: var(--color-tint);
}

.menu__item strong {
  display: block;
}

@media (max-width: 48rem) {
  .menu {
    position: static;
  }

  .menu__panel {
    right: var(--space-gutter);
    left: var(--space-gutter);
    width: auto;
    max-width: none;
  }
}
</style>
