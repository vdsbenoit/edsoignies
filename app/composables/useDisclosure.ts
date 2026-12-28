/** Panel opened by a button, closed with Escape, a click outside, or when the focus leaves it. */
export function useDisclosure(
  root: Readonly<Ref<HTMLElement | null>>,
  trigger: Readonly<Ref<HTMLElement | null>>,
) {
  const open = ref(false)

  function close() {
    open.value = false
  }

  function toggle() {
    open.value = !open.value
  }

  function closeOnEscape(event: KeyboardEvent) {
    if (event.key !== 'Escape' || !open.value || event.defaultPrevented)
      return
    // Escape closes one level at a time: a menu inside this panel handles it first.
    event.preventDefault()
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

  return { open, close, toggle }
}
