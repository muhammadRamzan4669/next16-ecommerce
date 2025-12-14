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

const PAGE_SIZE = 9;

export const metadata: Metadata = {
  title: "Products List",
  description: "Browse our collection of products with pagination.",
};

interface ProductsListProps {
  page: number;
}

async function ProductsList({ page }: ProductsListProps) {
  const result = await getProducts({ page, pageSize: PAGE_SIZE });

  if (!result.data.length) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No products found.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 grid-cols-1 lg:grid-cols-3 md:grid-cols-2">
      {result.data.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

interface PaginationItem {
  page?: number;
  type: "page" | "ellipsis";
  id: number;
}

function generatePaginationItems(
  currentPage: number,
  totalPages: number,
): PaginationItem[] {
  if (totalPages <= 1) return [];

  const items: PaginationItem[] = [];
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

async function PaginationWrapper({
  page,
  totalPages,
}: {
  page: number;
  totalPages: number;
}) {
  const paginationItems = generatePaginationItems(page, totalPages);

  if (paginationItems.length === 0) {
    return null;
  }

  return (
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
        {page < totalPages && (
          <PaginationItem>
            <PaginationNext href={`?page=${page + 1}`} />
          </PaginationItem>
        )}
      </PaginationContent>
    </Pagination>
  );
}

export default async function HomePage(props: { searchParams: SearchParams }) {
  const searchParams = await props.searchParams;
  const page = Number(searchParams.page) || 1;

  if (page < 1) {
    return (
      <main className="container mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6">Products List</h1>
        <div className="text-center text-red-500">
          Invalid page number. Please try again.
        </div>
      </main>
    );
  }

  let pagination: { totalPages: number } = { totalPages: 0 };

  try {
    const result = await getProducts({ page, pageSize: PAGE_SIZE });
    pagination = result.pagination;
  } catch (error) {
    console.error("Failed to load products:", error);
    return (
      <main className="container mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6">Products List</h1>
        <div className="text-center text-red-500">
          Failed to load products. Please try again later.
        </div>
      </main>
    );
  }

  return (
    <main className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Products List</h1>
      <Suspense key={page} fallback={<ProductsSkeleton />}>
        <ProductsList page={page} />
      </Suspense>
      <PaginationWrapper page={page} totalPages={pagination.totalPages} />
    </main>
  );
}
