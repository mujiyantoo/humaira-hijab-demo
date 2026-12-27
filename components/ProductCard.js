import Link from "next/link";
import { formatRupiah } from "../lib/data";
import ZoomImage from "./ZoomImage";

export default function ProductCard({ product }) {
  return (
    <Link
      href={`/produk/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-humaira border border-rona-blush/30 bg-white transition hover:-translate-y-1 hover:border-humaira-rose/50 hover:shadow-lg hover:shadow-rona-blush/20"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-petal">
        {product.image ? (
          <ZoomImage
            src={product.image}
            alt={product.name}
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
        {product.badge && (
          <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-burgundy">
            {product.badge}
          </span>
        )}
        {product.sold > 300 && (
          <span className="absolute left-3 top-3 rounded-full bg-humaira-rose px-2.5 py-1 text-[11px] font-semibold text-white">
            Dibeli {product.sold}+ kali
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-base leading-snug text-kakao group-hover:text-burgundy">
          {product.name}
        </h3>
        <p className="mt-1 text-xs text-mauve">{product.material}</p>
        <div className="mt-2 flex items-center gap-1.5">
          {product.colors.length > 1 &&
            product.colors.slice(0, 4).map((c) => (
              <span
                key={c}
                title={c}
                className="h-3.5 w-3.5 rounded-full border border-white shadow-sm"
                style={{ backgroundColor: colorHex(c) }}
              />
            ))}
          {product.colors.length > 4 && (
            <span className="text-[11px] text-mauve">+{product.colors.length - 4}</span>
          )}
        </div>
        <div className="mt-auto pt-3">
          <p className="font-semibold text-humaira-rose">{formatRupiah(product.price)}</p>
          <p className="text-[11px] text-mauve">★ {product.rating} · {product.sold} terjual</p>
        </div>
      </div>
    </Link>
  );
}

function colorHex(name) {
  const map = {
    "Blush Pink": "#E9B7BF",
    "Rose": "#C23B57",
    "Burgundy": "#7A2336",
    "Vanilla": "#F3E7D3",
    "Sage": "#A8BFA9",
    "Choco Coffee": "#6B4A3A",
    "Navy": "#2C3E56",
    "Dusty Mauve": "#B08A92",
  };
  return map[name] || "#E5E5E5";
}
