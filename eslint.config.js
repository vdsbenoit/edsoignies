import antfu from '@antfu/eslint-config'

export default antfu({
  formatters: { css: true },
  typescript: true,
  vue: { a11y: true },
}, {
  // French typography needs non-breaking spaces.
  files: ['i18n/locales/*.json'],
  rules: { 'no-irregular-whitespace': 'off' },
})
