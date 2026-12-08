export type Product = { slug: string; title: string; price: number; image: string };

// The four products every sample app shows, in this order.
export const products: Product[] = [
  { slug: 'ceramic-mug', title: 'Ceramic Mug', price: 18, image: '/images/ceramic-mug.svg' },
  { slug: 'linen-apron', title: 'Linen Apron', price: 32, image: '/images/linen-apron.svg' },
  { slug: 'oak-cutting-board', title: 'Oak Cutting Board', price: 45, image: '/images/oak-cutting-board.svg' },
  { slug: 'copper-kettle', title: 'Copper Kettle', price: 60, image: '/images/copper-kettle.svg' },
];

export const detail = 'Handmade in small batches.';

export const findProduct = (slug: string) => products.find((p) => p.slug === slug);
