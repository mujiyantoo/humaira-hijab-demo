import { PRODUCTS, OCCASIONS } from "../lib/data";
import { COLOR_FAMILIES } from "../lib/colors";

export default function sitemap() {
  const base = "https://humairahijab.com";
  const now = new Date();

  const statis = ["", "/belanja", "/warna", "/acara", "/sarimbit", "/panduan", "/keranjang"].map((p) => ({
    url: `${base}${p}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: p === "" ? 1 : 0.8,
  }));

  const produk = PRODUCTS.map((p) => ({
    url: `${base}/produk/${p.id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const warna = COLOR_FAMILIES.map((c) => ({
    url: `${base}/warna/${encodeURIComponent(c.name)}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  const acara = OCCASIONS.map((o) => ({
    url: `${base}/acara/${o.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...statis, ...produk, ...warna, ...acara];
}
