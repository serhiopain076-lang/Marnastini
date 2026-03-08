"use client";

import Image from "next/image";
import Link from "next/link";

import { useCart } from "@/lib/cart-context";
import { formatCurrency } from "@/lib/format";

export const CartDrawer = () => {
  const { items, subtotal, isDrawerOpen, closeDrawer, updateQuantity, removeItem } = useCart();

  return (
    <>
      {isDrawerOpen && (
        <button
          type="button"
          aria-label="Close cart drawer overlay"
          onClick={closeDrawer}
          className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-sm"
        />
      )}

      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-soft transition-transform duration-300 ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-sand/70 px-6 py-5">
          <h2 className="font-display text-3xl">Cart</h2>
          <button
            type="button"
            onClick={closeDrawer}
            className="text-xs uppercase tracking-[0.2em] text-ink/70"
          >
            Close
          </button>
        </header>

        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <p className="text-sm text-ink/60">Your cart is currently empty.</p>
          ) : (
            items.map((item) => (
              <div key={item.product.id} className="flex gap-4 border-b border-sand/40 pb-4">
                <div className="relative h-24 w-20 overflow-hidden rounded-xl">
                  <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <p className="font-display text-xl">{item.product.name}</p>
                    <p className="text-sm text-ink/65">{formatCurrency(item.product.price)}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="h-7 w-7 rounded-full border border-sand"
                      >
                        -
                      </button>
                      <span className="text-sm">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="h-7 w-7 rounded-full border border-sand"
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
              </div>
            ))
          )}
        </div>

        <footer className="border-t border-sand/70 px-6 py-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm uppercase tracking-[0.2em] text-ink/60">Subtotal</span>
            <strong className="text-lg">{formatCurrency(subtotal)}</strong>
          </div>
          <div className="grid gap-3">
            <Link
              href="/cart"
              onClick={closeDrawer}
              className="rounded-full border border-accent px-5 py-3 text-center text-xs uppercase tracking-[0.2em] text-accent transition hover:bg-accent hover:text-white"
            >
              View Cart
            </Link>
            <Link
              href="/checkout"
              onClick={closeDrawer}
              className="rounded-full bg-ink px-5 py-3 text-center text-xs uppercase tracking-[0.2em] text-white transition hover:bg-accentDark"
            >
              Checkout
            </Link>
          </div>
        </footer>
      </aside>
    </>
  );
};
