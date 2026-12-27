"use client";

import { useEffect, useState } from "react";
import ProductGallery from "./ProductGallery";
import AddToCart from "./AddToCart";

export default function ProductDetail({ product, children }) {
  const [active, setActive] = useState(product.colors?.[0]);

  // kalau datang dari keranjang dengan ?warna=Navy, langsung tampilkan warna itu
  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search).get("warna");
      if (q && product.colors?.includes(q)) setActive(q);
    } catch (e) {}
  }, [product.colors]);

  return (
    <div className="mt-6 grid gap-8 lg:grid-cols-2">
      <ProductGallery product={product} active={active} onColorChange={setActive} />
      <div>
        {children}
        <AddToCart product={product} activeColor={active} />
      </div>
    </div>
  );
}
