import { getAdminOrders } from "@/lib/api";
import { formatCurrency } from "@/lib/format";

export default async function AdminOrdersPage() {
  const orders = await getAdminOrders().catch(() => []);

  return (
    <section className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-ink/60">Admin / Orders</p>
        <h1 className="mt-3 font-display text-5xl">Order List</h1>
      </div>

      <div className="overflow-hidden rounded-[2rem] border border-sand/70 bg-white shadow-soft">
        <table className="min-w-full divide-y divide-sand/70 text-left text-sm">
          <thead className="bg-mist">
            <tr>
              <th className="px-6 py-4 font-semibold">Order ID</th>
              <th className="px-6 py-4 font-semibold">Customer</th>
              <th className="px-6 py-4 font-semibold">Email</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold">Items</th>
              <th className="px-6 py-4 font-semibold">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-sand/50">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-ink/60">
                  No orders yet.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id}>
                  <td className="px-6 py-4">#{order.id}</td>
                  <td className="px-6 py-4">{order.customer_name}</td>
                  <td className="px-6 py-4 text-ink/70">{order.customer_email}</td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs uppercase tracking-[0.18em] text-green-700">
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">{order.items.length}</td>
                  <td className="px-6 py-4">{formatCurrency(order.total_amount)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
