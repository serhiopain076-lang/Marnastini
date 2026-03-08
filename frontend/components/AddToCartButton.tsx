"use client";

import { useCart } from "@/lib/cart-context";
import { Product } from "@/lib/types";

type AddToCartButtonProps = {
  product: Product;
};

export const AddToCartButton = ({ product }: AddToCartButtonProps) => {
  const { addItem } = useCart();

  return (
    <button
      type="button"
      onClick={() => addItem(product, 1)}
      className="rounded-full bg-ink px-7 py-3 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-accentDark"
    >
      Add to Cart
    </button>
  );
};
