import Link from "next/link";
import Image from "next/image";
import { formatRupiah } from "../lib/data";

export default function ProductTile({ product, priority = false }) {
  return (
    <Link href={`/produk/${product.id}`} className="group block">
      <div className="relative aspect-square overflow-hidden bg-petal">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
            priority={priority}
          />
        ) : (
          <div className="ornament absolute inset-0 opacity-60" />
        )}
      </div>
      <div className="px-0.5 pt-2">
        <h3 className="line-clamp-2 text-[13px] leading-snug text-kakao group-hover:text-burgundy">
          {product.name}
        </h3>
        <p className="mt-0.5 text-[13px] font-semibold text-burgundy">
          {formatRupiah(product.price)}
        </p>
      </div>
    </Link>
  );
}
