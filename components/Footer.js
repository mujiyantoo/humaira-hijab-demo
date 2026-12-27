import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="mt-16 bg-burgundy text-petal">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image
            src="/logo/humaira-logo-white.png"
            alt="Humaira Hijab"
            width={1048}
            height={342}
            className="h-8 w-auto"
          />
          <p className="mt-3 text-sm text-petal/80">
            Temukan warna yang membuatmu merona, lengkapi satu keluarga dalam satu keranjang,
            dan yakin dengan ukurannya.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold">Belanja</p>
          <ul className="mt-2 space-y-1 text-sm text-petal/80">
            <li><Link href="/belanja" className="hover:text-white">Semua Produk</Link></li>
            <li><Link href="/warna" className="hover:text-white">Berdasarkan Warna</Link></li>
            <li><Link href="/acara" className="hover:text-white">Berdasarkan Acara</Link></li>
            <li><Link href="/sarimbit" className="hover:text-white">Sarimbit Keluarga</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Panduan</p>
          <ul className="mt-2 space-y-1 text-sm text-petal/80">
            <li><Link href="/panduan" className="hover:text-white">Panduan Ukuran</Link></li>
            <li><Link href="/panduan" className="hover:text-white">Perawatan Bahan</Link></li>
            <li><Link href="/panduan" className="hover:text-white">Kebijakan Retur</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Bantuan</p>
          <ul className="mt-2 space-y-1 text-sm text-petal/80">
            <li>WhatsApp: 08xx-xxxx-xxxx</li>
            <li>Senin–Sabtu, 08.00–17.00 WIB</li>
            <li>www.humairahijab.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-petal/20 py-4 text-center text-xs text-petal/70">
        © 2026 Humaira Hijab. Semua hak dilindungi.
      </div>
    </footer>
  );
}
