"use server";

import { eq } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";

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

export async function getProductBySlug(
  slug: string,
): Promise<ProductWithCategory | null> {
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
