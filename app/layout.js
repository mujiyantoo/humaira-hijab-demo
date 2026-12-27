import "./globals.css";
import { CartProvider } from "../components/CartContext";
import PromoPopup from "../components/PromoPopup";

export const metadata = {
  metadataBase: new URL("https://humairahijab.com"),
  title: {
    default: "Humaira Hijab — Toko Busana Muslim",
    template: "%s — Humaira Hijab",
  },
  description:
    "Temukan warna yang membuatmu merona, lengkapi satu keluarga dalam satu keranjang, dan yakin dengan ukurannya. Hijab, abaya, syar'i set, sarimbit, mukena, dan aksesori.",
  keywords: ["hijab", "abaya", "sarimbit", "mukena", "busana muslim", "Humaira Hijab"],
  alternates: {
    canonical: "https://humairahijab.com",
  },
  openGraph: {
    title: "Humaira Hijab — Toko Busana Muslim",
    description:
      "Belanja berdasarkan warna dan nuansa, sarimbit keluarga dalam satu keranjang, dan ukuran yang pasti.",
    url: "https://humairahijab.com",
    siteName: "Humaira Hijab",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Humaira Hijab — Toko Busana Muslim",
    description:
      "Belanja berdasarkan warna dan nuansa, sarimbit keluarga dalam satu keranjang, dan ukuran yang pasti.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <CartProvider>{children}</CartProvider>
        <PromoPopup />
      </body>
    </html>
  );
}
