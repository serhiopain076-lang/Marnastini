import { notFound } from "next/navigation";

import { AddToCartButton } from "@/components/AddToCartButton";
import { ProductGallery } from "@/components/ProductGallery";
import { formatCurrency } from "@/lib/format";
import { getProduct } from "@/lib/api";

type ProductPageProps = {
  params: {
    id: string;
  };
};

export default async function ProductPage({ params }: ProductPageProps) {
  const productId = Number(params.id);
  const product = Number.isNaN(productId) ? null : await getProduct(productId);

  if (!product) {
    notFound();
  }

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <ProductGallery images={product.images} productName={product.name} />

      <section className="space-y-7">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-ink/60">{product.category}</p>
          <h1 className="mt-3 font-display text-5xl leading-tight">{product.name}</h1>
          <p className="mt-4 text-2xl text-accentDark">{formatCurrency(product.price)}</p>
        </div>

        <p className="max-w-xl text-base leading-relaxed text-ink/70">{product.description}</p>

        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-ink/60">Sizes</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <span key={size} className="rounded-full border border-sand px-4 py-1 text-sm">
                  {size}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-ink/60">Colors</p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <span key={color} className="rounded-full border border-sand px-4 py-1 text-sm">
                  {color}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <AddToCartButton product={product} />
          <p className="text-sm text-ink/60">{product.stock} in stock</p>
        </div>
      </section>
    </div>
  );
}
