<script>
  // A dialog from an installed package (bits-ui), with its own close button.
  import { Dialog } from 'bits-ui';
</script>

<Dialog.Root>
  <Dialog.Trigger class="button">Size guide</Dialog.Trigger>
  <Dialog.Portal>
    <Dialog.Overlay class="size-guide__overlay" />
    <Dialog.Content class="size-guide">
      <Dialog.Title class="size-guide__title">Size guide</Dialog.Title>
      <Dialog.Description>The apron fits most adults; the mug holds 350 ml.</Dialog.Description>
      <Dialog.Close class="button">Close</Dialog.Close>
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>

<style lang="scss">
  @use './styles/variables' as *;

  // The package renders these outside this element, so they are styled globally.
  :global(.size-guide__overlay) {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.4);
  }

  :global(.size-guide) {
    position: fixed;
    inset-block-start: 50%;
    inset-inline-start: 50%;
    display: flex;
    flex-direction: column;
    gap: $space-3;
    width: min(90vw, 360px);
    padding: $space-6;
    border-radius: $radius-md;
    background: $color-surface;
    color: $color-text;
    box-shadow: $shadow-card;
    transform: translate(-50%, -50%);
  }

  :global(.size-guide__title) {
    margin: 0;
    font-family: $font-heading;
    font-size: $font-size-lg;
  }
</style>
