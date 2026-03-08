"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useCart } from "@/lib/cart-context";

const links = [
  { href: "/", label: "Home" },
  { href: "/catalog", label: "Catalog" },
  { href: "/admin/products", label: "Admin" }
];

export const Navbar = () => {
  const pathname = usePathname();
  const { itemCount, openDrawer } = useCart();

  return (
    <header className="border-b border-sand/70 bg-canvas/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" className="font-display text-3xl tracking-[0.24em] text-ink">
          MARNASTINI
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === link.href
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm uppercase tracking-[0.2em] transition ${
                  isActive ? "text-accentDark" : "text-ink/70 hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={openDrawer}
          className="rounded-full border border-accent px-4 py-2 text-xs uppercase tracking-[0.2em] text-accent transition hover:bg-accent hover:text-white"
        >
          Cart ({itemCount})
        </button>
      </div>
    </header>
  );
};
