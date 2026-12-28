export default defineAppConfig({
  features: {
    /** Words floating around the heart on the home page. Set to `false` to remove them. */
    wordCloud: true,
  },
  umami: {
    /** Website ID given by Umami. Nothing is counted while it is empty. */
    websiteId: '',
  },
})
