<script setup>
defineProps({ shown: { type: Boolean, default: false } });
</script>

<template>
  <div class="toast" :class="{ 'toast--shown': shown }" role="status">Saved</div>
</template>

<style scoped>
.toast {
  position: fixed;
  inset-block-end: var(--space-4);
  inset-inline-end: var(--space-4);
  padding: var(--space-3) var(--space-4);
  border-inline-start: 4px solid var(--color-primary);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
  opacity: 0;
  transform: translateY(16px);
  transition: opacity 200ms ease-out, transform 200ms ease-out;
  pointer-events: none;
}

.toast--shown {
  opacity: 1;
  transform: translateY(0);
}
</style>
