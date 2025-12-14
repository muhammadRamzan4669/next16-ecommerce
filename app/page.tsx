import ProductCard from "@/components/product-card";
import { getProducts } from "@/lib/queries";

type SearchParams = Promise<{ page?: string }>;

export default async function HomePage(props: { searchParams: SearchParams }) {
  const searchParams = await props.searchParams;
  const page = Number(searchParams.page) || 1;
  const pageSize = 3;

  const { data: products, pagination } = await getProducts({ page, pageSize });

  return (
    <main className="container mx-auto p-4">
      <h1>Products List</h1>
      <div className="grid gap-4 grid-cols-1 lg:grid-cols-3 md:grid-cols-2">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="flex gap-4 mt-4 items-center">
        {page > 1 && (
          <a href={`?page=${page - 1}`} className="underline">
            Previous
          </a>
        )}
        <span>
          Page {pagination.page} of {pagination.totalPages}
        </span>
        {page < pagination.totalPages && (
          <a href={`?page=${page + 1}`} className="underline">
            Next
          </a>
        )}
      </div>
    </main>
  );
}
