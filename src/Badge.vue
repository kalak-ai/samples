<script setup>
defineProps({ label: { type: String, default: 'New' } });
</script>

<template>
  <span class="badge">{{ label }}</span>
</template>

<style scoped>
.badge {
  display: inline-block;
  padding: 0 var(--space-2);
  border-radius: var(--radius-sm);
  background: var(--color-primary);
  color: var(--color-primary-text);
  font-size: 12px;
  line-height: 20px;
}
</style>
