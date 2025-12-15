import { count, eq } from "drizzle-orm";
import { db } from "@/db";
import { categories, products } from "@/db/schema";
import { cacheLife, cacheTag } from "next/cache";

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

/**
 * Get products with caching using the new 'use cache' directive
 * Cache for 60 seconds, revalidate on demand
 */
export async function getProducts(
  params: PaginationParams = {},
): Promise<GetProductsResult> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");

  const { page = 1, pageSize = 10 } = params;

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

/**
 * Get categories with caching
 * Categories change infrequently, so use longer cache
 */
export async function getCategories() {
  "use cache";
  cacheLife("hours");
  cacheTag("categories");

  return await db.select().from(categories).limit(8);
}

/**
 * Get featured products with caching
 */
export async function getFeaturedProducts(limit = 6) {
  "use cache";
  cacheLife("minutes");
  cacheTag("products", "featured-products");

  return await db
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
    .limit(limit);
}
