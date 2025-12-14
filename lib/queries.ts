import { count, eq } from "drizzle-orm";
import { db } from "@/db";
import { categories, products } from "@/db/schema";

interface PaginationParams {
  page?: number;
  pageSize?: number;
}

export async function getProducts({
  page = 1,
  pageSize = 10,
}: PaginationParams = {}) {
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

  return {
    data,
    pagination: {
      page,
      pageSize,
      total: totalResult[0].count,
      totalPages: Math.ceil(totalResult[0].count / pageSize),
    },
  };
}

export type Product = Awaited<ReturnType<typeof getProducts>>["data"][number];
