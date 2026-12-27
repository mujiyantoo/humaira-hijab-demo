import Header from "../../components/Header";
import Footer from "../../components/Footer";
import FamilyBuilder from "../../components/FamilyBuilder";
import { getProduct } from "../../lib/data";

export const metadata = {
  title: "Sarimbit Keluarga — Humaira Hijab",
  description: "Lengkapi satu keluarga dalam satu keranjang dengan Family Builder.",
};

export default function SarimbitPage() {
  const seri = getProduct("sarimbit-sarimbit-2025-diamond-series");

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="font-display text-3xl text-burgundy">Sarimbit Keluarga</h1>
        <p className="mt-2 max-w-2xl text-sm text-kakao/80">
          Pilih seri, tambah anggota keluarga, tentukan ukuran masing-masing,
          lalu checkout sekali. Hemat bundel otomatis di keranjang.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-humaira border border-rona-blush/30 bg-petal/50 p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-humaira-rose">
              Seri pilihan
            </p>
            <h2 className="mt-2 font-display text-2xl text-burgundy">{seri.name}</h2>
            <p className="mt-1 text-sm text-mauve">{seri.material}</p>
            <p className="mt-3 font-display text-xl text-humaira-rose">
              Rp{seri.price.toLocaleString("id-ID")} / orang
            </p>
            <ul className="mt-4 space-y-1 text-sm text-kakao/80">
              {seri.labels.map((l) => (
                <li key={l}>• {l}</li>
              ))}
            </ul>
          </div>

          <FamilyBuilder seri={seri} />
        </div>
      </main>
      <Footer />
    </>
  );
}
