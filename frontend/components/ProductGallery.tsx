"use client";

import { useState } from "react";
import Image from "next/image";

type ProductGalleryProps = {
  images: string[];
  productName: string;
};

export const ProductGallery = ({ images, productName }: ProductGalleryProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const hasImages = images.length > 0;

  if (!hasImages) {
    return (
      <div className="flex aspect-[4/5] items-center justify-center rounded-[2rem] border border-sand/70 bg-mist">
        <span className="text-sm text-ink/60">No image available</span>
      </div>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_110px]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-mist">
        <Image
          src={images[activeIndex]}
          alt={productName}
          fill
          className="object-cover"
          priority
        />
      </div>
      <div className="flex gap-3 lg:flex-col">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`relative h-24 w-20 overflow-hidden rounded-xl border ${
              index === activeIndex ? "border-accent" : "border-sand/70"
            }`}
          >
            <Image src={image} alt={`${productName} preview ${index + 1}`} fill className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
};
