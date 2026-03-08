"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { previewCart } from "@/lib/api";
import { useCart } from "@/lib/cart-context";
import { formatCurrency } from "@/lib/format";

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();
  const [previewSubtotal, setPreviewSubtotal] = useState<string | null>(null);
  const [previewError, setPreviewError] = useState<string | null>(null);

  useEffect(() => {
    const loadPreview = async () => {
      if (items.length === 0) {
        setPreviewSubtotal(null);
        return;
      }
      try {
        const response = await previewCart(items);
        setPreviewSubtotal(response.subtotal);
        setPreviewError(null);
      } catch (error) {
        setPreviewError(error instanceof Error ? error.message : "Cart validation failed");
      }
    };
    void loadPreview();
  }, [items]);

  const displaySubtotal = useMemo(
    () => (previewSubtotal ? Number(previewSubtotal) : subtotal),
    [previewSubtotal, subtotal]
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <section className="rounded-[2rem] border border-sand/70 bg-white p-8 shadow-soft">
        <h1 className="font-display text-5xl">Shopping Cart</h1>
        <p className="mt-2 text-sm text-ink/60">{items.length} item(s) selected</p>

        {items.length === 0 ? (
          <div className="mt-8 space-y-4">
            <p className="text-ink/70">Your cart is empty.</p>
            <Link
              href="/catalog"
              className="inline-block rounded-full bg-ink px-6 py-3 text-xs uppercase tracking-[0.2em] text-white"
            >
              Browse Catalog
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            {items.map((item) => (
              <article key={item.product.id} className="flex gap-4 border-b border-sand/60 pb-6">
                <div className="relative h-32 w-24 overflow-hidden rounded-xl">
                  <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <h2 className="font-display text-2xl">{item.product.name}</h2>
                    <p className="text-sm text-ink/65">{formatCurrency(item.product.price)}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="h-8 w-8 rounded-full border border-sand"
                      >
                        -
                      </button>
                      <span className="text-sm">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="h-8 w-8 rounded-full border border-sand"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.product.id)}
                      className="text-xs uppercase tracking-[0.2em] text-ink/50"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <aside className="h-fit rounded-[2rem] border border-sand/70 bg-white p-8 shadow-soft">
        <h2 className="font-display text-3xl">Order Summary</h2>
        <div className="mt-6 space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="uppercase tracking-[0.2em] text-ink/60">Subtotal</span>
            <span>{formatCurrency(displaySubtotal)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="uppercase tracking-[0.2em] text-ink/60">Shipping</span>
            <span>Calculated at checkout</span>
          </div>
        </div>

        {previewError && <p className="mt-4 text-sm text-red-700">{previewError}</p>}

        <Link
          href="/checkout"
          className={`mt-8 block rounded-full px-6 py-3 text-center text-xs uppercase tracking-[0.2em] text-white ${
            items.length === 0 ? "pointer-events-none bg-ink/40" : "bg-ink hover:bg-accentDark"
          }`}
        >
          Proceed to Checkout
        </Link>
      </aside>
    </div>
  );
}
