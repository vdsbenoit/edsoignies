const STORAGE_KEY = 'reading-mode'
const CLASS_NAME = 'dyslexia'

/** Runs before the first paint, so the page never flashes in the default style. */
export const dyslexiaInitScript = `try{if(localStorage.getItem('${STORAGE_KEY}')==='${CLASS_NAME}')document.documentElement.classList.add('${CLASS_NAME}')}catch{}`

export function useDyslexiaMode() {
  const enabled = useState('dyslexia-mode', () => false)

  onMounted(() => {
    enabled.value = document.documentElement.classList.contains(CLASS_NAME)
  })

  function toggle() {
    enabled.value = !enabled.value
    document.documentElement.classList.toggle(CLASS_NAME, enabled.value)
    try {
      if (enabled.value)
        localStorage.setItem(STORAGE_KEY, CLASS_NAME)
      else
        localStorage.removeItem(STORAGE_KEY)
    }
    catch {
      // Storage can be blocked by the browser: the mode then lasts for this page only.
    }
  }

  return { enabled, toggle }
}
