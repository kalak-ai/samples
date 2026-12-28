import { useEffect, useRef } from "react";
import { Button } from "../components/Button";
import { Icon } from "../components/Icon";
import { ProductCard } from "../components/ProductCard";
import { ShippingDialog } from "../components/ShippingDialog";
import { SignUpForm } from "../components/SignUpForm";
import { products } from "../data/products";
import { countPageView } from "../pageViews";

export function Home() {
  const lateSlot = useRef<HTMLDivElement>(null);

  useEffect(() => countPageView("/"), []);

  // Adds an element with the DOM, outside React, after the page has loaded.
  useEffect(() => {
    const timer = setTimeout(() => {
      if (lateSlot.current && !lateSlot.current.hasChildNodes()) {
        const note = document.createElement("p");
        note.textContent = "Added by script after load";
        lateSlot.current.append(note);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-12">
      <section className="space-y-2">
        <h1 className="text-2xl font-bold text-[rgb(10,_36,_52)]">Welcome back</h1>
        <p>Total: <strong>12</strong> items</p>
        <p className="text-xs text-faint">Prices include tax</p>
        <p className="flex items-center gap-2 text-sm">
          <span className="inline-block size-2 rounded-full bg-primary animate-pulse-dot" /> Store open
        </p>
        <p className="w-[420px] rounded-md bg-line px-3 py-2 text-sm">Free shipping on orders over $50 this week</p>
        <div ref={lateSlot} />
      </section>

      <section className="space-y-4">
        <label className="block max-w-md">
          Search
          <input type="search" placeholder="Search products" className="mt-1 block w-full rounded-md border border-line px-3 py-2 text-ink" />
        </label>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
        <div className="flex items-center gap-4">
          <ShippingDialog />
          <button type="button" aria-label="Add to favourites" className="size-6 rounded text-primary">
            <Icon name="heart" />
          </button>
        </div>
      </section>

      <section className="reveal-on-scroll rounded-card bg-primary p-8 text-surface">
        <h2 className="text-2xl font-semibold">Made by hand</h2>
        <p className="mt-2">Every piece is made in our own workshop.</p>
        {/* A flaw to be found (QA-01): an image with no alt text. It is drawn from data, so it is no file of the assets. */}
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Crect width='48' height='48' rx='8' fill='%23ffffff'/%3E%3C/svg%3E" width="48" height="48" className="mt-4" />
      </section>

      <SignUpForm />

      <section className="flex gap-4">
        <Button variant="secondary" onClick={() => { throw new Error("Boom"); }}>Throw an error</Button>
        <Button variant="secondary" onClick={() => { Promise.reject(new Error("Nobody handles this")); }}>Reject a promise</Button>
      </section>
    </div>
  );
}
