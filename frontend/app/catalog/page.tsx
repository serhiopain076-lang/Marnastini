import { ProductCard } from "@/components/ProductCard";
import { getProducts } from "@/lib/api";
import { ProductFilters } from "@/lib/types";

const categories = ["Dresses", "Outerwear", "Skirts", "Knitwear"];
const sizes = ["XS", "S", "M", "L", "XL"];
const colors = ["Black", "Ivory", "Camel", "Burgundy", "Stone"];

const pickString = (value: string | string[] | undefined): string | undefined => {
  if (Array.isArray(value)) {
    return value[0];
  }
  return value;
};

type CatalogPageProps = {
  searchParams: Record<string, string | string[] | undefined>;
};

export default async function CatalogPage({ searchParams }: CatalogPageProps) {
  const filters: ProductFilters = {
    category: pickString(searchParams.category),
    size: pickString(searchParams.size),
    color: pickString(searchParams.color),
    min_price: pickString(searchParams.min_price),
    max_price: pickString(searchParams.max_price),
    search: pickString(searchParams.search)
  };

  const products = await getProducts(filters);

  return (
    <div className="grid gap-10 lg:grid-cols-[280px_1fr]">
      <aside className="h-fit rounded-[2rem] border border-sand/70 bg-white p-6 shadow-soft">
        <h1 className="font-display text-4xl">Catalog</h1>
        <p className="mt-2 text-sm text-ink/60">Filter by silhouette, color, size, and price range.</p>

        <form className="mt-6 space-y-5">
          <div>
            <label htmlFor="search" className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink/60">
              Search
            </label>
            <input
              id="search"
              name="search"
              defaultValue={filters.search}
              placeholder="Search by name"
              className="w-full rounded-full border border-sand px-4 py-2"
            />
          </div>

          <div>
            <label htmlFor="category" className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink/60">
              Category
            </label>
            <select
              id="category"
              name="category"
              defaultValue={filters.category ?? ""}
              className="w-full rounded-full border border-sand px-4 py-2"
            >
              <option value="">All</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="size" className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink/60">
              Size
            </label>
            <select
              id="size"
              name="size"
              defaultValue={filters.size ?? ""}
              className="w-full rounded-full border border-sand px-4 py-2"
            >
              <option value="">All</option>
              {sizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="color" className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink/60">
              Color
            </label>
            <select
              id="color"
              name="color"
              defaultValue={filters.color ?? ""}
              className="w-full rounded-full border border-sand px-4 py-2"
            >
              <option value="">All</option>
              {colors.map((color) => (
                <option key={color} value={color}>
                  {color}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="min_price" className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink/60">
                Min
              </label>
              <input
                id="min_price"
                name="min_price"
                type="number"
                min="0"
                defaultValue={filters.min_price}
                className="w-full rounded-full border border-sand px-4 py-2"
              />
            </div>
            <div>
              <label htmlFor="max_price" className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink/60">
                Max
              </label>
              <input
                id="max_price"
                name="max_price"
                type="number"
                min="0"
                defaultValue={filters.max_price}
                className="w-full rounded-full border border-sand px-4 py-2"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-ink px-5 py-3 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-accentDark"
          >
            Apply Filters
          </button>
        </form>
      </aside>

      <section>
        <p className="mb-5 text-sm uppercase tracking-[0.2em] text-ink/60">{products.length} products found</p>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
