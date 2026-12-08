<script>
  import { detail } from './data/products.js';

  let { product } = $props();
  let open = $state(false);
</script>

<!-- The frame is the card's container: the card's layout follows the frame's width, not the page's. -->
<div class="card-frame">
  <article class="card">
    <img class="card__image" src={product.image} alt={product.title} width="320" height="200" />
    <div class="card__body">
      <h3 class="card__title">{product.title}</h3>
      <p class="card__price">${product.price}</p>
      {#if open}
        <p class="card__detail">{detail}</p>
      {/if}
      <div class="card__actions">
        <button class="button" type="button" aria-expanded={open} onclick={() => (open = !open)}>More</button>
        <a class="card__link" href="/products/{product.slug}">View details</a>
      </div>
    </div>
  </article>
</div>

<style lang="scss">
  @use './styles/variables' as *;

  .card-frame {
    container: card / inline-size;
  }

  // Wide layout: the image beside the text.
  .card {
    display: flex;
    flex-direction: row;
    gap: $space-4;
    padding: $space-4;
    border: 1px solid $color-border;
    border-radius: $radius-md;
    background: $color-surface;
    box-shadow: $shadow-card;
  }

  .card__image {
    width: 40%;
    height: auto;
    border-radius: $radius-sm;
  }

  .card__body {
    display: flex;
    flex-direction: column;
    gap: $space-2;
  }

  .card__title {
    margin: 0;
    font-size: $font-size-lg;
  }

  .card__price {
    margin: 0;
    color: #b45309;
    font-weight: 600;
  }

  .card__detail {
    margin: 0;
    color: $color-muted;
  }

  .card__actions {
    display: flex;
    align-items: center;
    gap: $space-3;
  }

  .card__link {
    color: $color-primary;
  }

  // Narrow layout, when the card's container is under 400px: the image above the text, and a fluid title size.
  @container card (max-width: 399px) {
    .card {
      flex-direction: column;
    }

    .card__image {
      width: 100%;
    }

    .card__title {
      font-size: clamp(18px, 0.9rem + 1vw, 24px);
    }
  }
</style>
