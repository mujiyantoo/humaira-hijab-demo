import Link from "next/link";
import { formatRupiah } from "../lib/data";
import { normalizeColor, familyHex } from "../lib/colors";
import ZoomImage from "./ZoomImage";

// Kartu produk yang dikunci ke satu keluarga warna:
// - gambar memakai foto varian warna tersebut (bukan gambar default)
// - hanya menampilkan nama warna yang cocok
export default function ColorProductCard({ product, family }) {
  const matched = (product.colors || []).filter((c) => normalizeColor(c) === family);
  const ci = product.colorImages || {};
  // pilih nama warna yang benar-benar punya gambar varian, supaya kartu tidak
  // jatuh ke gambar default (yang warnanya bisa berbeda)
  const raw =
    matched.find((c) => ci[c]) ||
    matched[0] ||
    "";
  const img = ci[raw] || product.image;
  const href = `/produk/${product.id}${raw ? `?warna=${encodeURIComponent(raw)}` : ""}`;

  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-humaira border border-rona-blush/30 bg-white transition hover:-translate-y-1 hover:border-humaira-rose/50 hover:shadow-lg hover:shadow-rona-blush/20"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-petal">
        {img ? (
          <ZoomImage
            src={img}
            alt={`${product.name} — ${raw}`}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        ) : (
          <>
            <div className="ornament absolute inset-0 opacity-60" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-3xl text-rona-blush/60">Humaira</span>
            </div>
          </>
        )}
        <span
          className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-burgundy shadow-sm"
        >
          <span
            className="h-2.5 w-2.5 rounded-full border border-black/10"
            style={{ backgroundColor: familyHex(family) }}
          />
          {raw}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-base leading-snug text-kakao group-hover:text-burgundy">
          {product.name}
        </h3>
        <p className="mt-1 text-xs text-mauve">{product.material}</p>

        {matched.length > 1 && (
          <p className="mt-1.5 text-[11px] text-mauve">
            {matched.length} varian {family.toLowerCase()} di produk ini
          </p>
        )}

        <div className="mt-auto pt-3">
          <p className="font-semibold text-humaira-rose">{formatRupiah(product.price)}</p>
          <p className="text-[11px] text-mauve">★ {product.rating} · {product.sold} terjual</p>
        </div>
      </div>
    </Link>
  );
}
