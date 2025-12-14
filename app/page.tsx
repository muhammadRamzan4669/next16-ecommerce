import type { Metadata } from "next";
import { Suspense } from "react";
import ProductCard from "@/components/product-card";
import ProductsSkeleton from "@/components/products-skeleton";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import type { Product } from "@/lib/queries";
import { getProducts } from "@/lib/queries";

type SearchParams = Promise<{ page?: string }>;

const pageSize = 9;

export const metadata: Metadata = {
  title: "Products List",
  description: "Browse our collection of products with pagination.",
};

function Products({ products }: { products: Product[] }) {
  return (
    <div className="grid gap-4 grid-cols-1 lg:grid-cols-3 md:grid-cols-2">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

function generatePaginationItems(currentPage: number, totalPages: number) {
  if (totalPages <= 1) return [];

  const items = [];
  let id = 0;

  items.push({ page: 1, type: "page", id: id++ });

  if (currentPage > 3) {
    items.push({ type: "ellipsis", id: id++ });
  }

  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);
  for (let i = start; i <= end; i++) {
    items.push({ page: i, type: "page", id: id++ });
  }

  if (currentPage < totalPages - 2) {
    items.push({ type: "ellipsis", id: id++ });
  }

  if (totalPages > 1) {
    items.push({ page: totalPages, type: "page", id: id++ });
  }

  return items;
}

export default async function HomePage(props: { searchParams: SearchParams }) {
  const searchParams = await props.searchParams;
  const page = Number(searchParams.page) || 1;

  let products: Product[] = [];
  let pagination: { totalPages: number } = { totalPages: 0 };

  try {
    const result = await getProducts({ page, pageSize });
    products = result.data;
    pagination = result.pagination;
  } catch (_error) {
    return (
      <main className="container mx-auto p-4">
        <h1>Products List</h1>
        <div className="text-center text-red-500">
          Failed to load products. Please try again later.
        </div>
      </main>
    );
  }

  const paginationItems = generatePaginationItems(page, pagination.totalPages);

  return (
    <main className="container mx-auto p-4">
      <h1>Products List</h1>
      <Suspense key={page} fallback={<ProductsSkeleton />}>
        <Products products={products} />
      </Suspense>
      {paginationItems.length > 0 && (
        <Pagination aria-label="Products pagination" className="mt-8">
          <PaginationContent>
            {page > 1 && (
              <PaginationItem>
                <PaginationPrevious href={`?page=${page - 1}`} />
              </PaginationItem>
            )}
            {paginationItems.map((item) =>
              item.type === "ellipsis" ? (
                <PaginationItem key={item.id}>
                  <PaginationEllipsis />
                </PaginationItem>
              ) : (
                <PaginationItem key={item.id}>
                  <PaginationLink
                    href={`?page=${item.page}`}
                    isActive={item.page === page}
                  >
                    {item.page}
                  </PaginationLink>
                </PaginationItem>
              ),
            )}
            {page < pagination.totalPages && (
              <PaginationItem>
                <PaginationNext href={`?page=${page + 1}`} />
              </PaginationItem>
            )}
          </PaginationContent>
        </Pagination>
      )}
    </main>
  );
}
