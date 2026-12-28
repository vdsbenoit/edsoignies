const STORAGE_KEY = 'analytics'
const OPTED_OUT = 'off'

export function isOptedOutOfAnalytics() {
  const { doNotTrack, globalPrivacyControl } = navigator as Navigator & { globalPrivacyControl?: boolean }
  if (doNotTrack === '1' || globalPrivacyControl)
    return true
  try {
    return localStorage.getItem(STORAGE_KEY) === OPTED_OUT
  }
  catch {
    return false
  }
}

export function useAnalyticsOptOut() {
  const optedOut = ref(false)
  const saveFailed = ref(false)

  onMounted(() => {
    optedOut.value = isOptedOutOfAnalytics()
  })

  function toggle() {
    const wasOptedOut = optedOut.value
    try {
      if (wasOptedOut)
        localStorage.removeItem(STORAGE_KEY)
      else
        localStorage.setItem(STORAGE_KEY, OPTED_OUT)
    }
    catch {
      // Storage can be blocked by the browser: `saveFailed` tells the visitor.
    }
    optedOut.value = isOptedOutOfAnalytics()
    saveFailed.value = optedOut.value === wasOptedOut
  }

  return { optedOut, saveFailed, toggle }
}
