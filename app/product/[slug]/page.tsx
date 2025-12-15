import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/actions";
import { formatPrice } from "@/lib/utils";
import { Star, ChevronRight } from "lucide-react";
import ProductDetailClient from "@/components/product-detail-client";
import ProductTabs from "@/components/product-tabs";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.name,
    description: product.description || undefined,
    openGraph: {
      title: product.name,
      description: product.description || undefined,
      images: product.image ? [product.image] : [],
    },
  };
}

function RatingStars({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: fullStars }).map((_, i) => (
        <Star
          key={`full-${i}`}
          className="h-5 w-5 fill-yellow-400 text-yellow-400"
        />
      ))}
      {hasHalfStar && (
        <Star className="h-5 w-5 fill-yellow-400/50 text-yellow-400" />
      )}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <Star key={`empty-${i}`} className="h-5 w-5 text-gray-300" />
      ))}
      <span className="ml-2 text-base text-muted-foreground">{rating}/5</span>
    </div>
  );
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  // Generate a consistent rating based on product ID
  const hash = product.id
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const rating = 3.5 + (hash % 15) / 10; // Rating between 3.5 and 5.0
  const originalPrice = product.price * 1.5; // Simulated original price
  const discount = Math.round(
    ((originalPrice - product.price) / originalPrice) * 100,
  );

  return (
    <main className="container mx-auto px-4 py-8 md:py-12 max-w-7xl">
      {/* Breadcrumbs */}
      <div className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/products" className="hover:text-foreground">
          Shop
        </Link>
        {product.category && (
          <>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">{product.category.name}</span>
          </>
        )}
      </div>

      <div className="grid gap-12 lg:grid-cols-2 mb-12">
        {/* Product Image */}
        {product.image && (
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted border border-border">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
            {/* Thumbnail images placeholder */}
            <div className="flex gap-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="relative aspect-square w-24 rounded-lg overflow-hidden bg-muted border border-border"
                >
                  {product.image && (
                    <Image
                      src={product.image}
                      alt={`${product.name} view ${i}`}
                      fill
                      sizes="96px"
                      className="object-cover opacity-60"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Product Info */}
        <div className="flex flex-col gap-6">
          <div className="space-y-4">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-balance">
              {product.name}
            </h1>

            <div className="flex items-center gap-2">
              <RatingStars rating={rating} />
            </div>

            <div className="flex items-baseline gap-4">
              <p className="text-3xl md:text-4xl font-bold">
                {formatPrice(product.price)}
              </p>
              <p className="text-xl text-muted-foreground line-through">
                {formatPrice(originalPrice)}
              </p>
              <span className="px-2 py-1 bg-red-100 text-red-600 text-sm font-medium rounded">
                -{discount}%
              </span>
            </div>
          </div>

          {product.description && (
            <div className="space-y-2">
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>
          )}

          <ProductDetailClient productId={product.id} />
        </div>
      </div>

      <ProductTabs />
    </main>
  );
}
