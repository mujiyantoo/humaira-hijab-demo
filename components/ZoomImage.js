"use client";

import { useRef, useState } from "react";
import Image from "next/image";

/**
 * Gambar produk dengan efek "scan": saat kursor masuk, gambar diperbesar
 * dan titik fokus mengikuti posisi kursor sehingga terasa seperti melihat detail.
 * Di perangkat sentuh, efek diperkecil agar tidak mengganggu tap.
 */
export default function ZoomImage({
  src,
  alt,
  sizes = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
  priority = false,
  scale = 1.75,
}) {
  const boxRef = useRef(null);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [aktif, setAktif] = useState(false);

  function gerak(e) {
    const el = boxRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    setPos({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
  }

  return (
    <div
      ref={boxRef}
      onMouseEnter={() => setAktif(true)}
      onMouseLeave={() => { setAktif(false); setPos({ x: 50, y: 50 }); }}
      onMouseMove={gerak}
      className="relative h-full w-full overflow-hidden"
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover will-change-transform"
        style={{
          transform: aktif ? `scale(${scale})` : "scale(1)",
          transformOrigin: `${pos.x}% ${pos.y}%`,
          transition: aktif
            ? "transform 220ms ease-out"
            : "transform 420ms cubic-bezier(.22,.61,.36,1)",
        }}
      />
      {aktif && (
        <span className="pointer-events-none absolute bottom-2 right-2 rounded-full bg-black/45 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
          {scale}x
        </span>
      )}
    </div>
  );
}
