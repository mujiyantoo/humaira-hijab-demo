import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ProductCard from "../../components/ProductCard";
import { PRODUCTS, CATEGORIES } from "../../lib/data";

export const metadata = {
  title: "Belanja — Humaira Hijab",
  description: "Katalog lengkap hijab, abaya, syar'i set, sarimbit, mukena, dan aksesori.",
};

const URUT = [
  ["terbaru", "Terbaru"],
  ["terlaris", "Terlaris"],
  ["termurah", "Harga terendah"],
  ["termahal", "Harga tertinggi"],
  ["rating", "Rating"],
];

export default async function BelanjaPage({ searchParams }) {
  const sp = (await searchParams) || {};
  const kategori = sp.kategori;
  const urut = sp.urut || "terbaru";

  let items = [...PRODUCTS];
  if (kategori) items = items.filter((p) => p.category === kategori);

  if (urut === "termurah") items.sort((a, b) => a.price - b.price);
  else if (urut === "termahal") items.sort((a, b) => b.price - a.price);
  else if (urut === "terlaris") items.sort((a, b) => b.sold - a.sold);
  else if (urut === "rating") items.sort((a, b) => b.rating - a.rating);

  // hitung jumlah produk per kategori
  const hitung = new Map();
  for (const p of PRODUCTS) {
    hitung.set(p.category, (hitung.get(p.category) || 0) + 1);
  }

  const qs = (k) => {
    const params = new URLSearchParams();
    if (k) params.set("kategori", k);
    if (urut && urut !== "terbaru") params.set("urut", urut);
    const s = params.toString();
    return s ? `/belanja?${s}` : "/belanja";
  };

  const qsUrut = (k) => {
    const params = new URLSearchParams();
    if (kategori) params.set("kategori", kategori);
    params.set("urut", k);
    return `/belanja?${params.toString()}`;
  };

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h1 className="font-display text-2xl text-burgundy sm:text-3xl">Belanja</h1>
            <p className="mt-0.5 text-xs text-mauve sm:text-sm">
              {items.length} produk ditemukan
              {kategori && (
                <>
                  {" · "}
                  <span className="text-kakao">
                    {CATEGORIES.find((c) => c.slug === kategori)?.name || kategori}
                  </span>
                </>
              )}
            </p>
          </div>
        </div>

        {/* Daftar kategori — chip rapi, bisa digeser di mobile */}
        <div className="mt-4 -mx-4 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex w-max items-center gap-2 pb-1">
            <Link
              href={qs(null)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                !kategori
                  ? "border-humaira-rose bg-humaira-rose text-white"
                  : "border-rona-blush/50 bg-white text-kakao hover:border-humaira-rose"
              }`}
            >
              Semua
              <span className={`ml-1.5 text-[10px] ${!kategori ? "text-white/80" : "text-mauve"}`}>
                {PRODUCTS.length}
              </span>
            </Link>

            {CATEGORIES.map((c) => {
              const n = hitung.get(c.slug) || 0;
              if (n === 0) return null;
              const aktif = kategori === c.slug;
              return (
                <Link
                  key={c.slug}
                  href={qs(c.slug)}
                  className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                    aktif
                      ? "border-humaira-rose bg-humaira-rose text-white"
                      : "border-rona-blush/50 bg-white text-kakao hover:border-humaira-rose"
                  }`}
                >
                  {c.name}
                  <span className={`ml-1.5 text-[10px] ${aktif ? "text-white/80" : "text-mauve"}`}>
                    {n}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Urutkan */}
        <div className="mt-3 -mx-4 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex w-max items-center gap-3 pb-1 text-xs">
            <span className="shrink-0 text-mauve">Urutkan</span>
            {URUT.map(([k, label]) => (
              <Link
                key={k}
                href={qsUrut(k)}
                className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 transition ${
                  urut === k
                    ? "bg-petal font-semibold text-burgundy"
                    : "text-mauve hover:bg-petal/60 hover:text-burgundy"
                }`}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {items.length === 0 && (
          <p className="mt-10 text-center text-mauve">Belum ada produk untuk kategori ini.</p>
        )}
      </main>
      <Footer />
    </>
  );
}
