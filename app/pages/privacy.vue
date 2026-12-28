<script setup lang="ts">
import { association } from '~/data/association'

definePageMeta({
  i18n: {
    paths: {
      fr: '/vie-privee',
      nl: '/privacy',
      en: '/privacy',
    },
  },
})

usePageSeo('privacy')

const { optedOut, saveFailed, toggle } = useAnalyticsOptOut()
</script>

<template>
  <div>
    <SiteHeader variant="page" />
    <main id="contenu" tabindex="-1" class="container section privacy stack">
      <h1 class="title">
        {{ $t('privacy.title') }}
      </h1>
      <p>{{ $t('privacy.statistics') }}</p>
      <p>{{ $t('privacy.purpose') }}</p>

      <div class="note stack stack--sm stack--start">
        <p aria-live="polite">
          <strong>{{ $t(optedOut ? 'privacy.optOut.off' : 'privacy.optOut.on') }}</strong>
          <template v-if="saveFailed">
            {{ ' ' }}{{ $t('privacy.optOut.failed') }}
          </template>
        </p>
        <button type="button" class="button button--outline" @click="toggle">
          {{ $t(optedOut ? 'privacy.optOut.enable' : 'privacy.optOut.disable') }}
        </button>
      </div>

      <p>
        {{ $t('privacy.controller', { name: association.privacyContact.name }) }}
        {{ $t('privacy.rights') }}
        <a class="link" :href="`mailto:${association.privacyContact.email}`">{{ association.privacyContact.email }}</a>.
      </p>
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.privacy {
  max-width: calc(44rem + 2 * var(--space-gutter));
}
</style>
