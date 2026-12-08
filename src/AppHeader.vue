<script setup>
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';
import { applyDirection, languages } from './i18n.js';

const { t, locale } = useI18n();
const route = useRoute();
const router = useRouter();

function chooseLanguage(event) {
  const lang = event.target.value;
  locale.value = lang;
  applyDirection(lang);
  router.replace({ path: route.path, query: { ...route.query, lang } });
}
</script>

<template>
  <header class="header">
    <RouterLink class="header__brand" to="/">Sample Shop</RouterLink>
    <span class="status"><span class="status-dot" aria-hidden="true"></span>Store open</span>
    <nav class="header__nav" aria-label="Main">
      <RouterLink to="/">{{ t('nav.home') }}</RouterLink>
      <RouterLink to="/about">{{ t('nav.about') }}</RouterLink>
      <RouterLink to="/animations">{{ t('nav.animations') }}</RouterLink>
      <RouterLink class="header__careers" to="/about#careers">{{ t('nav.careers') }}</RouterLink>
    </nav>
    <p class="basket">{{ t('basket.count', { count: 3 }) }}</p>
    <label class="header__language">
      {{ t('nav.language') }}
      <select :value="locale" aria-label="Language" @change="chooseLanguage">
        <option v-for="lang in languages" :key="lang" :value="lang">{{ lang }}</option>
      </select>
    </label>
    <a class="button header__contact" href="mailto:sales@example.com">Contact sales</a>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--color-border);
}

.header__brand {
  color: var(--color-text);
  font-family: var(--font-heading);
  font-size: var(--font-size-lg);
  font-weight: 700;
  text-decoration: none;
}

.status {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  color: var(--color-muted);
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-success);
  animation: pulse-dot 1.5s ease-in-out infinite;
}

.header__nav {
  display: flex;
  gap: var(--space-3);
}

.header__nav a {
  color: var(--color-text);
  text-decoration: none;
}

.header__nav a.router-link-exact-active {
  border-bottom: 2px solid var(--color-primary);
}

.header__careers {
  display: none;
}

.basket {
  margin: 0;
  color: var(--color-muted);
}

.header__contact {
  display: none;
}

@media (min-width: 768px) {
  .header__careers {
    display: inline;
  }
}

@media (min-width: 1024px) {
  .header__contact {
    display: inline-block;
    margin-inline-start: auto;
  }
}
</style>

<!-- Not scoped, so the animation keeps its own name in the page. -->
<style>
@keyframes pulse-dot {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.3;
  }
}
</style>
