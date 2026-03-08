import Image from "next/image";
import Link from "next/link";

import { ProductCard } from "@/components/ProductCard";
import { getProducts } from "@/lib/api";

const collections = [
  {
    title: "Resort Signature",
    description: "Airy silhouettes in natural textures for warm-season travel wardrobes."
  },
  {
    title: "Evening Atelier",
    description: "Structured gowns and fluid satin essentials for formal occasions."
  },
  {
    title: "Modern Tailoring",
    description: "Precision cuts and sharp layers designed for confident everyday elegance."
  }
];

export default async function HomePage() {
  const featuredProducts = (await getProducts()).slice(0, 4);

  return (
    <div className="space-y-20 pb-8">
      <section className="grid gap-8 lg:grid-cols-2">
        <div className="flex flex-col justify-center space-y-8 py-8">
          <p className="text-xs uppercase tracking-[0.25em] text-ink/60">Spring 2026 Collection</p>
          <h1 className="font-display text-5xl leading-tight md:text-7xl">
            Luxury Minimal Fashion for the Contemporary Woman
          </h1>
          <p className="max-w-lg text-lg text-ink/70">
            Marnastini curates premium ready-to-wear pieces defined by clean lines, modern tailoring, and timeless
            elegance.
          </p>
          <div className="flex gap-4">
            <Link
              href="/catalog"
              className="rounded-full bg-ink px-7 py-3 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-accentDark"
            >
              Shop Catalog
            </Link>
            <Link
              href="/admin/products"
              className="rounded-full border border-accent px-7 py-3 text-xs uppercase tracking-[0.2em] text-accent transition hover:bg-accent hover:text-white"
            >
              Admin Panel
            </Link>
          </div>
        </div>

        <div className="relative min-h-[520px] overflow-hidden rounded-[2.4rem] shadow-soft">
          <Image
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80"
            alt="Marnastini hero model"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-ink/15 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <p className="text-xs uppercase tracking-[0.2em] text-white/80">Editorial Drop</p>
            <p className="mt-3 font-display text-4xl leading-none">Quiet Power, Pure Form</p>
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-4xl md:text-5xl">Featured Products</h2>
          <Link href="/catalog" className="text-xs uppercase tracking-[0.2em] text-accent hover:text-accentDark">
            View All
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 rounded-[2.4rem] border border-sand/70 bg-white p-8 shadow-soft md:grid-cols-3">
        {collections.map((collection) => (
          <article key={collection.title} className="space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-ink/55">Collection</p>
            <h3 className="font-display text-3xl">{collection.title}</h3>
            <p className="text-sm leading-relaxed text-ink/70">{collection.description}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
