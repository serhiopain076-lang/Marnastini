"use client";

import Image from "next/image";
import Link from "next/link";

import { formatCurrency } from "@/lib/format";
import { useCart } from "@/lib/cart-context";
import { Product } from "@/lib/types";

type ProductCardProps = {
  product: Product;
};

export const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem } = useCart();

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-sand/80 bg-white shadow-soft">
      <Link href={`/product/${product.id}`} className="relative block aspect-[3/4] overflow-hidden">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="space-y-4 p-6">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink/55">{product.category}</p>
          <h3 className="mt-2 font-display text-2xl leading-tight">{product.name}</h3>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-lg text-accentDark">{formatCurrency(product.price)}</p>
          <button
            type="button"
            onClick={() => addItem(product, 1)}
            className="rounded-full border border-accent px-4 py-2 text-xs uppercase tracking-[0.2em] text-accent transition hover:bg-accent hover:text-white"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
};
