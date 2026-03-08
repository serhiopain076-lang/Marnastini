"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { createOrder } from "@/lib/api";
import { useCart } from "@/lib/cart-context";
import { formatCurrency } from "@/lib/format";

type CheckoutFormState = {
  customer_name: string;
  customer_email: string;
  line1: string;
  line2: string;
  city: string;
  region: string;
  postal_code: string;
  country: string;
};

const initialFormState: CheckoutFormState = {
  customer_name: "",
  customer_email: "",
  line1: "",
  line2: "",
  city: "",
  region: "",
  postal_code: "",
  country: "United States"
};

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const [form, setForm] = useState<CheckoutFormState>(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (items.length === 0) {
      return;
    }
    setIsSubmitting(true);
    setError(null);

    try {
      const order = await createOrder({
        customer_name: form.customer_name,
        customer_email: form.customer_email,
        shipping_address: {
          line1: form.line1,
          line2: form.line2,
          city: form.city,
          region: form.region,
          postal_code: form.postal_code,
          country: form.country
        },
        items: items.map((item) => ({
          product_id: item.product.id,
          quantity: item.quantity
        }))
      });
      clearCart();
      router.push(`/checkout/success?orderId=${order.id}`);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Checkout failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <section className="rounded-[2rem] border border-sand/70 bg-white p-10 text-center shadow-soft">
        <h1 className="font-display text-5xl">Checkout</h1>
        <p className="mt-3 text-ink/70">Your cart is empty. Add products before placing an order.</p>
        <Link
          href="/catalog"
          className="mt-6 inline-block rounded-full bg-ink px-6 py-3 text-xs uppercase tracking-[0.2em] text-white"
        >
          Shop Catalog
        </Link>
      </section>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <form onSubmit={onSubmit} className="space-y-6 rounded-[2rem] border border-sand/70 bg-white p-8 shadow-soft">
        <div>
          <h1 className="font-display text-5xl">Checkout</h1>
          <p className="mt-2 text-sm text-ink/60">Enter shipping details to complete your order.</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="customer_name" className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink/60">
              Full Name
            </label>
            <input
              id="customer_name"
              required
              value={form.customer_name}
              onChange={(event) => setForm((current) => ({ ...current, customer_name: event.target.value }))}
              className="w-full rounded-full border border-sand px-5 py-3"
            />
          </div>
          <div>
            <label htmlFor="customer_email" className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink/60">
              Email
            </label>
            <input
              id="customer_email"
              type="email"
              required
              value={form.customer_email}
              onChange={(event) => setForm((current) => ({ ...current, customer_email: event.target.value }))}
              className="w-full rounded-full border border-sand px-5 py-3"
            />
          </div>
        </div>

        <div>
          <label htmlFor="line1" className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink/60">
            Address Line 1
          </label>
          <input
            id="line1"
            required
            value={form.line1}
            onChange={(event) => setForm((current) => ({ ...current, line1: event.target.value }))}
            className="w-full rounded-full border border-sand px-5 py-3"
          />
        </div>

        <div>
          <label htmlFor="line2" className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink/60">
            Address Line 2
          </label>
          <input
            id="line2"
            value={form.line2}
            onChange={(event) => setForm((current) => ({ ...current, line2: event.target.value }))}
            className="w-full rounded-full border border-sand px-5 py-3"
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="city" className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink/60">
              City
            </label>
            <input
              id="city"
              required
              value={form.city}
              onChange={(event) => setForm((current) => ({ ...current, city: event.target.value }))}
              className="w-full rounded-full border border-sand px-5 py-3"
            />
          </div>
          <div>
            <label htmlFor="region" className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink/60">
              State / Region
            </label>
            <input
              id="region"
              required
              value={form.region}
              onChange={(event) => setForm((current) => ({ ...current, region: event.target.value }))}
              className="w-full rounded-full border border-sand px-5 py-3"
            />
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="postal_code" className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink/60">
              Postal Code
            </label>
            <input
              id="postal_code"
              required
              value={form.postal_code}
              onChange={(event) => setForm((current) => ({ ...current, postal_code: event.target.value }))}
              className="w-full rounded-full border border-sand px-5 py-3"
            />
          </div>
          <div>
            <label htmlFor="country" className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink/60">
              Country
            </label>
            <input
              id="country"
              required
              value={form.country}
              onChange={(event) => setForm((current) => ({ ...current, country: event.target.value }))}
              className="w-full rounded-full border border-sand px-5 py-3"
            />
          </div>
        </div>

        {error && <p className="text-sm text-red-700">{error}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-full bg-ink px-7 py-3 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-accentDark disabled:opacity-60"
        >
          {isSubmitting ? "Placing Order..." : "Place Order"}
        </button>
      </form>

      <aside className="h-fit rounded-[2rem] border border-sand/70 bg-white p-8 shadow-soft">
        <h2 className="font-display text-3xl">Summary</h2>
        <div className="mt-5 space-y-3">
          {items.map((item) => (
            <div key={item.product.id} className="flex items-center justify-between text-sm">
              <span>
                {item.product.name} x {item.quantity}
              </span>
              <span>{formatCurrency(Number(item.product.price) * item.quantity)}</span>
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-sand/70 pt-4">
          <span className="text-xs uppercase tracking-[0.2em] text-ink/60">Subtotal</span>
          <strong>{formatCurrency(subtotal)}</strong>
        </div>
      </aside>
    </div>
  );
}
