import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/queries";
import { formatPrice } from "@/lib/utils";
import { Star } from "lucide-react";

interface ProductCardProps {
  product: Product;
  showDiscount?: boolean;
  originalPrice?: number;
  discountPercent?: number;
}

// Generate a consistent rating based on product ID (for demo purposes)
function getRating(productId: string): number {
  const hash = productId
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return 3.5 + (hash % 15) / 10;
}

function RatingStars({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  return (
    <div className="flex items-center gap-[6.5px]">
      <div className="flex">
        {Array.from({ length: 5 }).map((_, i) => {
          const isFull = i < fullStars;
          const isHalf = i === fullStars && hasHalfStar;
          return (
            <Star
              key={i}
              className={`h-[18.49px] w-[18.49px] ${
                isFull
                  ? "fill-[#FFC633] text-[#FFC633]"
                  : isHalf
                    ? "fill-[#FFC633]/50 text-[#FFC633]"
                    : "fill-gray-200 text-gray-200"
              }`}
            />
          );
        })}
      </div>
      <span className="text-sm text-black">
        {rating.toFixed(1)}/<span className="text-black/60">5</span>
      </span>
    </div>
  );
}

export default function ProductCard({
  product,
  showDiscount = false,
  originalPrice,
  discountPercent,
}: ProductCardProps) {
  const rating = getRating(product.id);

  return (
    <Link href={`/product/${product.slug}`} className="group block">
      {/* Product Image */}
      <div className="relative aspect-[295/298] overflow-hidden rounded-[20px] bg-[#f0eeed] mb-4">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 295px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-black/40">
            <span className="text-6xl">👕</span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        {/* Product Name */}
        <h3 className="font-bold text-lg lg:text-xl text-black leading-tight line-clamp-1 uppercase">
          {product.name}
        </h3>

        {/* Rating */}
        <RatingStars rating={rating} />

        {/* Price */}
        <div className="flex items-center gap-2.5">
          <span className="font-bold text-xl lg:text-2xl text-black">
            {formatPrice(product.price)}
          </span>
          {showDiscount && originalPrice && (
            <>
              <span className="font-bold text-xl lg:text-2xl text-black/40 line-through">
                {formatPrice(originalPrice)}
              </span>
              {discountPercent && (
                <span className="bg-[#ff3333]/10 text-[#ff3333] text-xs font-medium px-3.5 py-1.5 rounded-[62px]">
                  -{discountPercent}%
                </span>
              )}
            </>
          )}
        </div>
      </div>
    </Link>
  );
}
