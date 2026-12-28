<script setup lang="ts">
/**
 * The `trigger` slot fills the button. Without visible text in it, `accessibleLabel` is required.
 * On small screens there is no button: the options are always visible, side by side.
 */
const { label, accessibleLabel } = defineProps<{
  label: string
  accessibleLabel?: string
}>()

const root = useTemplateRef('root')
const trigger = useTemplateRef('trigger')
const panelId = useId()
const { open, close, toggle } = useDisclosure(root, trigger)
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
      @click="toggle"
    >
      <slot name="trigger" />
      <AppIcon name="chevron" />
    </button>
    <ul :id="panelId" class="menu__panel" :class="{ 'menu__panel--open': open }" :aria-label="label">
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
  padding: 0 0.4rem;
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
  display: none;
  z-index: 10;
  right: 0;
  width: max-content;
  min-width: var(--menu-min-width, 12rem);
  max-width: 20rem;
  margin-top: 0.4rem;
  padding: 0.5rem;
  border: 2px solid var(--color-leaf);
  border-radius: 1rem;
  background: #fff;
  box-shadow: 0 0.75rem 2rem rgb(0 60 30 / 0.18);
}

.menu__panel--open {
  display: block;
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

@media (width < 64rem) {
  .menu__trigger {
    display: none;
  }

  .menu__panel {
    position: static;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    width: auto;
    max-width: none;
    margin: 0;
    padding: 0;
    border: 0;
    box-shadow: none;
  }

  .menu__panel > li {
    display: flex;
    flex: 1 1 var(--menu-option-width, 8.5rem);
  }

  .menu__item {
    justify-content: center;
    min-height: 3rem;
    border: 2px solid var(--color-tint-strong);
    border-radius: 0.75rem;
    line-height: var(--leading-tight);
    text-align: center;
  }

  .menu__item--active {
    border-color: var(--color-primary);
    background: var(--color-tint);
  }

  /* Still read by screen readers. */
  .menu__hint {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
}
</style>
