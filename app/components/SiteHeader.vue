<script setup lang="ts">
import { association } from '~/data/association'

const { variant = 'full' } = defineProps<{ variant?: 'full' | 'easy' }>()

const { locale, locales } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const { enabled: dyslexia, toggle: toggleDyslexia } = useDyslexiaMode()

const currentLocaleName = computed(() => locales.value.find(({ code }) => code === locale.value)?.name ?? '')
const sections = [
  'association',
  'histoire',
  'activites',
  'contact',
] as const
</script>

<template>
  <header id="haut" tabindex="-1" class="site-header container">
    <NuxtLink class="brand" :to="localePath('index')">
      <img src="/images/symbole.png" alt="" width="52" height="59">
      <span>{{ association.shortName }}&nbsp;<span class="brand__status">{{ $t('nav.legalForm') }}</span></span>
    </NuxtLink>

    <nav v-if="variant === 'full'" class="site-nav" :aria-label="$t('nav.main')">
      <a v-for="section in sections" :key="section" class="site-nav__link" :href="`#${section}`">{{ $t(`nav.${section}`) }}</a>
    </nav>

    <div class="site-header__menus">
      <DisclosureMenu
        v-slot="{ close }"
        icon="globe"
        :label="currentLocaleName"
        :accessible-label="$t('nav.language', { name: currentLocaleName })"
      >
        <li v-for="item in locales" :key="item.code">
          <NuxtLink
            class="menu__item"
            :to="switchLocalePath(item.code)"
            :lang="item.code"
            :hreflang="item.code"
            :aria-current="item.code === locale ? 'true' : undefined"
            @click="close"
          >
            {{ item.name }}
            <AppIcon v-if="item.code === locale" name="check" />
          </NuxtLink>
        </li>
      </DisclosureMenu>

      <DisclosureMenu v-slot="{ close }" icon="book" :label="$t('reading.label')">
        <li v-if="variant === 'easy'">
          <NuxtLink class="menu__item" :to="localePath('index')" @click="close">
            <span><strong>{{ $t('reading.standard') }}</strong>{{ $t('reading.standardHint') }}</span>
          </NuxtLink>
        </li>
        <li>
          <NuxtLink
            class="menu__item"
            :to="localePath('easy-read')"
            :aria-current="variant === 'easy' ? 'page' : undefined"
            @click="close"
          >
            <span><strong>{{ $t('reading.easy') }}</strong>{{ $t('reading.easyHint') }}</span>
            <AppIcon v-if="variant === 'easy'" name="check" />
          </NuxtLink>
        </li>
        <li>
          <button type="button" class="menu__item" :aria-pressed="dyslexia" @click="toggleDyslexia">
            <span><strong>{{ $t('reading.dyslexia') }}</strong>{{ $t('reading.dyslexiaHint') }}</span>
            <AppIcon v-if="dyslexia" name="check" />
          </button>
        </li>
      </DisclosureMenu>
    </div>

    <a v-if="variant === 'full'" class="button site-header__cta" href="#soutenir">{{ $t('nav.support') }}</a>
  </header>
</template>

<style scoped>
.site-header {
  position: relative;
  z-index: 5;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.1rem;
  padding-block: 1.25rem;
}

.site-header__menus {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-right: auto;
  color: inherit;
  font-family: var(--font-title);
  font-size: 1.2rem;
  font-weight: 700;
  line-height: 1.15;
  text-decoration: none;
}

.brand__status {
  color: var(--color-ink-soft);
  font-weight: 600;
}

.site-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0 1.5rem;
  font-size: 1rem;
  font-weight: 600;
}

.site-nav__link {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  color: inherit;
  text-decoration: none;
}

.site-nav__link:hover {
  text-decoration: underline;
  text-decoration-color: var(--color-leaf);
  text-decoration-thickness: 3px;
  text-underline-offset: 0.4em;
}

.dyslexia .site-header {
  column-gap: 0.75rem;
}

.dyslexia .site-nav {
  column-gap: 1rem;
}
</style>
