import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { OCCASIONS, productsByOccasion } from "../../lib/data";

export const metadata = {
  title: "Koleksi berdasarkan acara — Humaira Hijab",
  description: "Harian, kerja, kondangan, Lebaran, umrah, dan hadiah.",
};

export default function AcaraIndex() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="font-display text-3xl text-burgundy">Koleksi berdasarkan acara</h1>
        <p className="mt-1 text-sm text-mauve">Pilih momennya, kami siapkan paduannya.</p>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {OCCASIONS.map((o) => (
            <Link
              key={o.slug}
              href={`/acara/${o.slug}`}
              className="rounded-humaira border border-rona-blush/30 bg-white p-8 text-center transition hover:-translate-y-1 hover:border-humaira-rose"
            >
              <p className="font-display text-xl text-burgundy">{o.name}</p>
              <p className="mt-1 text-xs text-mauve">{productsByOccasion(o.slug).length} produk</p>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
