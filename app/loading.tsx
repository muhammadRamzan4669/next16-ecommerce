import ProductsSkeleton from "@/components/products-skeleton";

export default function Loading() {
  return (
    <main className="container mx-auto p-4">
      <h1>Products List</h1>
      <ProductsSkeleton />
    </main>
  );
}
