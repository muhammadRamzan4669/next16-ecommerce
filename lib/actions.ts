import { eq } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import { cacheLife, cacheTag } from "next/cache";

export interface ProductWithCategory {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image: string | null;
  slug: string;
  categoryId: string;
  category: {
    id: string;
    name: string;
    slug: string;
  } | null;
}

/**
 * Get product by slug with caching
 * Product details don't change frequently
 */
export async function getProductBySlug(
  slug: string,
): Promise<ProductWithCategory | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("products", "product-by-slug");

  if (!slug || typeof slug !== "string") {
    return null;
  }

  const product = await db.query.products.findFirst({
    where: eq(products.slug, slug),
    with: {
      category: true,
    },
  });

  if (!product) {
    return null;
  }

  return product;
}
