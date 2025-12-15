import type { Metadata } from "next";
import { Suspense } from "react";
import { getProducts, getCategories } from "@/lib/queries";
import ProductCard from "@/components/product-card";
import ProductsSkeleton from "@/components/products-skeleton";
import { Star } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Products | SHOP.CO",
  description: "Browse our collection of products.",
};

interface ProductsPageProps {
  searchParams: Promise<{
    search?: string;
    category?: string;
    onSale?: string;
    newArrivals?: string;
    style?: string;
    page?: string;
  }>;
}

function RatingStars({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  
  return (
    <div className="flex items-center gap-[13px]">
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
                  : "fill-[#FFC633]/30 text-[#FFC633]/30"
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

async function ProductsContent({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const page = parseInt(params.page || "1", 10);
  const pageSize = 12;

  // Get all products (we'll filter client-side for now, or you can add server-side filtering)
  const result = await getProducts({ page, pageSize });
  
  // Filter products based on search params
  let filteredProducts = result.data;
  
  if (params.search) {
    const searchLower = params.search.toLowerCase();
    filteredProducts = filteredProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(searchLower) ||
        p.description?.toLowerCase().includes(searchLower)
    );
  }
  
  if (params.category) {
    filteredProducts = filteredProducts.filter(
      (p) => p.category.toLowerCase() === params.category?.toLowerCase()
    );
  }

  // Generate ratings for products (consistent based on ID)
  const productsWithRatings = filteredProducts.map((product) => {
    const hash = product.id
      .split("")
      .reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const rating = 3.5 + (hash % 15) / 10; // Rating between 3.5 and 5.0
    const originalPrice = product.price * 1.5;
    const discount = Math.round(
      ((originalPrice - product.price) / originalPrice) * 100
    );
    
    return {
      ...product,
      rating,
      originalPrice: discount > 0 ? originalPrice : null,
      discount: discount > 0 ? discount : null,
    };
  });

  const categories = await getCategories();

  return (
    <main className="min-h-screen bg-white">
      <div className="container mx-auto px-4 lg:px-[100px] max-w-[1440px] py-8 lg:py-12">
        <div className="mb-8">
          <h1 className="font-display text-[32px] lg:text-[48px] font-bold text-black mb-4">
            {params.search ? `Search Results for "${params.search}"` : "All Products"}
          </h1>
          
          {/* Filters */}
          <div className="flex flex-wrap gap-4 mb-6">
            <Link
              href="/products"
              className={`px-4 py-2 rounded-[62px] border ${
                !params.category && !params.onSale && !params.newArrivals
                  ? "bg-black text-white border-black"
                  : "bg-white text-black border-black/10 hover:border-black"
              }`}
            >
              All
            </Link>
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/products?category=${encodeURIComponent(category.name)}`}
                className={`px-4 py-2 rounded-[62px] border ${
                  params.category === category.name
                    ? "bg-black text-white border-black"
                    : "bg-white text-black border-black/10 hover:border-black"
                }`}
              >
                {category.name}
              </Link>
            ))}
            <Link
              href="/products?onSale=true"
              className={`px-4 py-2 rounded-[62px] border ${
                params.onSale === "true"
                  ? "bg-black text-white border-black"
                  : "bg-white text-black border-black/10 hover:border-black"
              }`}
            >
              On Sale
            </Link>
            <Link
              href="/products?newArrivals=true"
              className={`px-4 py-2 rounded-[62px] border ${
                params.newArrivals === "true"
                  ? "bg-black text-white border-black"
                  : "bg-white text-black border-black/10 hover:border-black"
              }`}
            >
              New Arrivals
            </Link>
          </div>
        </div>

        {productsWithRatings.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-black/60">No products found.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
              {productsWithRatings.map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.slug}`}
                  className="group"
                >
                  {/* Product Image */}
                  <div className="relative bg-[#f0eeed] rounded-[20px] overflow-hidden h-[200px] lg:h-[298px] mb-4">
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-black/40">
                        No Image
                      </div>
                    )}
                  </div>
                  
                  {/* Product Info */}
                  <h3 className="font-bold text-base lg:text-xl text-black mb-2 leading-tight">
                    {product.name}
                  </h3>
                  
                  <RatingStars rating={product.rating} />
                  
                  <div className="flex items-center gap-[10px] mt-2">
                    <span className="font-bold text-xl lg:text-2xl text-black">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.originalPrice && (
                      <>
                        <span className="font-bold text-xl lg:text-2xl text-black/40 line-through">
                          ${product.originalPrice.toFixed(2)}
                        </span>
                        <span className="bg-[#FF3333]/10 text-[#FF3333] text-xs font-medium px-[14px] py-[6px] rounded-[62px]">
                          -{product.discount}%
                        </span>
                      </>
                    )}
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {result.pagination.totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                {page > 1 && (
                  <Link
                    href={`/products?${new URLSearchParams({
                      ...params,
                      page: String(page - 1),
                    }).toString()}`}
                    className="px-4 py-2 border border-black/10 rounded hover:bg-black hover:text-white transition-colors"
                  >
                    Previous
                  </Link>
                )}
                {Array.from({ length: result.pagination.totalPages }, (_, i) => i + 1).map(
                  (pageNum) => (
                    <Link
                      key={pageNum}
                      href={`/products?${new URLSearchParams({
                        ...params,
                        page: String(pageNum),
                      }).toString()}`}
                      className={`px-4 py-2 border rounded ${
                        pageNum === page
                          ? "bg-black text-white border-black"
                          : "border-black/10 hover:bg-black hover:text-white"
                      } transition-colors`}
                    >
                      {pageNum}
                    </Link>
                  )
                )}
                {page < result.pagination.totalPages && (
                  <Link
                    href={`/products?${new URLSearchParams({
                      ...params,
                      page: String(page + 1),
                    }).toString()}`}
                    className="px-4 py-2 border border-black/10 rounded hover:bg-black hover:text-white transition-colors"
                  >
                    Next
                  </Link>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}

export default function ProductsPage(props: ProductsPageProps) {
  return (
    <Suspense fallback={<ProductsSkeleton />}>
      <ProductsContent {...props} />
    </Suspense>
  );
}
