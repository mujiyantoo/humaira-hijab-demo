"use client";

import Link from "next/link";
import Image from "next/image";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useCart, cartKey } from "../../components/CartContext";
import { formatRupiah } from "../../lib/data";

const KOTA = {
  Pekalongan: { kode: "PKL", ket: "Jawa Tengah" },
  Bandung: { kode: "BDG", ket: "Jawa Barat" },
  "Jakarta Barat": { kode: "JKB", ket: "DKI Jakarta" },
  "Jakarta Selatan": { kode: "JKS", ket: "DKI Jakarta" },
  "Jakarta Pusat": { kode: "JKP", ket: "DKI Jakarta" },
  "Jakarta Timur": { kode: "JKT", ket: "DKI Jakarta" },
  Tasikmalaya: { kode: "TSM", ket: "Jawa Barat" },
  "Tangerang Selatan": { kode: "TGS", ket: "Banten" },
  Tangerang: { kode: "TNG", ket: "Banten" },
  Sidoarjo: { kode: "SDA", ket: "Jawa Timur" },
  Surabaya: { kode: "SBY", ket: "Jawa Timur" },
  Sleman: { kode: "SLM", ket: "DI Yogyakarta" },
  Cianjur: { kode: "CJR", ket: "Jawa Barat" },
  Majalengka: { kode: "MJL", ket: "Jawa Barat" },
  Kediri: { kode: "KDR", ket: "Jawa Timur" },
};

function kotaInfo(city) {
  if (!city) return { kode: "—", ket: "Asal belum diketahui" };
  return KOTA[city] || { kode: city.slice(0, 3).toUpperCase(), ket: "Indonesia" };
}

export default function KeranjangPage() {
  const { items, remove, setQty, total, count, clear } = useCart();

  // kelompokkan per kota asal
  const groups = [];
  const map = new Map();
  for (const it of items) {
    const city = it.origin?.city || "Tidak diketahui";
    if (!map.has(city)) {
      const g = { city, districtId: it.origin?.districtId || 0, items: [], subtotal: 0, qty: 0 };
      map.set(city, g);
      groups.push(g);
    }
    const g = map.get(city);
    g.items.push(it);
    g.subtotal += it.price * it.qty;
    g.qty += it.qty;
  }

  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-10">
        <div className="flex items-end justify-between">
          <h1 className="font-display text-3xl text-burgundy">Keranjang</h1>
          {count > 0 && (
            <button onClick={clear} className="text-xs text-mauve underline hover:text-humaira-rose">
              Kosongkan
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="mt-6 rounded-humaira border border-rona-blush/40 bg-white p-8 text-center">
            <p className="font-display text-lg text-kakao">Keranjangmu masih kosong</p>
            <p className="mt-1 text-sm text-mauve">
              Pilih warna dan ukuran favoritmu, lalu tekan Tambah ke keranjang.
            </p>
            <Link
              href="/belanja"
              className="mt-5 inline-block rounded-full bg-humaira-rose px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-burgundy"
            >
              Mulai belanja
            </Link>
          </div>
        ) : (
          <>
            {groups.length > 1 && (
              <div className="mt-5 rounded-humaira border border-rona-blush/50 bg-petal/60 p-3 text-xs text-burgundy">
                Barangmu datang dari <b>{groups.length} kota berbeda</b>, jadi dikirim dalam{" "}
                <b>{groups.length} paket terpisah</b> dengan ongkir masing-masing.
              </div>
            )}

            <div className="mt-5 space-y-5">
              {groups.map((g) => {
                const info = kotaInfo(g.city === "Tidak diketahui" ? null : g.city);
                return (
                  <section key={g.city} className="rounded-humaira border border-rona-blush/40 bg-white">
                    <header className="flex items-center justify-between gap-2 border-b border-rona-blush/30 px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-burgundy px-2 py-0.5 text-[10px] font-bold tracking-wide text-white">
                          {info.kode}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-kakao">Dikirim dari {g.city}</p>
                          <p className="text-[11px] text-mauve">
                            {info.ket}
                            {g.districtId ? ` · districtId ${g.districtId}` : ""}
                          </p>
                        </div>
                      </div>
                      <span className="text-[11px] text-mauve">{g.qty} item</span>
                    </header>

                    <ul className="divide-y divide-rona-blush/20">
                      {g.items.map((it) => {
                        const key = cartKey(it);
                        const href = `/produk/${it.id}?warna=${encodeURIComponent(it.color)}`;
                        return (
                          <li key={key} className="flex gap-3 p-3">
                            <Link
                              href={href}
                              aria-label={`Lihat ${it.name}`}
                              className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-petal"
                            >
                              {it.image && (
                                <Image src={it.image} alt={it.name} fill sizes="64px" className="object-cover transition duration-300 hover:scale-105" />
                              )}
                            </Link>
                            <div className="min-w-0 flex-1">
                              <Link href={href} className="line-clamp-2 text-sm font-medium text-kakao hover:text-burgundy hover:underline">
                                {it.name}
                              </Link>
                              <p className="mt-0.5 text-xs text-mauve">
                                {it.color} · {it.size}
                              </p>
                              <div className="mt-1 flex items-center gap-3">
                                <p className="text-sm font-semibold text-humaira-rose">{formatRupiah(it.price)}</p>
                                <Link href={href} className="text-[11px] text-mauve underline decoration-rona-blush underline-offset-2 hover:text-humaira-rose">
                                  Lihat produk
                                </Link>
                              </div>
                            </div>
                            <div className="flex flex-col items-end justify-between">
                              <button onClick={() => remove(key)} aria-label="Hapus" className="text-xs text-mauve hover:text-humaira-rose">
                                ✕
                              </button>
                              <div className="flex items-center gap-2 rounded-full border border-rona-blush/50 px-2 py-1">
                                <button onClick={() => setQty(key, it.qty - 1)} aria-label="Kurangi" className="px-1 text-sm">−</button>
                                <span className="min-w-4 text-center text-sm">{it.qty}</span>
                                <button onClick={() => setQty(key, it.qty + 1)} aria-label="Tambah" className="px-1 text-sm">+</button>
                              </div>
                            </div>
                          </li>
                        );
                      })}
                    </ul>

                    <footer className="flex items-center justify-between border-t border-rona-blush/30 px-4 py-2.5 text-xs">
                      <span className="text-mauve">Subtotal paket ini</span>
                      <span className="font-semibold text-kakao">{formatRupiah(g.subtotal)}</span>
                    </footer>
                  </section>
                );
              })}
            </div>

            <div className="mt-6 rounded-humaira border border-rona-blush/40 bg-white p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-mauve">Total barang ({count} item)</span>
                <span className="font-display text-xl text-burgundy">{formatRupiah(total)}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-mauve">
                <span>Ongkir</span>
                <span>{groups.length} paket · dihitung saat checkout</span>
              </div>
              <Link
                href="/checkout"
                className="mt-3 block w-full rounded-full bg-humaira-rose px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-burgundy"
              >
                Lanjut ke checkout
              </Link>
              <p className="mt-2 text-center text-[11px] text-mauve">
                Ongkir dikonfirmasi via WhatsApp setelah alamat diperiksa.
              </p>
            </div>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
