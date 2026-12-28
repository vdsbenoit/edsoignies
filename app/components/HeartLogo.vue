<script setup lang="ts">
const { features } = useAppConfig()
const image = useImage()
const uid = useId()

const leftPhoto = image('/images/sourire.jpg', { width: 700, format: 'webp' })
const rightPhoto = image('/images/chien.jpg', { width: 760, format: 'webp' })
</script>

<template>
  <div class="heart" :class="{ 'heart--with-words': features.wordCloud }">
    <svg class="heart__drawing" viewBox="66 0 624 704" role="img" :aria-label="$t('hero.imageAlt')">
      <defs>
        <clipPath :id="`${uid}-left`"><path d="M150 174C255 225 316 335 316 455c0 105-34 185-69 242 8-107-22-177-87-235-55-47-85-97-85-164 0-58 30-108 75-124Z" /></clipPath>
        <clipPath :id="`${uid}-right`"><path d="M596 207c34 33 47 68 47 108 0 85-53 155-143 230-80 67-160 120-240 153 70-58 105-108 125-248 15-120 35-235 211-243Z" /></clipPath>
      </defs>
      <g :clip-path="`url(#${uid}-left)`">
        <rect class="fill-leaf" x="60" y="160" width="270" height="545" />
        <image :href="leftPhoto" x="-45" y="118" width="440" height="586" preserveAspectRatio="xMidYMid slice" />
      </g>
      <g :clip-path="`url(#${uid}-right)`">
        <rect class="fill-teal" x="250" y="200" width="400" height="500" />
        <image :href="rightPhoto" x="256" y="112" width="480" height="720" preserveAspectRatio="xMidYMid slice" />
      </g>
      <path class="fill-green" d="M163 163C220 135 320 140 364 236 410 150 500 145 582 195 500 200 430 225 405 300 380 380 390 440 350 560 325 630 290 670 255 699 300 630 328 550 328 455 328 330 265 215 163 163Z" />
      <circle class="fill-leaf" cx="129" cy="110" r="55" />
      <circle class="fill-green" cx="370" cy="86" r="86" />
      <circle class="fill-teal" cx="628" cy="152" r="53" />
    </svg>
    <WordCloud v-if="features.wordCloud" />
  </div>
</template>

<style scoped>
.heart {
  position: relative;
  container-type: inline-size;
  max-width: 44rem;
}

.heart__drawing {
  width: 80%;
  height: auto;
  margin-inline: auto;
}

.heart--with-words {
  aspect-ratio: 100 / 92;
}

.heart--with-words .heart__drawing {
  position: absolute;
  top: 15%;
  left: 21%;
  width: 57%;
}

.fill-leaf {
  fill: var(--color-leaf);
}

.fill-green {
  fill: var(--color-green);
}

.fill-teal {
  fill: var(--color-teal);
}
</style>
