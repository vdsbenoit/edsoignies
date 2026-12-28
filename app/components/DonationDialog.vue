<script setup lang="ts">
import { association } from '~/data/association'

const dialog = useTemplateRef('dialog')
const titleId = useId()
const copyState = ref<'idle' | 'done' | 'failed'>('idle')

function open() {
  copyState.value = 'idle'
  dialog.value?.showModal()
}

function close() {
  dialog.value?.close()
}

// Browsers without `closedby` support need this to close on a click outside.
onMounted(() => {
  if ('closedBy' in HTMLDialogElement.prototype)
    return
  dialog.value?.addEventListener('click', (event) => {
    if (event.target === dialog.value)
      close()
  })
})

async function copyIban() {
  try {
    await navigator.clipboard.writeText(association.iban)
    copyState.value = 'done'
  }
  catch {
    copyState.value = 'failed'
  }
}

defineExpose({ open })
</script>

<template>
  <dialog ref="dialog" class="dialog" closedby="any" :aria-labelledby="titleId">
    <div class="dialog__body stack">
      <div class="dialog__header">
        <h2 :id="titleId" class="title dialog__title">
          {{ $t('qr.title') }}
        </h2>
        <button type="button" class="button button--round" :aria-label="$t('qr.close')" @click="close">
          <AppIcon name="close" :size="24" />
        </button>
      </div>

      <div class="split dialog__content">
        <ol class="steps stack">
          <li v-for="step in 3" :key="step">
            <strong>{{ $t(`qr.steps.${step}.title`) }}</strong> {{ $t(`qr.steps.${step}.text`) }}
          </li>
        </ol>
        <img
          class="dialog__qr"
          src="/images/qr-don.png"
          :alt="$t('qr.alt', { name: association.name, iban: association.iban })"
          width="240"
          height="240"
          loading="lazy"
        >
      </div>

      <div class="note dialog__phone">
        <p>
          <strong>{{ $t('qr.phoneTitle') }}</strong> {{ $t('qr.phoneText') }}<br>
          <strong class="nowrap">{{ association.iban }}</strong>
        </p>
        <button type="button" class="button button--outline" @click="copyIban">
          <span aria-live="polite">{{ $t(`qr.copy.${copyState}`) }}</span>
        </button>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.dialog {
  width: min(46rem, calc(100vw - 2rem));
  max-height: calc(100dvh - 2rem);
  padding: 0;
  border: 0;
  border-radius: var(--radius);
  background: #fff;
  color: inherit;
  overscroll-behavior: contain;
}

.dialog::backdrop {
  background: rgb(0 40 20 / 0.65);
}

.dialog__body {
  padding: clamp(1.25rem, 4vw, 2.5rem);
}

.dialog__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.dialog__title {
  font-size: 2.1rem;
}

.dialog__content {
  gap: 1.5rem 2.5rem;
}

.dialog__content > .steps {
  flex-basis: 17rem;
}

.dialog__content > .dialog__qr {
  flex: none;
  width: 15rem;
  height: 15rem;
  margin-inline: auto;
  border: 2px solid var(--color-leaf);
  border-radius: 1rem;
}

.dialog__phone {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.5rem;
  line-height: 1.45;
}

.dialog__phone > p {
  flex: 1 1 16rem;
}

:global(html:has(dialog[open])) {
  overflow: hidden;
}
</style>
