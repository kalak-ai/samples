<script>
  let { data } = $props();
</script>

<div class="product">
  <h1>{data.product.title}</h1>
  <img src={data.product.image} alt={data.product.title} width="480" height="300" />
  <p>${data.product.price}</p>
  <p>{data.detail}</p>
  <a href="/">Back to all products</a>
</div>

<style lang="scss">
  @use '../../../lib/styles/variables' as *;

  .product img {
    max-width: 100%;
    height: auto;
    border-radius: $radius-md;
  }
</style>
