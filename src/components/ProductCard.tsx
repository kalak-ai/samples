import { useState } from "react";
import { Link } from "react-router";
import type { Product } from "../data/products";
import { Button } from "./Button";

type ProductCardProps = {
  product: Product;
  className?: string;
};

// One product card. It passes className through to its outer element.
export function ProductCard({ product, className = "" }: ProductCardProps) {
  const [open, setOpen] = useState(false);
  return (
    <article className={`overflow-hidden rounded-card bg-surface text-ink shadow-card ${className}`}>
      <img src={product.image} alt={product.title} className="h-40 w-full object-cover" />
      <div className="p-4 rounded-lg">
        <h3 className="whitespace-nowrap text-lg font-semibold">{product.title}</h3>
        <p className="mt-1 text-sm">${product.price}</p>
        <div className="mt-4 flex items-center gap-4">
          <Button variant="secondary" wide={product.slug === "linen-apron"} onClick={() => setOpen(!open)}>More</Button>
          <Link to={`/products/${product.slug}`} className="text-sm text-primary underline">View details</Link>
        </div>
        {open && <p className="mt-3 text-sm">{product.detail}</p>}
      </div>
    </article>
  );
}
