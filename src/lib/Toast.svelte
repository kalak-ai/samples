<script>
  let { shown = false } = $props();
</script>

<div class="toast" class:toast--shown={shown} role="status">Saved</div>

<style lang="scss">
  @use './styles/variables' as *;

  .toast {
    position: fixed;
    inset-block-end: $space-4;
    inset-inline-end: $space-4;
    padding: $space-3 $space-4;
    border-inline-start: 4px solid $color-primary;
    border-radius: $radius-sm;
    background: $color-surface;
    color: $color-text;
    box-shadow: $shadow-card;
    opacity: 0;
    transform: translateY(16px);
    transition:
      opacity 200ms ease-out,
      transform 200ms ease-out;
    pointer-events: none;
  }

  .toast--shown {
    opacity: 1;
    transform: translateY(0);
  }
</style>
