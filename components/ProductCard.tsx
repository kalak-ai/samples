'use client';
import Link from 'next/link';
import { useState } from 'react';
import { detail, type Product } from '../lib/products';
import styles from './ProductCard.module.css';

// The product card. The home page makes the four cards from this one element and the list in lib/products.js.
export default function ProductCard({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  return (
    <article className={styles.card} data-testid="product-card">
      <img className={styles.image} src={product.image} alt={product.title} width="320" height="200" />
      <h3 className={styles.title}>{product.title}</h3>
      <p className={styles.price}>${product.price}</p>
      {open && <p className={styles.detail}>{detail}</p>}
      <div className={styles.actions}>
        <button className="button" type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
          More
        </button>
        <Link className={styles.link} href={`/products/${product.slug}`}>
          View details
        </Link>
      </div>
    </article>
  );
}
