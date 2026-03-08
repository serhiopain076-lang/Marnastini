"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { createAdminProduct, updateAdminProduct } from "@/lib/api";
import { Product } from "@/lib/types";

type ProductFormProps = {
  mode: "create" | "edit";
  product?: Product;
};

type FormState = {
  name: string;
  description: string;
  price: string;
  category: string;
  sizes: string;
  colors: string;
  images: string;
  stock: string;
  is_active: boolean;
};

const toCommaSeparated = (values: string[]) => values.join(", ");
const toArray = (value: string) =>
  value
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);

export const ProductForm = ({ mode, product }: ProductFormProps) => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const initialState: FormState = useMemo(
    () => ({
      name: product?.name ?? "",
      description: product?.description ?? "",
      price: product?.price ? String(product.price) : "",
      category: product?.category ?? "",
      sizes: product?.sizes ? toCommaSeparated(product.sizes) : "",
      colors: product?.colors ? toCommaSeparated(product.colors) : "",
      images: product?.images ? toCommaSeparated(product.images) : "",
      stock: product?.stock ? String(product.stock) : "0",
      is_active: product?.is_active ?? true
    }),
    [product]
  );

  const [form, setForm] = useState<FormState>(initialState);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      category: form.category.trim(),
      sizes: toArray(form.sizes),
      colors: toArray(form.colors),
      images: toArray(form.images),
      stock: Number(form.stock),
      is_active: form.is_active
    };

    try {
      if (mode === "create") {
        await createAdminProduct(payload);
      } else if (product) {
        await updateAdminProduct(product.id, payload);
      }
      router.push("/admin/products");
      router.refresh();
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Failed to save product");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-6 rounded-[2rem] border border-sand/70 bg-white p-8 shadow-soft">
      <div>
        <label htmlFor="name" className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink/60">
          Name
        </label>
        <input
          id="name"
          required
          value={form.name}
          onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
          className="w-full rounded-full border border-sand px-5 py-3"
        />
      </div>

      <div>
        <label htmlFor="description" className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink/60">
          Description
        </label>
        <textarea
          id="description"
          required
          rows={5}
          value={form.description}
          onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
          className="w-full rounded-3xl border border-sand px-5 py-4"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="price" className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink/60">
            Price
          </label>
          <input
            id="price"
            type="number"
            min="0"
            step="0.01"
            required
            value={form.price}
            onChange={(event) => setForm((current) => ({ ...current, price: event.target.value }))}
            className="w-full rounded-full border border-sand px-5 py-3"
          />
        </div>
        <div>
          <label htmlFor="stock" className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink/60">
            Stock
          </label>
          <input
            id="stock"
            type="number"
            min="0"
            required
            value={form.stock}
            onChange={(event) => setForm((current) => ({ ...current, stock: event.target.value }))}
            className="w-full rounded-full border border-sand px-5 py-3"
          />
        </div>
      </div>

      <div>
        <label htmlFor="category" className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink/60">
          Category
        </label>
        <input
          id="category"
          required
          value={form.category}
          onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
          className="w-full rounded-full border border-sand px-5 py-3"
        />
      </div>

      <div className="grid gap-6">
        <div>
          <label htmlFor="sizes" className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink/60">
            Sizes (comma separated)
          </label>
          <input
            id="sizes"
            value={form.sizes}
            onChange={(event) => setForm((current) => ({ ...current, sizes: event.target.value }))}
            className="w-full rounded-full border border-sand px-5 py-3"
          />
        </div>
        <div>
          <label htmlFor="colors" className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink/60">
            Colors (comma separated)
          </label>
          <input
            id="colors"
            value={form.colors}
            onChange={(event) => setForm((current) => ({ ...current, colors: event.target.value }))}
            className="w-full rounded-full border border-sand px-5 py-3"
          />
        </div>
        <div>
          <label htmlFor="images" className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink/60">
            Image URLs (comma separated)
          </label>
          <textarea
            id="images"
            rows={3}
            value={form.images}
            onChange={(event) => setForm((current) => ({ ...current, images: event.target.value }))}
            className="w-full rounded-3xl border border-sand px-5 py-4"
          />
        </div>
      </div>

      <label className="inline-flex items-center gap-3 text-sm">
        <input
          type="checkbox"
          checked={form.is_active}
          onChange={(event) => setForm((current) => ({ ...current, is_active: event.target.checked }))}
          className="h-4 w-4 rounded border-sand text-accent focus:ring-accent"
        />
        Active product
      </label>

      {error && <p className="text-sm text-red-700">{error}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-full bg-ink px-6 py-3 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-accentDark disabled:opacity-60"
      >
        {isSubmitting ? "Saving..." : mode === "create" ? "Create Product" : "Save Changes"}
      </button>
    </form>
  );
};
