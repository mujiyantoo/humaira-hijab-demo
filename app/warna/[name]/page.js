import Link from "next/link";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import ColorProductCard from "../../../components/ColorProductCard";
import { PRODUCTS } from "../../../lib/data";
import { COLOR_FAMILIES, normalizeColor, familyHex } from "../../../lib/colors";

export function generateStaticParams() {
  return COLOR_FAMILIES.map((c) => ({ name: encodeURIComponent(c.name) }));
}

export async function generateMetadata({ params }) {
  const { name } = await params;
  const decoded = decodeURIComponent(name);
  return {
    title: `Warna ${decoded} — Humaira Hijab`,
    description: `Semua produk Humaira Hijab dalam nuansa ${decoded}.`,
  };
}

export default async function WarnaPage({ params }) {
  const { name } = await params;
  const decoded = decodeURIComponent(name);
  const family = COLOR_FAMILIES.find((c) => c.name === decoded);

  const items = PRODUCTS.filter((p) =>
    (p.colors || []).some((c) => normalizeColor(c) === decoded && p.colorImages?.[c])
  );

  // hitung varian mentah yang masuk keluarga ini
  const raws = new Map();
  for (const p of items) {
    for (const c of p.colors || []) {
      if (normalizeColor(c) === decoded) raws.set(c, (raws.get(c) || 0) + 1);
    }
  }

  const siblings = COLOR_FAMILIES.filter((c) => c.name !== decoded).slice(0, 8);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <nav className="text-xs text-mauve">
          <Link href="/warna" className="hover:text-humaira-rose">Warna</Link>
          <span className="mx-1">/</span>
          <span className="text-kakao">{decoded}</span>
        </nav>
        <div className="mt-4 flex items-center gap-4">
          {family && (
            <span
              className="h-12 w-12 rounded-full border-2 border-white shadow-md"
              style={{ backgroundColor: familyHex(decoded) }}
            />
          )}
          <div>
            <h1 className="font-display text-3xl text-burgundy">{decoded}</h1>
            <p className="text-sm text-mauve">
              {items.length} produk · {raws.size} nama warna digabung
            </p>
          </div>
        </div>

        {raws.size > 1 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {[...raws.entries()].sort((a, b) => b[1] - a[1]).slice(0, 14).map(([r, n]) => (
              <span key={r} className="rounded-full bg-petal px-2.5 py-1 text-[11px] text-burgundy">
                {r} · {n}
              </span>
            ))}
          </div>
        )}

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {items.map((p) => (
            <ColorProductCard key={p.id} product={p} family={decoded} />
          ))}
        </div>
        {items.length === 0 && (
          <p className="mt-10 text-center text-mauve">Belum ada produk untuk warna ini.</p>
        )}

        <section className="mt-12">
          <h2 className="font-display text-xl text-burgundy">Nuansa lain</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {siblings.map((c) => (
              <Link
                key={c.name}
                href={`/warna/${encodeURIComponent(c.name)}`}
                className="flex items-center gap-2 rounded-full border border-rona-blush/50 px-3 py-1.5 text-xs text-kakao transition hover:border-humaira-rose"
              >
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: c.hex }} />
                {c.name}
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
