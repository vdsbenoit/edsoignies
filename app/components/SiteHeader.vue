<script setup lang="ts">
import { association } from '~/data/association'

const { variant = 'full' } = defineProps<{ variant?: 'full' | 'easy' | 'page' }>()

const { locale, locales } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const { enabled: dyslexia, toggle: toggleDyslexia } = useDyslexiaMode()

const menuId = useId()
const { open: menuOpen, close: closeMenu, toggle: toggleMenu } = useDisclosure(useTemplateRef('menuRoot'), useTemplateRef('menuTrigger'))

const toolsId = useId()
const { open: toolsOpen, toggle: toggleTools } = useDisclosure(useTemplateRef('toolsRoot'), useTemplateRef('toolsTrigger'))

const currentLocaleName = computed(() => locales.value.find(({ code }) => code === locale.value)?.name ?? '')
/** On the home page itself, the router has nothing to load and would leave the scroll position as it is. */
function scrollToTop() {
  if (variant === 'full')
    window.scrollTo({ top: 0 })
}

const links = [
  { key: 'association', target: '#haut' },
  { key: 'histoire', target: '#histoire' },
  { key: 'activites', target: '#activites' },
  { key: 'contact', target: '#contact' },
] as const
</script>

<template>
  <!-- The sticky bar is always in view, so the "back to top" link needs its own target. -->
  <div id="haut" tabindex="-1" />
  <header class="site-header">
    <div class="container site-header__bar" :class="{ 'site-header__bar--with-cta': variant === 'full' }">
      <NuxtLink class="brand" :to="localePath('index')" @click="scrollToTop">
        <img src="/images/symbole.png" alt="" width="44" height="50">
        <span class="brand__name"><span class="nowrap">{{ association.shortName }}</span> <span class="brand__status">{{ $t('nav.legalForm') }}</span></span>
      </NuxtLink>

      <div ref="menuRoot" class="main-menu">
        <button
          ref="menuTrigger"
          type="button"
          class="bar-button main-menu__button"
          :aria-expanded="menuOpen"
          :aria-controls="menuId"
          @click="toggleMenu"
        >
          <AppIcon :name="menuOpen ? 'close' : 'menu'" :size="24" />
          <span class="main-menu__label">{{ $t('nav.menu') }}</span>
        </button>

        <div :id="menuId" class="main-menu__panel" :class="{ 'main-menu__panel--open': menuOpen }">
          <nav v-if="variant === 'full'" class="site-nav" :aria-label="$t('nav.main')">
            <a
              v-for="link in links"
              :key="link.key"
              class="site-nav__link"
              :href="link.target"
              @click="closeMenu"
            >{{ $t(`nav.${link.key}`) }}</a>
          </nav>

          <div ref="toolsRoot" class="tools">
            <button
              ref="toolsTrigger"
              type="button"
              class="bar-button tools__button"
              :aria-label="$t('nav.tools')"
              :title="$t('nav.tools')"
              :aria-expanded="toolsOpen"
              :aria-controls="toolsId"
              @click="toggleTools"
            >
              <AppIcon :name="toolsOpen ? 'close' : 'tools'" :size="24" />
            </button>
            <div :id="toolsId" class="tools__panel" :class="{ 'tools__panel--open': toolsOpen }">
              <DisclosureMenu
                class="language-menu"
                :label="$t('nav.languages')"
                :accessible-label="$t('nav.language', { name: currentLocaleName })"
              >
                <template #trigger>
                  <FlagIcon :locale="locale" />
                </template>
                <template #default="{ close }">
                  <li v-for="item in locales" :key="item.code">
                    <NuxtLink
                      class="menu__item"
                      :class="{ 'menu__item--active': item.code === locale }"
                      :to="switchLocalePath(item.code)"
                      :lang="item.code"
                      :hreflang="item.code"
                      :aria-label="item.name"
                      :title="item.name"
                      :aria-current="item.code === locale ? 'true' : undefined"
                      @click="close"
                    >
                      <FlagIcon :locale="item.code" />
                      <AppIcon v-if="item.code === locale" name="check" />
                    </NuxtLink>
                  </li>
                </template>
              </DisclosureMenu>

              <DisclosureMenu :label="$t('reading.label')">
                <template #trigger>
                  <AppIcon name="book" />
                  <span class="reading-label">{{ $t('reading.label') }}</span>
                </template>
                <template #default="{ close }">
                  <li>
                    <NuxtLink
                      class="menu__item"
                      :class="{ 'menu__item--active': variant === 'easy' }"
                      :to="localePath(variant === 'easy' ? 'index' : 'easy-read')"
                      @click="close"
                    >
                      <span>
                        <strong>{{ $t('reading.easy') }}</strong>
                        <span class="menu__hint">{{ $t(variant === 'easy' ? 'reading.activeHint' : 'reading.easyHint') }}</span>
                      </span>
                      <AppIcon v-if="variant === 'easy'" name="check" />
                    </NuxtLink>
                  </li>
                  <li>
                    <button
                      type="button"
                      class="menu__item"
                      :class="{ 'menu__item--active': dyslexia }"
                      :aria-pressed="dyslexia"
                      @click="toggleDyslexia"
                    >
                      <span>
                        <strong>{{ $t('reading.dyslexia') }}</strong>
                        <span class="menu__hint">{{ $t(dyslexia ? 'reading.activeHint' : 'reading.dyslexiaHint') }}</span>
                      </span>
                      <AppIcon v-if="dyslexia" name="check" />
                    </button>
                  </li>
                </template>
              </DisclosureMenu>
            </div>
          </div>
        </div>
      </div>

      <a v-if="variant === 'full'" class="button site-header__cta" href="#soutenir">{{ $t('nav.support') }}</a>
    </div>
  </header>
</template>

<style scoped>
/*
 * The bar folds in two steps:
 * under 64rem, languages and reading help move into the tools menu;
 * under 54rem, everything moves into a single menu.
 */
.site-header {
  position: sticky;
  z-index: 5;
  top: 0;
  background: var(--color-surface);
  box-shadow: 0 1px 0 var(--color-tint-strong);
}

/* On a very low screen (phone held sideways, strong zoom), the bar would hide the text. */
@media (height < 20rem) {
  .site-header {
    position: static;
  }
}

.site-header__bar {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding-block: 0.6rem;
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

.brand > img {
  flex: none;
}

.brand__status {
  color: var(--color-ink-soft);
  font-weight: 600;
}

.site-header__cta {
  flex: none;
  min-height: 2.75rem;
  padding: 0.25rem 1rem;
  font-size: 1rem;
  text-align: center;
}

.bar-button {
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-width: 2.75rem;
  min-height: 2.75rem;
  border-radius: 0.75rem;
  background: var(--color-tint);
  font-size: 1rem;
  font-weight: 700;
}

.bar-button:hover {
  background: var(--color-tint-strong);
}

.main-menu__button {
  display: inline-flex;
}

.tools__button {
  display: none;
}

@media (width < 64rem) {
  .main-menu__panel,
  .tools__panel {
    position: absolute;
    top: 100%;
    right: var(--space-gutter);
    display: none;
    flex-direction: column;
    gap: 0.75rem;
    width: min(24rem, 100% - 2 * var(--space-gutter));
    max-height: calc(100dvh - var(--header-height) - 1rem);
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 1rem;
    border: 2px solid var(--color-leaf);
    border-radius: var(--radius);
    background: #fff;
    box-shadow: 0 0.75rem 2rem rgb(0 60 30 / 0.18);
  }

  .main-menu__panel--open,
  .tools__panel--open {
    display: flex;
  }
}

.site-nav__link {
  display: flex;
  align-items: center;
  min-height: 3rem;
  padding: 0 0.6rem;
  border-radius: 0.75rem;
  color: inherit;
  font-size: 1.125rem;
  font-weight: 600;
  text-decoration: none;
}

.site-nav__link:hover {
  background: var(--color-tint);
}

.language-menu {
  --menu-min-width: 0;
  --menu-option-width: 4rem;
}

@media (width < 54rem) {
  .main-menu {
    order: 1;
  }

  /* Inside the main menu, the tools are always visible. */
  .tools__panel {
    position: static;
    display: flex;
    width: auto;
    max-height: none;
    overflow: visible;
    padding: 0;
    border: 0;
    border-radius: 0;
    box-shadow: none;
  }

  .site-nav + .tools {
    padding-top: 0.75rem;
    border-top: 1px solid var(--color-tint-strong);
  }
}

@media (width < 40rem) {
  .site-header__cta {
    padding-inline: 0.75rem;
  }

  .main-menu__label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /* OpenDyslexic is too wide for one line on the smallest phones. */
  .dyslexia .site-header__cta {
    flex-shrink: 1;
    min-width: 0;
  }
}

@media (40rem <= width < 54rem) {
  .site-header__bar {
    gap: 0.6rem;
  }

  .main-menu__button {
    padding: 0 0.9rem;
  }
}

@media (width < 27rem) {
  .site-header__bar--with-cta > .brand {
    gap: 0.5rem;
    font-size: 1.05rem;
  }
}

@media (width < 21.5rem) {
  .site-header__bar--with-cta .brand__name {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
}

@media (width < 36rem), (54rem <= width < 60rem) {
  .dyslexia .site-header__bar--with-cta .brand__name {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
}

@media (width >= 54rem) {
  .site-header__bar {
    gap: 0.75rem;
  }

  /* The main menu no longer exists visually: its content sits in the bar. */
  .main-menu,
  .main-menu__panel {
    display: contents;
  }

  .main-menu__button {
    display: none;
  }

  .tools__button {
    display: inline-flex;
  }

  .site-nav {
    display: flex;
    gap: 1.35rem;
  }

  .site-nav__link {
    min-height: 2.75rem;
    padding: 0;
    font-size: 1rem;
    white-space: nowrap;
  }

  .site-nav__link:hover {
    background: none;
    text-decoration: underline;
    text-decoration-color: var(--color-leaf);
    text-decoration-thickness: 3px;
    text-underline-offset: 0.4em;
  }

  /* OpenDyslexic is wide: smaller text keeps the bar on one line. */
  .dyslexia .site-nav {
    gap: 0.8rem;
  }

  .dyslexia .site-nav__link,
  .dyslexia .site-header__cta,
  .dyslexia .tools__panel :deep(.menu__trigger) {
    font-size: 0.8125rem;
  }
}

@media (width >= 64rem) {
  .tools__button {
    display: none;
  }

  .tools__panel {
    display: flex;
  }
}

@media (width >= 75rem) {
  .site-header__cta {
    min-height: 3rem;
    padding-inline: 1.5rem;
  }

  .dyslexia .site-header__cta {
    padding-inline: 1rem;
  }
}

/* Between these widths, the bar in OpenDyslexic only fits without its secondary words. */
@media (54rem <= width < 80rem) {
  .dyslexia .site-header__bar--with-cta .brand__status {
    display: none;
  }
}

@media (64rem <= width < 75rem) {
  .dyslexia .site-header__bar--with-cta .reading-label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
}
</style>
