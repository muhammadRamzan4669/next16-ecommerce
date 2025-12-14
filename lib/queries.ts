import { count, eq } from "drizzle-orm";
import { db } from "@/db";
import { categories, products } from "@/db/schema";

export interface PaginationParams {
  page?: number;
  pageSize?: number;
}

export interface PaginationResult {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface GetProductsResult {
  data: Product[];
  pagination: PaginationResult;
}

export async function getProducts({
  page = 1,
  pageSize = 10,
}: PaginationParams = {}): Promise<GetProductsResult> {
  if (page < 1) {
    throw new Error("Page number must be greater than 0");
  }

  if (pageSize < 1) {
    throw new Error("Page size must be greater than 0");
  }

  const offset = (page - 1) * pageSize;

  const [data, totalResult] = await Promise.all([
    db
      .select({
        id: products.id,
        name: products.name,
        description: products.description,
        price: products.price,
        image: products.image,
        slug: products.slug,
        category: categories.name,
      })
      .from(products)
      .innerJoin(categories, eq(products.categoryId, categories.id))
      .limit(pageSize)
      .offset(offset),
    db.select({ count: count() }).from(products),
  ]);

  const total = totalResult[0]?.count ?? 0;

  return {
    data,
    pagination: {
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize),
    },
  };
}

export type Product = Awaited<ReturnType<typeof getProducts>>["data"][number];
