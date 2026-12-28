<script setup lang="ts">
import { association } from '~/data/association'
</script>

<template>
  <footer id="contact" class="section section--tint">
    <div class="container stack stack--lg">
      <div class="split footer__content">
        <NuxtImg class="footer__logo" src="/images/logo.png" :alt="association.name" width="176" height="261" densities="x1 x2" format="webp" loading="lazy" />
        <div class="footer__columns">
          <div>
            <h2 class="heading heading--lg">
              {{ $t('contact.title') }}
            </h2>
            <p>{{ $t('contact.text') }}</p>
            <ul>
              <li>
                <a class="link link--icon" :href="`mailto:${association.email}`"><AppIcon name="mail" :size="22" />{{ association.email }}</a>
              </li>
              <li>
                <a class="link link--icon" :href="association.facebook"><AppIcon name="facebook" :size="22" />{{ $t('contact.facebook') }}</a>
              </li>
            </ul>
          </div>
          <div>
            <h2 class="heading heading--lg">
              {{ $t('contact.office') }}
            </h2>
            <address class="footer__address">
              {{ association.address.street }}<br>
              {{ association.address.postalCode }} {{ association.address.city }}
            </address>
          </div>
        </div>
      </div>
      <BackToTop />
      <SiteCredit />
    </div>
  </footer>
</template>

<style scoped>
.footer__content > .footer__logo {
  flex: none;
  width: 11rem;
  height: auto;
}

.footer__columns {
  display: flex;
  flex-wrap: wrap;
  gap: 2.5rem 4rem;
}

.footer__columns > div {
  flex: 1 1 16rem;
  min-width: 0;
}

.footer__address {
  font-style: normal;
}

@media (width < 56rem) {
  .footer__content > .footer__logo {
    display: none;
  }
}
</style>
