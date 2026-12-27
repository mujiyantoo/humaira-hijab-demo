import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductTile from "../components/ProductTile";
import HeroCarousel from "../components/HeroCarousel";
import { SLIDES } from "../lib/slides";
import { PRODUCTS } from "../lib/data";

export default function Home() {
  const sarimbit = PRODUCTS.filter((p) => p.category === "sarimbit").slice(0, 8);
  const hijab = PRODUCTS.filter((p) => p.category === "hijab-instan").slice(0, 8);
  const abaya = PRODUCTS.filter((p) => p.category === "abaya").slice(0, 8);

  const blok = [
    ["SARIMBIT KELUARGA", "Satu seri untuk seluruh keluarga", sarimbit, "/belanja?kategori=sarimbit"],
    ["HIJAB INSTAN", "Praktis dipakai, rapi sepanjang hari", hijab, "/belanja?kategori=hijab-instan"],
    ["ABAYA", "Potongan longgar, nyaman sepanjang hari", abaya, "/belanja?kategori=abaya"],
  ];

  return (
    <>
      <Header />
      <main>
        <HeroCarousel slides={SLIDES} />

        {blok.map(([judul, sub, items, href], i) => (
          <section key={judul} className="mt-8">
            <div className="px-4 text-center">
              <h2 className="font-display text-xl uppercase tracking-[0.02em] text-kakao sm:text-2xl">
                {judul}
              </h2>
              <p className="mt-1 text-[13px] text-mauve">{sub}</p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 px-2 sm:grid-cols-4 sm:gap-3 sm:px-4">
              {items.map((p, k) => (
                <ProductTile key={p.id} product={p} priority={i === 0 && k < 2} />
              ))}
            </div>

            <div className="mt-4 text-center">
              <Link
                href={href}
                className="inline-block border border-burgundy px-7 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-burgundy transition hover:bg-burgundy hover:text-white"
              >
                Lihat semua
              </Link>
            </div>
          </section>
        ))}

      </main>
      <Footer />
    </>
  );
}
