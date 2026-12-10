<script setup>
import { VueDatePicker } from '@vuepic/vue-datepicker';
import { onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import Card from '../Card.vue';
import { products } from '../data/products.js';
import Toast from '../Toast.vue';

const { t } = useI18n();
const search = ref('');
const visitDate = ref(null);
const saved = ref(false);
const swatches = ref(null);

function send() {
  saved.value = true;
  setTimeout(() => {
    saved.value = false;
  }, 3000);
}

function throwAnError() {
  throw new Error('Boom');
}

function rejectAPromise() {
  Promise.reject(new Error('Nobody handles this'));
}

onMounted(() => {
  const context = swatches.value.getContext('2d');
  ['#d6c7b0', '#9a6b4f', '#4b5d52', '#c47f3d'].forEach((colour, i) => {
    context.fillStyle = colour;
    context.fillRect(i * 60, 0, 60, 60);
  });
});
</script>

<template>
  <div class="page home">
    <section class="hero">
      <video class="hero__video" src="/media/sample.webm" autoplay muted loop playsinline width="480" height="270"></video>
      <div class="hero__text">
        <h1>Welcome back</h1>
        <p class="hero__tagline">{{ t('hero.tagline') }}</p>
        <p class="total">Total: <strong>12</strong> items</p>
        <a class="button hero__cta" href="#products">{{ t('hero.cta') }}</a>
        <p class="banner">Free shipping on orders over $50 this week</p>
      </div>
    </section>

    <label class="search">
      Search
      <input v-model="search" class="field" type="search" placeholder="Search products" />
    </label>

    <section id="products" class="card-list">
      <Card v-for="product in products" :key="product.slug" :product="product" />
    </section>

    <div class="home__columns">
      <form class="signup" @submit.prevent="send">
        <h2>Create an account</h2>
        <label>Name <input class="field" name="name" type="text" autocomplete="name" /></label>
        <label>Email <input class="field" name="email" type="email" autocomplete="email" required /></label>
        <label>Password <input class="field" name="password" type="password" autocomplete="new-password" /></label>
        <button class="button" type="submit">Create account</button>
      </form>

      <section class="visit">
        <h2>{{ t('visit.title') }}</h2>
        <p>{{ t('visit.date') }}</p>
        <VueDatePicker v-model="visitDate" />
      </section>

      <section class="swatches">
        <h2>Our colours</h2>
        <canvas ref="swatches" width="240" height="60" aria-label="Four glaze colours"></canvas>
      </section>
    </div>

    <section class="try">
      <h2>For testing</h2>
      <button class="button" type="button" @click="throwAnError">Throw an error</button>
      <button class="button" type="button" @click="rejectAPromise">Reject a promise</button>
    </section>

    <Toast :shown="saved" />
  </div>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
}

.hero {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  animation: fade 600ms ease-out both;
}

.hero__video {
  width: 100%;
  max-width: 480px;
  height: auto;
  border-radius: var(--radius-md);
}

.hero__text h1 {
  margin: 0;
  font-size: var(--font-size-xl);
}

.hero__tagline {
  font-family: var(--font-heading);
  font-size: 28px;
}

.search {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  max-width: 400px;
}

.card-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
}

.home__columns {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
}

.signup {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

/* The button keeps the width of its text; a column would stretch it to the form's width. */
.signup button[type="submit"] {
  align-self: flex-start;
}

.signup h2,
.visit h2,
.swatches h2,
.try h2 {
  margin: 0 0 var(--space-2);
}

.try {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  align-items: center;
}

.try h2 {
  width: 100%;
}

@media (min-width: 768px) {
  .hero {
    flex-direction: row;
    align-items: center;
  }

  .card-list {
    grid-template-columns: repeat(2, 1fr);
  }

  .home__columns {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .card-list {
    grid-template-columns: repeat(4, 1fr);
  }

  .home__columns {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>

<!-- Not scoped, so the animation keeps its own name in the page. -->
<style>
@keyframes fade {
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}
</style>
