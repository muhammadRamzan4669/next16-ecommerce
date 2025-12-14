import ProductCardSkeleton from "@/components/product-card-skeleton";

export default function Loading() {
  return (
    <main className="container mx-auto p-4">
      <h1>Products List</h1>
      <div className="grid gap-4 grid-cols-1 lg:grid-cols-3 md:grid-cols-2">
        {Array.from({ length: 40 }).map((_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: Skeleton list is static
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </main>
  );
}
