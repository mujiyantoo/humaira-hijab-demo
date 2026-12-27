"use client";

import { useState } from "react";
import Image from "next/image";
import { useCart } from "./CartContext";

export default function AddToCart({ product, activeColor }) {
  const { add } = useCart();
  const [size, setSize] = useState(product.sizes?.[0] || "All Size");
  const [terbang, setTerbang] = useState(false);

  function fly(fromEl, src) {
    const target = document.getElementById("cart-target");
    if (!target || !fromEl) return;

    const a = fromEl.getBoundingClientRect();
    const b = target.getBoundingClientRect();

    const dot = document.createElement("div");
    dot.style.cssText = `position:fixed;left:${a.left + a.width / 2 - 28}px;top:${a.top + a.height / 2 - 28}px;width:56px;height:56px;border-radius:9999px;overflow:hidden;z-index:9999;pointer-events:none;box-shadow:0 8px 24px rgba(194,59,87,.35);transition:transform .85s cubic-bezier(.55,-0.15,.35,1),opacity .85s ease;background:#FCE9EC;`;
    if (src) {
      const img = document.createElement("img");
      img.src = src;
      img.style.cssText = "width:100%;height:100%;object-fit:cover;";
      dot.appendChild(img);
    }
    document.body.appendChild(dot);

    const dx = b.left + b.width / 2 - (a.left + a.width / 2);
    const dy = b.top + b.height / 2 - (a.top + a.height / 2);

    requestAnimationFrame(() => {
      dot.style.transform = `translate(${dx}px, ${dy}px) scale(.22)`;
      dot.style.opacity = "0.25";
    });

    setTimeout(() => {
      dot.remove();
      target.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.22)" },
          { transform: "scale(1)" },
        ],
        { duration: 420, easing: "ease-out" }
      );
    }, 880);
  }

  function handleAdd(e) {
    add({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.colorImages?.[activeColor] || product.image,
      color: activeColor,
      size,
      qty: 1,
      origin: product.origin || null,
    });
    setTerbang(true);
    fly(e.currentTarget, product.colorImages?.[activeColor] || product.image);
    setTimeout(() => setTerbang(false), 900);
  }

  return (
    <div>
      <div className="mt-4">
        <p className="text-sm font-semibold">Ukuran</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {(product.sizes || ["All Size"]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              aria-pressed={size === s}
              className={`rounded-lg border px-3 py-1.5 text-sm transition ${
                size === s
                  ? "border-humaira-rose bg-petal font-semibold text-burgundy"
                  : "border-rona-blush/50 text-kakao hover:border-humaira-rose"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={handleAdd}
          className={`flex-1 rounded-full px-6 py-3 text-sm font-semibold text-white transition ${
            terbang ? "bg-burgundy" : "bg-humaira-rose hover:bg-burgundy"
          }`}
        >
          {terbang ? "Masuk keranjang ✓" : "Tambah ke keranjang"}
        </button>
        <button
          type="button"
          aria-label="Simpan ke favorit"
          className="rounded-full border border-humaira-rose px-5 py-3 text-sm font-semibold text-humaira-rose transition hover:bg-petal"
        >
          ♡
        </button>
      </div>
    </div>
  );
}
