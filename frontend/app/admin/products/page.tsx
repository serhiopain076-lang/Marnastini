import Link from "next/link";

import { getAdminProducts, getProducts } from "@/lib/api";
import { formatCurrency } from "@/lib/format";

export default async function AdminProductsPage() {
  const products = await getAdminProducts().catch(async () => getProducts());

  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-ink/60">Admin / Products</p>
          <h1 className="mt-3 font-display text-5xl">Product Management</h1>
        </div>
        <Link
          href="/admin/products/new"
          className="w-fit rounded-full bg-ink px-6 py-3 text-xs uppercase tracking-[0.2em] text-white hover:bg-accentDark"
        >
          New Product
        </Link>
      </div>

      <div className="overflow-hidden rounded-[2rem] border border-sand/70 bg-white shadow-soft">
        <table className="min-w-full divide-y divide-sand/70 text-left text-sm">
          <thead className="bg-mist">
            <tr>
              <th className="px-6 py-4 font-semibold">Name</th>
              <th className="px-6 py-4 font-semibold">Category</th>
              <th className="px-6 py-4 font-semibold">Price</th>
              <th className="px-6 py-4 font-semibold">Stock</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-sand/50">
            {products.map((product) => (
              <tr key={product.id}>
                <td className="px-6 py-4">{product.name}</td>
                <td className="px-6 py-4 text-ink/70">{product.category}</td>
                <td className="px-6 py-4">{formatCurrency(product.price)}</td>
                <td className="px-6 py-4">{product.stock}</td>
                <td className="px-6 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs uppercase tracking-[0.18em] ${
                      product.is_active ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {product.is_active ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <Link href={`/admin/products/${product.id}/edit`} className="text-accent hover:text-accentDark">
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
