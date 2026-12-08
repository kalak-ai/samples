<script setup>
import { ref } from 'vue';
import { detail } from './data/products.js';

defineProps({ product: { type: Object, required: true } });
const open = ref(false);
</script>

<template>
  <article class="card">
    <img class="card__image" :src="product.image" :alt="product.title" width="320" height="200" />
    <h3 class="card__title">{{ product.title }}</h3>
    <p class="card__price">${{ product.price }}</p>
    <p v-if="open" class="card__detail">{{ detail }}</p>
    <div class="card__actions">
      <button class="button" type="button" :aria-expanded="String(open)" @click="open = !open">More</button>
      <RouterLink class="card__link" :to="`/products/${product.slug}`">View details</RouterLink>
    </div>
  </article>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.card__image {
  width: 100%;
  height: auto;
  border-radius: var(--radius-sm);
}

.card__title {
  margin: 0;
  font-size: var(--font-size-lg);
}

.card__price {
  margin: 0;
  color: #b45309;
  font-weight: 600;
}

.card__detail {
  margin: 0;
  color: var(--color-muted);
}

.card__actions {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.card__link {
  color: var(--color-primary);
}
</style>
