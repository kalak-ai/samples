import { Link, useParams } from "react-router";
import { Icon } from "../components/Icon";
import { ProductCard } from "../components/ProductCard";
import { products } from "../data/products";

export function ProductDetail() {
  const { slug } = useParams();
  const index = products.findIndex((p) => p.slug === slug);
  const product = products[index];
  if (!product) return <p>No such product. <Link to="/" className="underline">Back to the shop</Link></p>;
  // One card used on its own, not from a loop: "just this one" can be written here (F-EE-12).
  const suggestion = products[(index + 1) % products.length];
  return (
    <div className="space-y-12">
      <article className="max-w-2xl space-y-4">
        <img src={product.image} alt={product.title} className="w-full rounded-card" />
        <h1 className="text-3xl font-bold">{product.title}</h1>
        <p className="flex items-center gap-2">${product.price} <Icon name="star" /> <Icon name="info" /></p>
        <p>{product.detail}</p>
        <Link to="/" className="text-primary underline">Back to the shop</Link>
      </article>
      <section aria-labelledby="suggestion" className="max-w-xs space-y-4">
        <h2 id="suggestion" className="text-xl font-semibold">You may also like</h2>
        <ProductCard product={suggestion} />
      </section>
    </div>
  );
}
