import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import SizeFinder from "../../../components/SizeFinder";
import ProductDetail from "../../../components/ProductDetail";
import { getProduct, formatRupiah, PRODUCTS } from "../../../lib/data";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const p = getProduct(id);
  if (!p) return { title: "Produk tidak ditemukan — Humaira Hijab" };
  return {
    title: p.name,
    description: `${p.name} dari bahan ${p.material}. Tersedia warna ${p.colors.join(", ")}.`,
  };
}

export default async function ProdukPage({ params }) {
  const { id } = await params;
  const p = getProduct(id);
  if (!p) notFound();

  const terkait = PRODUCTS.filter((x) => x.id !== p.id && x.category === p.category).slice(0, 4);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <nav className="text-xs text-mauve">
          <Link href="/" className="hover:text-humaira-rose">Beranda</Link>
          <span className="mx-1">/</span>
          <Link href="/belanja" className="hover:text-humaira-rose">Belanja</Link>
          <span className="mx-1">/</span>
          <span className="text-kakao">{p.name}</span>
        </nav>

        <ProductDetail product={p}>
          <h1 className="font-display text-3xl leading-tight text-burgundy">{p.name}</h1>
          <p className="mt-1 text-sm text-mauve">★ {p.rating} · {p.sold} terjual</p>
          <p className="mt-4 font-display text-2xl text-humaira-rose">{formatRupiah(p.price)}</p>

          {p.description && (
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-kakao/80">
              {p.description}
            </p>
          )}

          <div className="mt-4">
            <p className="text-sm font-semibold">Bahan & label</p>
            <p className="mt-1 text-sm text-kakao/80">{p.material}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {p.labels.map((l) => (
                <span key={l} className="rounded-full bg-petal px-2.5 py-1 text-[11px] text-burgundy">
                  {l}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-4 rounded-lg bg-petal/60 p-3 text-xs text-mauve">
            {p.origin?.city ? `Dikirim dari ${p.origin.city}. ` : ""}
            Estimasi tiba dihitung otomatis saat checkout berdasarkan kota dan kurir.
          </p>
        </ProductDetail>

        <section className="mt-12 max-w-3xl">
          <SizeFinder />
        </section>

        {terkait.length > 0 && (
          <section className="mt-12">
            <h2 className="font-display text-2xl text-burgundy">Lengkapi look</h2>
            <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {terkait.map((t) => (
                <Link
                  key={t.id}
                  href={`/produk/${t.id}`}
                  className="rounded-humaira border border-rona-blush/30 bg-white p-4 transition hover:border-humaira-rose"
                >
                  <p className="font-display text-sm text-kakao">{t.name}</p>
                  <p className="mt-1 text-sm text-humaira-rose">{formatRupiah(t.price)}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
