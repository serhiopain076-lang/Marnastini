import Link from "next/link";

type CheckoutSuccessPageProps = {
  searchParams: {
    orderId?: string;
  };
};

export default function CheckoutSuccessPage({ searchParams }: CheckoutSuccessPageProps) {
  return (
    <section className="mx-auto max-w-3xl rounded-[2rem] border border-sand/70 bg-white p-10 text-center shadow-soft">
      <p className="text-xs uppercase tracking-[0.25em] text-ink/60">Order Confirmed</p>
      <h1 className="mt-4 font-display text-5xl">Thank You for Shopping Marnastini</h1>
      <p className="mt-4 text-ink/70">
        Your order has been placed successfully.
        {searchParams.orderId ? ` Order #${searchParams.orderId}.` : ""}
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link
          href="/catalog"
          className="rounded-full bg-ink px-6 py-3 text-xs uppercase tracking-[0.2em] text-white hover:bg-accentDark"
        >
          Continue Shopping
        </Link>
        <Link
          href="/"
          className="rounded-full border border-accent px-6 py-3 text-xs uppercase tracking-[0.2em] text-accent hover:bg-accent hover:text-white"
        >
          Back Home
        </Link>
      </div>
    </section>
  );
}
