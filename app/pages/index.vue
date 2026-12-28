<script setup lang="ts">
import { association } from '~/data/association'

usePageSeo('home')

const dialog = useTemplateRef('dialog')

const groups = [
  { key: 'youth', card: 'card--leaf' },
  { key: 'families', card: '' },
  { key: 'volunteers', card: 'card--teal' },
] as const

const activities = [
  { key: 'art', image: 'dessin', position: '50% 50%' },
  { key: 'cooking', image: 'cuisine', position: '50% 28%' },
  { key: 'sport', image: 'balancoire', position: '50% 50%' },
  { key: 'animals', image: 'cheval', position: '50% 60%' },
] as const
</script>

<template>
  <div>
    <SiteHeader />
    <main id="contenu" tabindex="-1">
      <section class="container split hero">
        <div class="stack stack--start hero__text">
          <h1 class="display">
            {{ association.name }}
          </h1>
          <p class="tagline">
            {{ $t('hero.tagline') }}
          </p>
          <p class="lead measure">
            {{ $t('hero.text') }}
          </p>
          <div class="cluster">
            <a class="button" href="#soutenir">{{ $t('hero.support') }}</a>
            <a class="button button--outline" href="#contact">{{ $t('hero.contact') }}</a>
          </div>
        </div>
        <HeartLogo />
      </section>

      <section id="association" class="section section--tint">
        <div class="container stack stack--lg">
          <h2 class="title title--two-lines">
            <span class="title__line">{{ $t('association.titleStart') }}</span>
            {{ ' ' }}
            <span class="title__line">{{ $t('association.titleEnd') }}</span>
          </h2>
          <div class="groups">
            <div v-for="group in groups" :key="group.key" class="card stack stack--sm" :class="group.card">
              <h3 class="heading">
                {{ $t(`association.${group.key}.title`) }}
              </h3>
              <p>{{ $t(`association.${group.key}.text`) }}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="histoire" class="section">
        <div class="container split">
          <div class="stack">
            <h2 class="title">
              {{ $t('history.title') }}
            </h2>
            <p v-for="paragraph in 3" :key="paragraph" class="measure">
              {{ $t(`history.text${paragraph}`) }}
            </p>
          </div>
          <NuxtImg class="leaf" src="/images/rire.jpg" :alt="$t('history.imageAlt')" width="1400" height="935" sizes="xs:100vw sm:100vw md:50vw xl:580px" format="webp" loading="lazy" />
        </div>
      </section>

      <section id="activites" class="section section--tint">
        <div class="container stack stack--lg">
          <div class="stack">
            <h2 class="title">
              {{ $t('activities.title') }}
            </h2>
            <p class="activities__intro">
              {{ $t('activities.text') }}
              <a class="link" :href="association.facebook">{{ $t('activities.link') }}</a>.
            </p>
          </div>
          <div class="activities">
            <figure v-for="(activity, index) in activities" :key="activity.key" class="activity">
              <NuxtImg
                class="leaf activity__image"
                :class="{ 'leaf--flip': index % 2 }"
                :style="{ '--leaf-position': activity.position }"
                :src="`/images/${activity.image}.jpg`"
                :alt="$t(`activities.${activity.key}.imageAlt`)"
                width="560"
                sizes="xs:160px lg:25vw xl:280px"
                format="webp"
                loading="lazy"
              />
              <figcaption>
                <strong class="heading">{{ $t(`activities.${activity.key}.title`) }}</strong><br>
                {{ $t(`activities.${activity.key}.text`) }}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section class="section section--dark">
        <div class="container split weekend">
          <NuxtImg class="leaf leaf--flip weekend__image" style="--leaf-position: 65% 50%" src="/images/foret.jpg" :alt="$t('weekend.imageAlt')" width="1800" height="1322" sizes="xs:240px md:50vw xl:620px" format="webp" loading="lazy" />
          <div class="stack weekend__text">
            <h2 class="title">
              {{ $t('weekend.title') }}
            </h2>
            <p class="measure">
              {{ $t('weekend.text') }}
            </p>
          </div>
        </div>
      </section>

      <section id="soutenir" class="section">
        <div class="container split split--top">
          <div class="stack stack--start">
            <h2 class="title">
              <span class="title__line">{{ $t('support.titleStart') }}</span>
              {{ ' ' }}
              <span class="title__line">{{ $t('support.titleEnd') }}</span>
            </h2>
            <p class="measure">
              {{ $t('support.text') }}
            </p>
            <a class="button" :href="`mailto:${association.email}`">{{ $t('support.partner') }}</a>
          </div>
          <div class="panel stack stack--start">
            <h3 class="heading heading--lg">
              {{ $t('donation.title') }}
            </h3>
            <p>{{ $t('donation.text') }}</p>
            <p>
              <strong>
                {{ $t('donation.iban') }} <span class="nowrap">{{ association.iban }}</span><br>
                {{ $t('donation.communication') }}
              </strong>
            </p>
            <button type="button" class="button" aria-haspopup="dialog" @click="dialog?.open()">
              <AppIcon name="qr" :size="22" />{{ $t('qr.title') }}
            </button>
            <p class="small">
              {{ $t('donation.tax') }}
            </p>
          </div>
        </div>
      </section>
    </main>
    <SiteFooter />
    <DonationDialog ref="dialog" />
  </div>
</template>

<style scoped>
.hero {
  /* Once the columns stack, the heart comes first. */
  flex-wrap: wrap-reverse;
  gap: 2.5rem;
  padding-block: clamp(1.5rem, 3vw, 2.5rem) clamp(3rem, 6vw, 5rem);
}

.hero__text {
  --stack-gap: 1.75rem;
}

/* Stacked columns: a compact heart, so the title is visible without scrolling. */
@media (width < 52rem) {
  .hero {
    row-gap: 0.5rem;
    padding-top: 0.5rem;
  }

  .hero > .heart {
    max-width: 28rem;
    margin-inline: auto;
  }
}

.title--two-lines {
  font-size: var(--text-title-long);
}

.activities__intro {
  max-width: 40rem;
  font-size: 1.2rem;
}

.groups {
  display: grid;
  gap: 1.25rem;
}

@media (width >= 60rem) {
  .groups {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* Small screens: a thumbnail beside its text. Large screens: tall pictures in four columns. */
.activities {
  display: grid;
  gap: 1.5rem 2rem;
}

.activity {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.activity__image {
  --leaf-ratio: 1;

  flex: none;
  width: clamp(6.5rem, 30vw, 8rem);
}

@media (width >= 40rem) {
  .activities {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (width >= 64rem) {
  .activities {
    grid-template-columns: repeat(4, 1fr);
  }

  .activity {
    flex-direction: column;
    align-items: stretch;
  }

  .activity__image {
    --leaf-ratio: 4 / 5;

    width: 100%;
  }
}

.weekend__image {
  --leaf-ratio: 5 / 4;
}

/* Small screens: a small picture on the left of the text. */
@media (width < 54rem) {
  .weekend {
    display: grid;
    grid-template-columns: clamp(6.5rem, 30vw, 15rem) 1fr;
    gap: 1.25rem;
  }

  .weekend__image {
    --leaf-ratio: 1;

    min-width: 0;
  }
}

/* Phones: only the title fits beside the picture, the text takes the full width below. */
@media (width < 35rem) {
  .weekend__text {
    display: contents;
  }

  .weekend__text > p {
    grid-column: 1 / -1;
  }
}
</style>
