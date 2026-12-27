import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <p className="font-display text-6xl text-rona-blush">404</p>
      <h1 className="mt-3 font-display text-2xl text-burgundy">Halaman tidak ditemukan</h1>
      <p className="mt-2 text-sm text-mauve">
        Mungkin tautannya berubah. Coba kembali ke beranda atau lihat katalog kami.
      </p>
      <div className="mt-6 flex gap-3">
        <Link href="/" className="rounded-full bg-humaira-rose px-6 py-2.5 text-sm font-semibold text-white">
          Beranda
        </Link>
        <Link href="/belanja" className="rounded-full border border-humaira-rose px-6 py-2.5 text-sm font-semibold text-humaira-rose">
          Belanja
        </Link>
      </div>
    </main>
  );
}
