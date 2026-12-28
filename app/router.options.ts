import type { RouterConfig } from '@nuxt/schema'
import { START_LOCATION } from 'vue-router'

/** Anchors scroll smoothly through CSS. Changing page must not: it jumps straight to the right place. */
export default {
  scrollBehavior(to, from, savedPosition) {
    if (to.path === from.path || from === START_LOCATION)
      return savedPosition ?? false

    const target = savedPosition ?? (to.hash
      ? { el: to.hash }
      : { left: 0, top: 0 })
    const nuxtApp = useNuxtApp()
    return new Promise((resolve) => {
      nuxtApp.hooks.hookOnce('page:finish', () => {
        requestAnimationFrame(() => resolve({ ...target, behavior: 'instant' }))
      })
    })
  },
} satisfies RouterConfig
