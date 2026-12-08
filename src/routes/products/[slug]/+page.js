import { error } from '@sveltejs/kit';
import { detail, products } from '#lib/data/products.js';

export function load({ params }) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) error(404, 'Product not found');
  return { product, detail };
}
