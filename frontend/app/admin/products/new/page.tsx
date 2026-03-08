import { ProductForm } from "@/components/ProductForm";

export default function NewProductPage() {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-ink/60">Admin / Products</p>
        <h1 className="mt-3 font-display text-5xl">Create Product</h1>
      </div>
      <ProductForm mode="create" />
    </section>
  );
}
