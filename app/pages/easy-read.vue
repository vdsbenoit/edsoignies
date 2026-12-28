<script setup lang="ts">
import { association } from '~/data/association'

definePageMeta({
  i18n: {
    paths: {
      fr: '/facile-a-lire',
      nl: '/makkelijk-lezen',
      en: '/easy-read',
    },
  },
})

usePageSeo('easy')

const { t, tm, rt } = useI18n()

function lines(key: string): string[] {
  return (tm(`easy.${key}`) as Parameters<typeof rt>[0][]).map(line => rt(line))
}

const bold = (text: string) => `**${text}**`
</script>

<template>
  <div>
    <SiteHeader variant="easy" />
    <main id="contenu" tabindex="-1">
      <EasySection :level="1" :title="association.name" image="/images/famille.jpg" :image-alt="t('easy.intro.imageAlt')" position="42% 50%">
        <EasyLines :lines="lines('intro.lines')" />
      </EasySection>

      <EasySection tint :title="t('easy.who.title')" image="/images/rire.jpg" :image-alt="t('easy.who.imageAlt')">
        <EasyLines :lines="lines('who.lines')" />
      </EasySection>

      <EasySection :title="t('easy.what.title')" image="/images/dessin.jpg" :image-alt="t('easy.what.imageAlt')" position="50% 25%">
        <EasyLines :lines="lines('what.lines')" />
        <ul class="bullets">
          <EasyLines tag="li" :lines="lines('what.list')" />
        </ul>
        <EasyLines :lines="lines('what.after')" />
        <a class="button" :href="association.facebook">{{ t('easy.what.button') }}</a>
      </EasySection>

      <EasySection tint :title="t('easy.weekend.title')" image="/images/foret.jpg" :image-alt="t('easy.weekend.imageAlt')" position="72% 50%">
        <EasyLines :lines="lines('weekend.lines')" />
      </EasySection>

      <EasySection :title="t('easy.help.title')" image="/images/cuisine.jpg" :image-alt="t('easy.help.imageAlt')" position="50% 28%">
        <EasyLines :lines="[...lines('help.lines'), bold(association.iban), ...lines('help.after')]" />
      </EasySection>

      <EasySection tint contain :title="t('easy.contact.title')" image="/images/logo.png" :image-alt="t('easy.contact.imageAlt')">
        <EasyLines :lines="[...lines('contact.lines'), bold(association.email)]" />
        <a class="button" :href="`mailto:${association.email}`">{{ t('easy.contact.button') }}</a>
        <EasyLines :lines="[t('easy.contact.address'), bold(association.address.street), bold(`${association.address.postalCode} ${association.address.city}`)]" />
      </EasySection>
    </main>
    <footer class="section--tint easy-footer">
      <BackToTop />
      <SiteCredit />
    </footer>
  </div>
</template>

<style scoped>
.easy-footer {
  display: grid;
  justify-items: center;
  gap: 1.5rem;
  padding-bottom: 4rem;
}
</style>
