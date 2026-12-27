"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { nadaFor } from "../lib/colors";

const HEX = {
  "Blush Pink": "#E9B7BF",
  Rose: "#C23B57",
  Burgundy: "#7A2336",
  Vanilla: "#F3E7D3",
  Sage: "#A8BFA9",
  "Choco Coffee": "#6B4A3A",
  Navy: "#2C3E56",
  "Dusty Mauve": "#B08A92",
  Black: "#1C1C1C",
  "Forest Green": "#3F5D4A",
  Grey: "#A9A9A9",
  "Dusty Purple": "#8C7A9E",
  White: "#F7F5F2",
  Cream: "#EFE4D2",
};

export default function ProductGallery({ product, active: activeProp, onColorChange }) {
  const colorImages = product.colorImages || {};
  const firstColor = product.colors?.[0];
  const [activeLocal, setActiveLocal] = useState(firstColor);
  const [manual, setManual] = useState(null);

  const boxRef = useRef(null);
  const [zoom, setZoom] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });

  const active = activeProp ?? activeLocal;

  const images = product.images?.length ? product.images : product.image ? [product.image] : [];
  const colorImg = colorImages[active];
  const current = manual || colorImg || images[0];

  // tampilkan pilihan warna hanya kalau benar-benar ada lebih dari satu varian bergambar
  const gambarUnik = new Set([
    ...Object.values(colorImages),
    ...images,
  ].filter(Boolean));
  const adaPilihanWarna = (product.colors || []).length > 1 && gambarUnik.size > 1;

  // kalau warna berubah dari luar (mis. query ?warna=), buang override thumbnail
  useEffect(() => {
    setManual(null);
  }, [active]);

  function pilihWarna(c) {
    setActiveLocal(c);
    onColorChange?.(c);
    setManual(null);
  }

  function pilihFoto(src) {
    setManual(src);
  }

  function gerak(e) {
    const el = boxRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    setPos({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
  }

  return (
    <div>
      <div
        ref={boxRef}
        onMouseEnter={() => setZoom(true)}
        onMouseLeave={() => { setZoom(false); setPos({ x: 50, y: 50 }); }}
        onMouseMove={gerak}
        className="relative aspect-[3/4] cursor-zoom-in overflow-hidden rounded-humaira border border-rona-blush/30 bg-petal"
      >
        {current ? (
          <Image
            key={current}
            src={current}
            alt={`${product.name} — ${active}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover will-change-transform"
            style={{
              transform: zoom ? "scale(2)" : "scale(1)",
              transformOrigin: `${pos.x}% ${pos.y}%`,
              transition: zoom
                ? "transform 220ms ease-out"
                : "transform 420ms cubic-bezier(.22,.61,.36,1)",
            }}
          />
        ) : (
          <>
            <div className="ornament absolute inset-0 opacity-60" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-5xl text-rona-blush/50">Humaira</span>
            </div>
          </>
        )}
        {zoom && (
          <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
            2x · geser untuk detail
          </span>
        )}
        {product.badge && (
          <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-burgundy">
            {product.badge}
          </span>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-8">
          {images.map((src, i) => {
            const selected = current === src;
            return (
              <button
                key={`${src}-${i}`}
                type="button"
                onClick={() => pilihFoto(src)}
                aria-label={`Foto ${i + 1}`}
                aria-pressed={selected}
                className={`relative aspect-square overflow-hidden rounded-lg border-2 transition ${
                  selected ? "border-humaira-rose" : "border-transparent hover:border-rona-blush"
                }`}
              >
                <Image src={src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            );
          })}
        </div>
      )}

      {adaPilihanWarna && (
        <div className="mt-4">
          <p className="text-sm font-semibold">
            Warna: <span className="font-normal text-mauve">{active}</span>
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {[...(product.colors || [])]
              .sort((a, b) => nadaFor(a) - nadaFor(b))
              .map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => pilihWarna(c)}
                title={c}
                aria-label={c}
                aria-pressed={active === c}
                className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition ${
                  active === c
                    ? "border-humaira-rose bg-petal font-semibold text-burgundy"
                    : "border-rona-blush/50 text-kakao hover:border-humaira-rose"
                }`}
              >
                <span
                  className="h-3.5 w-3.5 rounded-full border border-white shadow-sm"
                  style={{ backgroundColor: HEX[c] || "#E5E5E5" }}
                />
                {c}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
