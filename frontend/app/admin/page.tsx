import Link from "next/link";

export default function AdminHomePage() {
  return (
    <section className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-ink/60">Admin</p>
        <h1 className="mt-3 font-display text-5xl">Store Management</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Link
          href="/admin/products"
          className="rounded-[2rem] border border-sand/70 bg-white p-8 shadow-soft transition hover:-translate-y-1"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-ink/55">Catalog</p>
          <h2 className="mt-2 font-display text-3xl">Product Management</h2>
          <p className="mt-2 text-sm text-ink/70">Create, edit, and review active products.</p>
        </Link>
        <Link
          href="/admin/orders"
          className="rounded-[2rem] border border-sand/70 bg-white p-8 shadow-soft transition hover:-translate-y-1"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-ink/55">Sales</p>
          <h2 className="mt-2 font-display text-3xl">Order List</h2>
          <p className="mt-2 text-sm text-ink/70">Track customer orders and fulfillment status.</p>
        </Link>
      </div>
    </section>
  );
}
