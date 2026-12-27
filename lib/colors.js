// Pemetaan nama warna mentah dari Evermos ke keluarga warna kanonik.
// Nama mentah sangat beragam (404 varian): "Buy 2 Get 1 Hitam", "Hitam Kode 1096",
// "DUSTY UNGU", "Htm", dst. Semua dinormalkan ke satu keluarga + hex.
//
// `nada` mengatur urutan tampil dari netral → dingin → hijau → kuning →
// hangat → merah → pink → ungu → cokelat, supaya deretan swatch terbaca
// sebagai gradasi nuansa, bukan urutan acak.

export const COLOR_FAMILIES = [
  { name: "Hitam", hex: "#1C1C1C", nada: 10, keywords: ["hitam", "black", "htm", "charcoal", "chorcoal", "onix", "onyx"] },
  { name: "Abu", hex: "#A9A9A9", nada: 20, keywords: ["abu", "grey", "gray", "silver", "light grey", "dark grey", "darkgrey", "stone", "stonewall", "stone wall"] },
  { name: "Putih", hex: "#F7F5F2", nada: 30, keywords: ["putih", "white", "broken white", "bw", "ivory", "snow", "off white", "milky", "milkovory", "beivory"] },
  { name: "Krem", hex: "#EFE4D2", nada: 40, keywords: ["cream", "krem", "creamy", "vanilla", "bone", "nude", "natural", "sand", "beige", "beivory", "almond", "butter"] },
  { name: "Navy", hex: "#2C3E56", nada: 50, keywords: ["navy", "dongker", "dark blue", "biru tua", "biru dongker"] },
  { name: "Denim", hex: "#4A6FA5", nada: 60, keywords: ["denim"] },
  { name: "Biru", hex: "#3A6EA5", nada: 70, keywords: ["biru", "blue", "azzure", "sky", "ocean", "wardah", "baby blue", "biru muda", "powder blue", "ivory blue"] },
  { name: "Tosca", hex: "#4FB3A9", nada: 80, keywords: ["tosca", "toska", "turquoise", "teal", "mint", "papermint", "green tea", "greentea", "grentea"] },
  { name: "Hijau", hex: "#3F5D4A", nada: 90, keywords: ["hijau", "green", "forest", "emerald", "avocado", "matcha", "pistacio", "hunter", "army"] },
  { name: "Sage", hex: "#A8BFA9", nada: 100, keywords: ["sage", "seagreen", "soft sage", "hijau sage", "salem"] },
  { name: "Olive", hex: "#6B7A3A", nada: 110, keywords: ["olive", "olivine", "olivier", "basil", "covert olive", "olive night", "olive herb", "dark olive"] },
  { name: "Kuning", hex: "#E8C547", nada: 120, keywords: ["kuning", "yellow", "lemon", "canary", "sunshine", "baby yellow", "butter yellow"] },
  { name: "Mustard", hex: "#C9A227", nada: 130, keywords: ["mustard", "gold", "honey", "bronze", "brons"] },
  { name: "Peach", hex: "#F0B49B", nada: 140, keywords: ["peach", "salmon", "teracota", "teracotta", "coral", "apricot"] },
  { name: "Oranye", hex: "#E07B39", nada: 150, keywords: ["oranye", "orange", "fanta", "jeruk"] },
  { name: "Merah", hex: "#B02A2A", nada: 160, keywords: ["merah", "red", "bata", "maroon", "marun", "maron", "burgundy", "buRGUNDY".toLowerCase(), "wine", "mahogany", "mahoni"] },
  { name: "Rose", hex: "#C23B57", nada: 170, keywords: ["rose", "rosy", "tea rose", "rosewood", "mulbery", "mulberry"] },
  { name: "Pink", hex: "#E9B7BF", nada: 180, keywords: ["pink", "blush", "rose pink", "rosepink", "softpink", "soft pink", "baby pink", "pink pastel", "pink blush", "pink salem", "fucia", "fuchsia", "guava"] },
  { name: "Ungu", hex: "#7B5EA7", nada: 190, keywords: ["ungu", "purple", "violet", "taro", "lilac", "lavender", "mouve", "mauve", "dusty purple", "lembayung", "amora"] },
  { name: "Taupe", hex: "#B9A489", nada: 200, keywords: ["taupe", "brindle", "otter", "quicksand", "wallwood", "bamboo", "peaburn", "canedust", "cinamon", "peanut", "almond"] },
  { name: "Khaki", hex: "#C3B091", nada: 210, keywords: ["khaki"] },
  { name: "Coksu", hex: "#A97C50", nada: 220, keywords: ["coksu", "cappuccino", "cokpi", "chocomilk", "latte", "lattte", "moca", "mocca", "frappucino", "frapucino", "rappucino", "frpucino", "late"] },
  { name: "Milo", hex: "#8A6A4F", nada: 230, keywords: ["milo", "millo"] },
  { name: "Cokelat", hex: "#6B4A3A", nada: 240, keywords: ["coklat", "cokelat", "coktu", "choco", "chocolate", "brown", "espresso", "coffee", "kopi", "hazelnut", "walnut", "brownie", "caramel", "toffe", "sogan"] },
];

export function urutNada(a, b) {
  return (a.nada ?? 999) - (b.nada ?? 999);
}

const FAMILY_BY_NAME = new Map(COLOR_FAMILIES.map((f) => [f.name, f]));

// urutan nada untuk nama warna mentah, dipakai saat mengurutkan swatch produk
export function nadaFor(raw) {
  const fam = FAMILY_BY_NAME.get(normalizeColor(raw));
  return fam?.nada ?? 999;
}

const NOISE = [
  /buy\s*\d+\s*get\s*\d+/gi,
  /kode\s*\d+/gi,
  /\(.*?\)/g,
  /\[.*?\]/g,
];

function clean(raw) {
  let s = String(raw || "").toLowerCase();
  for (const re of NOISE) s = s.replace(re, " ");
  return s.replace(/[^a-z\s]/g, " ").replace(/\s+/g, " ").trim();
}

export function normalizeColor(raw) {
  const s = clean(raw);
  if (!s) return "Lainnya";

  // cocokkan keyword terpanjang dulu supaya "broken white" menang atas "white"
  let best = null;
  let bestLen = 0;
  for (const f of COLOR_FAMILIES) {
    for (const k of f.keywords) {
      if (s.includes(k) && k.length > bestLen) {
        best = f.name;
        bestLen = k.length;
      }
    }
  }
  if (best) return best;

  // nama motif / kode / angka -> Lainnya
  return "Lainnya";
}

export function colorHex(raw) {
  const fam = normalizeColor(raw);
  return FAMILY_BY_NAME.get(fam)?.hex || "#D9D9D9";
}

export function familyHex(name) {
  return FAMILY_BY_NAME.get(name)?.hex || "#D9D9D9";
}

export const OTHER = { name: "Lainnya", hex: "#D9D9D9" };
