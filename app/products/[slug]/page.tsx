import Link from 'next/link';
import { notFound } from 'next/navigation';
import { detail, findProduct, products } from '../../../lib/products';
import styles from './product.module.css';

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const product = findProduct((await params).slug);
  return { title: `${product ? product.title : 'Product not found'} · Sample Shop` };
}

export default async function ProductPage({ params }: Props) {
  const product = findProduct((await params).slug);
  if (!product) notFound();
  return (
    <div className={`page ${styles.product}`}>
      <h1>{product.title}</h1>
      <img src={product.image} alt={product.title} width="480" height="300" />
      <p>${product.price}</p>
      <p>{detail}</p>
      <Link href="/">Back to all products</Link>
    </div>
  );
}
