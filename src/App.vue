<script setup>
import AppFooter from './AppFooter.vue';
import AppHeader from './AppHeader.vue';
</script>

<template>
  <AppHeader />
  <main>
    <RouterView />
  </main>
  <AppFooter />
</template>

<style>
.late-banner {
  margin: 0;
  padding: var(--space-2) var(--space-4);
  background: var(--color-surface);
  color: var(--color-muted);
  text-align: center;
}
</style>
