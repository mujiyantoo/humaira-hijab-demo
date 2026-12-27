import Link from "next/link";
import Image from "next/image";
import CartBadge from "./CartBadge";

const MENU = [
  ["Katalog", "/belanja"],
  ["Hijab", "/belanja?kategori=hijab-instan"],
  ["Abaya", "/belanja?kategori=abaya"],
  ["Sarimbit", "/belanja?kategori=sarimbit"],
  ["Mukena", "/belanja?kategori=mukena"],
  ["Lainnya", "/belanja"],
];

function IkonCari() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function IkonAkun() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8.5" r="3.6" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4.8 20c.9-3.6 3.7-5.6 7.2-5.6s6.3 2 7.2 5.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-krem-susu/95 backdrop-blur">
      {/* bar pengumuman maroon */}
      <Link
        href="/belanja?kategori=sarimbit"
        className="block bg-burgundy py-2.5 text-center"
      >
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white sm:text-xs">
          Sarimbit keluarga — satu seri untuk seluruh keluarga
        </p>
      </Link>

      {/* bar utama */}
      <div className="border-b border-rona-blush/30">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:h-[72px]">
          {/* ikon kiri (mobile) */}
          <button
            aria-label="Cari"
            className="flex h-9 w-9 items-center justify-center text-kakao transition hover:text-humaira-rose md:hidden"
          >
            <IkonCari />
          </button>

          {/* menu kiri (desktop) */}
          <nav className="hidden flex-1 items-center gap-6 text-[13px] font-medium uppercase tracking-[0.06em] text-kakao md:flex">
            {MENU.slice(0, 3).map(([label, href]) => (
              <Link key={label} href={href} className="transition hover:text-humaira-rose">
                {label}
              </Link>
            ))}
          </nav>

          {/* logo tengah */}
          <Link
            href="/"
            aria-label="Humaira Hijab — beranda"
            className="mx-auto flex shrink-0 items-center md:mx-0"
          >
            <Image
              src="/logo/humaira-logo-transparent.png"
              alt="Humaira Hijab"
              width={1048}
              height={342}
              priority
              className="h-8 w-auto sm:h-9"
            />
          </Link>

          {/* kanan */}
          <div className="flex flex-1 items-center justify-end gap-3 sm:gap-5">
            <nav className="hidden items-center gap-6 text-[13px] font-medium uppercase tracking-[0.06em] text-kakao md:flex">
              {MENU.slice(3).map(([label, href]) => (
                <Link key={label} href={href} className="transition hover:text-humaira-rose">
                  {label}
                </Link>
              ))}
            </nav>

            <button
              aria-label="Cari"
              className="hidden h-9 w-9 items-center justify-center text-kakao transition hover:text-humaira-rose md:flex"
            >
              <IkonCari />
            </button>
            <Link
              href="/admin"
              aria-label="Akun"
              className="hidden h-9 w-9 items-center justify-center text-kakao transition hover:text-humaira-rose md:flex"
            >
              <IkonAkun />
            </Link>

            <CartBadge />
          </div>
        </div>
      </div>

      {/* menu geser (mobile) */}
      <div className="border-b border-rona-blush/20 bg-krem-susu md:hidden">
        <div className="overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex w-max items-center gap-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.06em] text-kakao">
            {MENU.map(([label, href]) => (
              <Link key={label} href={href} className="shrink-0 whitespace-nowrap">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
