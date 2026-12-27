"use client";

import Link from "next/link";
import { useCart } from "./CartContext";

export default function CartBadge() {
  const { count } = useCart();

  return (
    <Link
      href="/keranjang"
      id="cart-target"
      className="relative ml-auto rounded-full bg-humaira-rose px-4 py-2 text-sm font-semibold text-white transition hover:bg-burgundy md:ml-4"
    >
      Keranjang
      {count > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-burgundy px-1 text-[11px] font-bold text-white ring-2 ring-krem-susu">
          {count}
        </span>
      )}
    </Link>
  );
}
