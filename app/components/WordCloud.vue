<script setup lang="ts">
/**
 * One slot per word of `values.words`, in the same order. In each language, long words go in the roomiest slots.
 * Positions are percentages of the heart box, `size` is in container units, `depth` is the travel (and direction) when the mouse moves.
 */
const slots = [
  {
    key: 'meeting',
    position: { left: '1%', top: '8%' },
    size: 7,
    color: 'primary',
    depth: 2.6,
  },
  {
    key: 'sharing',
    position: { left: '61%', top: '3%' },
    size: 5.6,
    color: 'leaf-text',
    depth: -1.8,
  },
  {
    key: 'listening',
    position: { right: '0', top: '16%' },
    size: 7,
    color: 'teal-text',
    depth: 2.2,
  },
  {
    key: 'inclusion',
    position: { left: '0', top: '47%' },
    size: 5,
    color: 'teal-text',
    depth: -1.5,
  },
  {
    key: 'respect',
    position: { right: '0', top: '45%' },
    size: 5.8,
    color: 'primary',
    depth: 2,
  },
  {
    key: 'dignity',
    position: { left: '5%', top: '64%' },
    size: 6.2,
    color: 'leaf-text',
    depth: -2.4,
  },
  {
    key: 'empowerment',
    position: { right: '0', top: '69%' },
    size: 5.4,
    color: 'leaf-text',
    depth: 1.6,
  },
  {
    key: 'support',
    position: { left: '13%', top: '80%' },
    size: 5,
    color: 'primary',
    depth: -2,
  },
  {
    key: 'solidarity',
    position: { left: '52%', top: '84%' },
    size: 5.8,
    color: 'teal-text',
    depth: 1.9,
  },
] as const

const { tm, rt } = useI18n()
const words = computed(() => (tm('values.words') as Parameters<typeof rt>[0][]).map((word, index) => ({
  text: rt(word),
  ...slots[index]!,
})))

const list = useTemplateRef('list')
const offset = reactive({ x: 0, y: 0 })
const { enabled: dyslexia } = useDyslexiaMode()

let area: HTMLElement | null = null
let reducedMotion: MediaQueryList

function reset() {
  offset.x = 0
  offset.y = 0
}

function follow(event: PointerEvent) {
  if (!area || event.pointerType !== 'mouse' || dyslexia.value || reducedMotion.matches)
    return
  const box = area.getBoundingClientRect()
  offset.x = ((event.clientX - box.left) / box.width) * 2 - 1
  offset.y = ((event.clientY - box.top) / box.height) * 2 - 1
}

watch(dyslexia, reset)

/** Touch screens have no mouse to follow: each word drifts along its own random path instead. */
const drifts = ref<Record<string, string>[]>([])

function randomDrift() {
  const between = (min: number, max: number) => min + Math.random() * (max - min)
  const point = () => `${between(-1.3, 1.3).toFixed(2)}cqw ${between(-2, 2).toFixed(2)}cqw`
  const duration = between(14, 22)
  return {
    '--drift-1': point(),
    '--drift-2': point(),
    '--drift-3': point(),
    '--drift-4': point(),
    'animationDuration': `${duration.toFixed(1)}s`,
  }
}

onMounted(() => {
  drifts.value = slots.map(randomDrift)
  reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  area = list.value?.closest('section') ?? null
  area?.addEventListener('pointermove', follow)
  area?.addEventListener('pointerleave', reset)
})

onBeforeUnmount(() => {
  area?.removeEventListener('pointermove', follow)
  area?.removeEventListener('pointerleave', reset)
})
</script>

<template>
  <ul ref="list" class="words" :aria-label="$t('values.label')">
    <li
      v-for="(word, index) in words"
      :key="word.text"
      class="words__item"
      :style="{
        ...word.position,
        ...drifts[index],
        fontSize: `${word.size}cqw`,
        color: `var(--color-${word.color})`,
        transform: `translate(${(offset.x * word.depth).toFixed(3)}cqw, ${(offset.y * word.depth).toFixed(3)}cqw)`,
      }"
    >
      {{ word.text }}
    </li>
  </ul>
</template>

<style scoped>
/* Always in the logo font: the words are sized to fit around the heart. */
.words {
  font-family: 'Gabarito', sans-serif;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.01em;
  word-spacing: normal;
}

.words__item {
  position: absolute;
  white-space: nowrap;
  transition: transform 0.5s cubic-bezier(0.2, 0.7, 0.3, 1);
}

@media (pointer: coarse) and (prefers-reduced-motion: no-preference) {
  :root:not(.dyslexia) .words__item {
    animation: drift 18s ease-in-out infinite;
  }
}

@keyframes drift {
  0%,
  100% {
    translate: 0 0;
  }

  20% {
    translate: var(--drift-1, 0 0);
  }

  40% {
    translate: var(--drift-2, 0 0);
  }

  60% {
    translate: var(--drift-3, 0 0);
  }

  80% {
    translate: var(--drift-4, 0 0);
  }
}
</style>
