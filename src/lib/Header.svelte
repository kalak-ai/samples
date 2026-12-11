<script>
  import { page } from '$app/state';

  let menuOpen = $state(false);
  let search = $state('');
  let demoAsked = $state(false);

  const links = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/animations', label: 'Animations' },
  ];
</script>

<header class="header">
  <a class="header__brand" href="/">Sample Shop</a>
  <span class="status"><span class="status-dot" aria-hidden="true"></span>Store open</span>
  <nav class="header__nav" aria-label="Main">
    {#each links as link (link.href)}
      <a href={link.href} aria-current={page.url.pathname === link.href ? 'page' : undefined}>{link.label}</a>
    {/each}
    <a class="header__careers" href="/about#careers">Careers</a>
  </nav>

  <label class="search">
    Search
    <input bind:value={search} class="field" type="search" placeholder="Search products" />
  </label>

  <div class="menu">
    <button class="menu__button" type="button" aria-expanded={menuOpen} aria-controls="shop-menu" onclick={() => (menuOpen = !menuOpen)}>
      Menu
    </button>
    {#if menuOpen}
      <ul id="shop-menu" class="menu__list">
        <li><a href="/products/ceramic-mug" onclick={() => (menuOpen = false)}>Ceramic Mug</a></li>
        <li><a href="/pricing" onclick={() => (menuOpen = false)}>Pricing</a></li>
        <li><a href="/about#careers" onclick={() => (menuOpen = false)}>Careers</a></li>
      </ul>
    {/if}
  </div>

  <button class="button header__demo" type="button" onclick={() => (demoAsked = true)}>
    {demoAsked ? 'Demo requested' : 'Request a demo'}
  </button>

  <a class="button header__contact" href="mailto:sales@example.com">Contact sales</a>
</header>

<style lang="scss">
  @use './styles/variables' as *;
  @use './styles/mixins' as *;

  .header {
    position: relative;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: $space-4;
    padding: $space-3 $space-4;
    border-bottom: 1px solid $color-border;
  }

  .header__brand {
    color: inherit;
    font-family: $font-heading;
    font-size: $font-size-lg;
    font-weight: 700;
    text-decoration: none;
  }

  .status {
    display: inline-flex;
    align-items: center;
    gap: $space-1;
    color: $color-muted;
  }

  .status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: $color-success;
    animation: pulse-dot 1.5s ease-in-out infinite;
  }

  .header__nav {
    display: flex;
    gap: $space-3;

    a {
      color: inherit;
      text-decoration: none;
    }

    a[aria-current='page'] {
      border-bottom: 2px solid $color-primary;
    }
  }

  .header__careers {
    display: none;
  }

  .search {
    display: flex;
    align-items: center;
    gap: $space-2;
  }

  .menu {
    position: relative;
  }

  .menu__button {
    padding: $space-2 $space-3;
    border: 1px solid $color-border;
    border-radius: $radius-sm;
    background: $color-surface;
    color: $color-text;
    font: inherit;
    cursor: pointer;
  }

  .menu__list {
    position: absolute;
    z-index: 10;
    inset-block-start: calc(100% + #{$space-1});
    inset-inline-start: 0;
    min-width: 180px;
    margin: 0;
    padding: $space-2 0;
    list-style: none;
    border: 1px solid $color-border;
    border-radius: $radius-md;
    background: $color-surface;
    box-shadow: $shadow-card;

    a {
      display: block;
      padding: $space-2 $space-4;
      color: $color-text;
      text-decoration: none;
    }
  }

  .header__contact,
  .header__demo {
    display: none;
  }

  @include from(md) {
    .header__careers {
      display: inline;
    }

    // Out of the flow (just under the header, at its end), so showing it moves nothing else in the header.
    .header__demo {
      display: inline-block;
      position: absolute;
      inset-block-start: calc(100% + #{$space-1});
      inset-inline-end: $space-4;
      z-index: 5;
    }
  }

  @include from(lg) {
    .header__contact {
      display: inline-block;
      margin-inline-start: auto;
    }
  }
</style>
