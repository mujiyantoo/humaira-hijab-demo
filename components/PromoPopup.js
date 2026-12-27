"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const KUNCI = "humaira-promo-v1";

const SOROT = [
  { label: "Ukuran", nilai: "S sampai XXL" },
  { label: "Bahan", nilai: "Katun Voal" },
  { label: "Harga", nilai: "Rp179.000" },
];

export default function PromoPopup() {
  const [buka, setBuka] = useState(false);

  useEffect(() => {
    let sudah = false;
    try {
      sudah = sessionStorage.getItem(KUNCI) === "1";
    } catch (e) {}
    if (sudah) return;

    // langsung tampil begitu halaman dibuka, tanpa jeda
    setBuka(true);
  }, []);

  useEffect(() => {
    if (!buka) return;
    const esc = (e) => e.key === "Escape" && tutup();
    document.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [buka]);

  function tutup() {
    setBuka(false);
    try {
      sessionStorage.setItem(KUNCI, "1");
    } catch (e) {}
  }

  if (!buka) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-burgundy/55 p-1 backdrop-blur-sm sm:p-4"
      onClick={tutup}
      role="dialog"
      aria-modal="true"
      aria-label="Sarimbit 2026 Andalusía Series"
    >
      <div
        className="relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        style={{
          height: "calc(100dvh - 0.5rem)",
          width: "min(calc(100vw - 0.5rem), calc((100dvh - 0.5rem) * 0.54))",
          maxWidth: "520px",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={tutup}
          aria-label="Tutup"
          className="absolute right-2.5 top-2.5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-burgundy shadow-sm transition hover:bg-white"
        >
          <svg width="15" height="15" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>

        {/* foto utama — mengisi seluruh sisa tinggi */}
        <div className="relative min-h-0 flex-1 bg-petal">
          <Image
            src="/produk/yasmeera-official-sarimbit-2026-andalusia-series-warna-mount.jpg"
            alt="Sarimbit 2026 Andalusía Series warna Mountain Brown"
            fill
            sizes="(max-width: 640px) 100vw, 520px"
            className="object-cover object-top"
            priority
          />
        </div>

        <div className="shrink-0 px-5 pb-4 pt-3.5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-humaira-rose">
            Sarimbit keluarga
          </p>
          <h2 className="mt-1 font-display text-lg leading-tight text-burgundy sm:text-xl">
            SARIMBIT 2026 ANDALUSIA SERIES
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-mauve">
            Satu seri untuk seluruh anggota keluarga, warna Mountain Brown, bahan katun voal yang adem.
          </p>

          <ul className="mt-3 space-y-1.5">
            {SOROT.map((s) => (
              <li
                key={s.label}
                className="flex items-baseline justify-between gap-2 border-b border-rona-blush/25 pb-1.5 last:border-0 last:pb-0"
              >
                <span className="text-xs text-kakao">{s.label}</span>
                <span className="text-xs font-semibold text-burgundy">{s.nilai}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/belanja?kategori=sarimbit"
            onClick={tutup}
            className="mt-3.5 block w-full rounded-full bg-humaira-rose px-6 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-burgundy"
          >
            Lihat seri Andalusía
          </Link>
          <button
            onClick={tutup}
            className="mt-1.5 w-full text-center text-[11px] text-mauve underline-offset-2 hover:underline"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
