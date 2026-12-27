import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { PRODUCTS } from "../../lib/data";
import { COLOR_FAMILIES, normalizeColor, urutNada } from "../../lib/colors";

export const metadata = {
  title: "Belanja berdasarkan warna — Humaira Hijab",
  description: "Pilih nuansa warna favoritmu dan temukan semua produk senada.",
};

const KELOMPOK = [
  { nama: "Netral", dari: 0, sampai: 49 },
  { nama: "Dingin", dari: 50, sampai: 89 },
  { nama: "Hijau", dari: 90, sampai: 119 },
  { nama: "Kuning & hangat", dari: 120, sampai: 159 },
  { nama: "Merah & pink", dari: 160, sampai: 189 },
  { nama: "Ungu", dari: 190, sampai: 199 },
  { nama: "Cokelat", dari: 200, sampai: 999 },
];

export default function WarnaIndex() {
  const counts = new Map();
  for (const p of PRODUCTS) {
    const fams = new Set((p.colors || []).map(normalizeColor));
    for (const f of fams) counts.set(f, (counts.get(f) || 0) + 1);
  }

  const families = COLOR_FAMILIES.map((f) => ({
    ...f,
    total: counts.get(f.name) || 0,
  }))
    .filter((f) => f.total > 0)
    .sort(urutNada);

  const totalProduk = PRODUCTS.length;

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="font-display text-3xl text-burgundy">Belanja berdasarkan warna</h1>
        <p className="mt-1 text-sm text-mauve">
          {families.length} keluarga warna · {totalProduk} produk. Diurutkan dari netral sampai cokelat.
        </p>

        {KELOMPOK.map((k) => {
          const isi = families.filter((f) => f.nada >= k.dari && f.nada <= k.sampai);
          if (isi.length === 0) return null;
          return (
            <section key={k.nama} className="mt-8">
              <div className="flex items-center gap-3">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-kakao">
                  {k.nama}
                </h2>
                <span className="h-px flex-1 bg-rona-blush/30" />
                <span className="text-[11px] text-mauve">{isi.length} warna</span>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-6">
                {isi.map((c) => (
                  <Link
                    key={c.name}
                    href={`/warna/${encodeURIComponent(c.name)}`}
                    className="group rounded-humaira border border-rona-blush/30 bg-white p-3 text-center transition hover:-translate-y-1 hover:border-humaira-rose"
                  >
                    <span
                      className="mx-auto block h-12 w-12 rounded-full border-2 border-white shadow-md transition group-hover:scale-110"
                      style={{ backgroundColor: c.hex }}
                    />
                    <p className="mt-2 font-display text-[13px] text-kakao">{c.name}</p>
                    <p className="text-[10px] text-mauve">{c.total} produk</p>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </main>
      <Footer />
    </>
  );
}
