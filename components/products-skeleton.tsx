import ProductCardSkeleton from "./product-card-skeleton";

const SKELETON_COUNT = 9;

export default function ProductsSkeleton() {
  return (
    <div className="grid gap-4 grid-cols-1 lg:grid-cols-3 md:grid-cols-2">
      {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: Skeleton list is static
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
