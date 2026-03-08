import { notFound } from "next/navigation";

import { ProductForm } from "@/components/ProductForm";
import { getAdminProduct } from "@/lib/api";

type EditProductPageProps = {
  params: {
    id: string;
  };
};

export default async function EditProductPage({ params }: EditProductPageProps) {
  const productId = Number(params.id);
  if (Number.isNaN(productId)) {
    notFound();
  }

  const product = await getAdminProduct(productId).catch(() => null);
  if (!product) {
    notFound();
  }

  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-ink/60">Admin / Products</p>
        <h1 className="mt-3 font-display text-5xl">Edit Product</h1>
      </div>
      <ProductForm mode="edit" product={product} />
    </section>
  );
}
