<script>
  import '#lib/styles/global.scss';
  import Footer from '#lib/Footer.svelte';
  import Header from '#lib/Header.svelte';

  let { children } = $props();
</script>

<Header />
<main>
  {@render children()}
</main>
<Footer />
