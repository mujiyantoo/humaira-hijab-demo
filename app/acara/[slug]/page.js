import Link from "next/link";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import ProductCard from "../../../components/ProductCard";
import { OCCASIONS, productsByOccasion } from "../../../lib/data";

export function generateStaticParams() {
  return OCCASIONS.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const o = OCCASIONS.find((x) => x.slug === slug);
  return {
    title: `Koleksi ${o?.name || slug} — Humaira Hijab`,
    description: `Paduan busana muslim untuk acara ${o?.name || slug}.`,
  };
}

export default async function AcaraPage({ params }) {
  const { slug } = await params;
  const o = OCCASIONS.find((x) => x.slug === slug);
  const items = productsByOccasion(slug);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <nav className="text-xs text-mauve">
          <Link href="/acara" className="hover:text-humaira-rose">Acara</Link>
          <span className="mx-1">/</span>
          <span className="text-kakao">{o?.name || slug}</span>
        </nav>
        <h1 className="mt-4 font-display text-3xl text-burgundy">Koleksi {o?.name || slug}</h1>
        <p className="text-sm text-mauve">{items.length} produk</p>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        {items.length === 0 && (
          <p className="mt-10 text-center text-mauve">Belum ada produk untuk koleksi ini.</p>
        )}
      </main>
      <Footer />
    </>
  );
}
