import ProductCard from "@/components/product-card";
import { getProducts } from "@/lib/queries";

export default async function HomePage() {
  const products = await getProducts();

  return (
    <main className="container mx-auto p-4">
      <h1>Products List</h1>
      <div className="grid gap-4 grid-cols-1 lg:grid-cols-3 md:grid-cols-2">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
