import Header from "../../components/Header";
import Footer from "../../components/Footer";

export const metadata = {
  title: "Panduan — Humaira Hijab",
  description: "Panduan ukuran, perawatan bahan, cara memakai hijab, dan kebijakan retur.",
};

const TABEL = [
  { ukuran: "S", lingkarDada: "86–90", panjangBaju: "95", panjangLengan: "55" },
  { ukuran: "M", lingkarDada: "90–96", panjangBaju: "98", panjangLengan: "56" },
  { ukuran: "L", lingkarDada: "96–102", panjangBaju: "101", panjangLengan: "57" },
  { ukuran: "XL", lingkarDada: "102–108", panjangBaju: "104", panjangLengan: "58" },
  { ukuran: "XXL", lingkarDada: "108–114", panjangBaju: "106", panjangLengan: "59" },
];

export default function PanduanPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-10">
        <h1 className="font-display text-3xl text-burgundy">Panduan</h1>

        <section className="mt-8">
          <h2 className="font-display text-xl text-burgundy">Panduan Ukuran</h2>
          <p className="mt-1 text-sm text-mauve">Semua ukuran dalam sentimeter (cm).</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-petal text-left">
                  <th className="border border-rona-blush/40 px-3 py-2">Ukuran</th>
                  <th className="border border-rona-blush/40 px-3 py-2">Lingkar Dada</th>
                  <th className="border border-rona-blush/40 px-3 py-2">Panjang Baju</th>
                  <th className="border border-rona-blush/40 px-3 py-2">Panjang Lengan</th>
                </tr>
              </thead>
              <tbody>
                {TABEL.map((r) => (
                  <tr key={r.ukuran}>
                    <td className="border border-rona-blush/40 px-3 py-2 font-semibold">{r.ukuran}</td>
                    <td className="border border-rona-blush/40 px-3 py-2">{r.lingkarDada}</td>
                    <td className="border border-rona-blush/40 px-3 py-2">{r.panjangBaju}</td>
                    <td className="border border-rona-blush/40 px-3 py-2">{r.panjangLengan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-xl text-burgundy">Cara Mengukur</h2>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-kakao/80">
            <li>Lingkar dada: ukur melingkar pada bagian dada terbesar.</li>
            <li>Panjang baju: ukur dari bahu sampai panjang yang diinginkan.</li>
            <li>Panjang lengan: ukur dari bahu sampai pergelangan tangan.</li>
          </ol>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-xl text-burgundy">Perawatan Bahan</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-kakao/80">
            <li>Cuci dengan air dingin, hindari pemutih.</li>
            <li>Jangan diperas keras; jemur di tempat teduh.</li>
            <li>Setrika suhu sedang, gunakan alas kain.</li>
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-xl text-burgundy">Kebijakan Retur</h2>
          <p className="mt-2 text-sm text-kakao/80">
            Tukar ukuran dapat diajukan maksimal 7 hari setelah paket diterima,
            dengan syarat label belum dilepas dan produk belum dicuci.
            Ongkir tukar ditanggung pembeli, kecuali kesalahan pengiriman dari kami.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
