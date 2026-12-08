<script setup>
import { computed } from 'vue';
import { detail, products } from '../data/products.js';

const props = defineProps({ slug: { type: String, required: true } });
const product = computed(() => products.find((p) => p.slug === props.slug));
</script>

<template>
  <div class="page product">
    <template v-if="product">
      <h1>{{ product.title }}</h1>
      <img :src="product.image" :alt="product.title" width="480" height="300" />
      <p>${{ product.price }}</p>
      <p>{{ detail }}</p>
    </template>
    <h1 v-else>Product not found</h1>
    <RouterLink to="/">Back to all products</RouterLink>
  </div>
</template>

<style scoped>
.product img {
  max-width: 100%;
  height: auto;
  border-radius: var(--radius-md);
}
</style>
