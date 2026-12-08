<script>
  import { products } from '#lib/data/products.js';
</script>

<div class="pricing">
  <h1>Pricing</h1>
  <table>
    <tbody>
      {#each products as product (product.slug)}
        <tr>
          <th scope="row"><a href="/products/{product.slug}">{product.title}</a></th>
          <td>${product.price}</td>
        </tr>
      {/each}
    </tbody>
  </table>
  <p><a href="/about">About the shop</a></p>
</div>

<style lang="scss">
  @use '../../lib/styles/variables' as *;

  table {
    border-collapse: collapse;
  }

  th,
  td {
    padding: $space-2 $space-4;
    border-bottom: 1px solid $color-border;
    text-align: start;
  }
</style>
