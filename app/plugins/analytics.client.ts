const ENDPOINT = 'https://gateway.umami.is/api/send'

/**
 * Counts page views without Umami's own script, which also reads the screen size,
 * the language, the referrer and the local storage. See `docs/analytics.md`.
 */
export default defineNuxtPlugin(() => {
  const { umami } = useAppConfig()
  const { hostname } = new URL(useSiteConfig().url)
  const router = useRouter()

  if (!umami.websiteId || location.hostname !== hostname)
    return

  function countPageView(url: string) {
    if (isOptedOutOfAnalytics())
      return
    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      keepalive: true,
      body: JSON.stringify({
        type: 'event',
        payload: {
          website: umami.websiteId,
          hostname,
          url,
          // A new salt each time: Umami cannot link two page views to the same person.
          salt: String(Math.random()),
        },
      }),
    }).catch(() => {})
  }

  watch(() => router.currentRoute.value, (route, previous) => {
    if (route.matched.length && route.path !== previous?.path)
      countPageView(route.path.replace(/\/$/, '') || '/')
  }, { immediate: true })
})
