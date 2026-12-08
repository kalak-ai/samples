import { useEffect, useState } from "react";
import { products } from "../data/products";

// A carousel moved by script: the slide changes every 2 seconds.
export function Carousel() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % products.length), 2000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="w-64 overflow-hidden rounded-card" aria-label="Carousel">
      <div className="flex" style={{ transform: `translateX(-${index * 100}%)`, transition: "transform 500ms ease" }}>
        {products.map((p) => (
          <img key={p.slug} src={p.image} alt={p.title} className="w-64 shrink-0" />
        ))}
      </div>
    </div>
  );
}
