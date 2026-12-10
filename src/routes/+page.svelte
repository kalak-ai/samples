<script>
  import { onMount } from 'svelte';
  import Card from '#lib/Card.svelte';
  import { products } from '#lib/data/products.js';
  import SizeGuide from '#lib/SizeGuide.svelte';
  import Toast from '#lib/Toast.svelte';

  let saved = $state(false);
  let swatches;

  function send(event) {
    event.preventDefault();
    saved = true;
    setTimeout(() => {
      saved = false;
    }, 3000);
  }

  function throwAnError() {
    throw new Error('Boom');
  }

  function rejectAPromise() {
    Promise.reject(new Error('Nobody handles this'));
  }

  onMount(() => {
    const context = swatches.getContext('2d');
    ['#d6c7b0', '#9a6b4f', '#4b5d52', '#c47f3d'].forEach((colour, i) => {
      context.fillStyle = colour;
      context.fillRect(i * 60, 0, 60, 60);
    });
  });
</script>

<div class="home">
  <section class="hero">
    <video class="hero__video" src="/media/sample.webm" autoplay muted loop playsinline width="480" height="270"></video>
    <div class="hero__text">
      <h1>Welcome back</h1>
      <p class="hero__tagline">Things for the kitchen, made by hand.</p>
      <p class="total">Total: <strong>12</strong> items</p>
      <a class="button" href="#products">Shop now</a>
      <p class="banner">Free shipping on orders over $50 this week</p>
    </div>
  </section>

  <section id="products" class="card-list">
    {#each products as product (product.slug)}
      <Card {product} />
    {/each}
  </section>

  <div class="home__columns">
    <form class="signup" onsubmit={send}>
      <h2>Create an account</h2>
      <label>Name <input class="field" name="name" type="text" autocomplete="name" /></label>
      <label>Email <input class="field" name="email" type="email" autocomplete="email" required /></label>
      <label>Password <input class="field" name="password" type="password" autocomplete="new-password" /></label>
      <button class="button" type="submit">Create account</button>
    </form>

    <section class="sizes">
      <h2>Sizes</h2>
      <p>Not sure what fits? Open the guide.</p>
      <SizeGuide />
    </section>

    <section class="swatches">
      <h2>Our colours</h2>
      <canvas bind:this={swatches} width="240" height="60" aria-label="Four glaze colours"></canvas>
    </section>
  </div>

  <!-- Plays as it scrolls through the view: a scroll-driven CSS animation. -->
  <section class="workshop">
    <h2>From our workshop</h2>
    <p>Every piece is shaped, finished and checked by the same two people.</p>
  </section>

  <section class="try">
    <h2>For testing</h2>
    <button class="button" type="button" onclick={throwAnError}>Throw an error</button>
    <button class="button" type="button" onclick={rejectAPromise}>Reject a promise</button>
  </section>

  <Toast shown={saved} />
</div>

<style lang="scss">
  @use '../lib/styles/variables' as *;
  @use '../lib/styles/mixins' as *;

  .home {
    display: flex;
    flex-direction: column;
    gap: $space-8;
  }

  .hero {
    display: flex;
    flex-direction: column;
    gap: $space-6;
    padding: $space-4;
    animation: fade-up 600ms ease-out both;
  }

  .hero__video {
    width: 100%;
    max-width: 480px;
    height: auto;
    border-radius: $radius-md;
  }

  .hero__text h1 {
    margin: 0;
    font-size: $font-size-xl;
  }

  .hero__tagline {
    font-family: $font-heading;
    font-size: 24px;
  }

  .card-list {
    display: grid;
    grid-template-columns: 1fr;
    gap: $space-4;
  }

  .home__columns {
    display: grid;
    grid-template-columns: 1fr;
    gap: $space-8;
  }

  .signup {
    display: flex;
    flex-direction: column;
    gap: $space-3;

    label {
      display: flex;
      flex-direction: column;
      gap: $space-1;
    }

    // The button keeps the width of its text; a column would stretch it to the form's width.
    button[type="submit"] {
      align-self: flex-start;
    }
  }

  h2 {
    margin: 0 0 $space-2;
  }

  .workshop {
    padding: $space-8 $space-6;
    border-radius: $radius-md;
    background: $color-surface;
    animation: reveal linear both;
    animation-timeline: view();
    animation-range: entry 0% cover 40%;
  }

  .try {
    display: flex;
    flex-wrap: wrap;
    gap: $space-3;
    align-items: center;

    h2 {
      width: 100%;
    }
  }

  @include from(md) {
    .hero {
      flex-direction: row;
      align-items: center;
      padding: $space-6;
    }

    .card-list {
      grid-template-columns: repeat(2, 1fr);
    }

    .home__columns {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @include from(lg) {
    .hero {
      padding: $space-8;
    }

    .card-list {
      grid-template-columns: repeat(4, 1fr);
    }

    .home__columns {
      grid-template-columns: repeat(3, 1fr);
    }
  }
</style>
