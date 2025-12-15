"use server";

import { z } from "zod";
import { db } from "@/db";
import { cartItems, products } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { getSession } from "@/lib/auth-actions";
import { revalidatePath } from "next/cache";

const MAX_CART_QUANTITY = 10;

const cartItemSchema = z.object({
  productId: z.string().min(1, "Product is required"),
  quantity: z
    .number()
    .int("Quantity must be a whole number")
    .min(1, "Quantity must be at least 1")
    .max(MAX_CART_QUANTITY, `You can only add up to ${MAX_CART_QUANTITY} items`),
});

const cartItemIdSchema = z.string().min(1, "Cart item id is required");

export async function getCart() {
  const session = await getSession();
  if (!session?.user) {
    return { items: [], total: 0 };
  }

  const items = await db
    .select({
      id: cartItems.id,
      quantity: cartItems.quantity,
      product: {
        id: products.id,
        name: products.name,
        price: products.price,
        image: products.image,
        slug: products.slug,
      },
    })
    .from(cartItems)
    .innerJoin(products, eq(cartItems.productId, products.id))
    .where(eq(cartItems.userId, session.user.id));

  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  return { items, total };
}

export async function addToCart(productId: string, quantity: number = 1) {
  const session = await getSession();
  if (!session?.user) {
    return { error: "You must be logged in to add items to cart" };
  }

  const parsed = cartItemSchema.safeParse({
    productId,
    quantity: Number(quantity ?? 1),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid cart payload" };
  }

  const product = await db.query.products.findFirst({
    where: eq(products.id, parsed.data.productId),
  });

  if (!product) {
    return { error: "Product not found" };
  }

  const existingItem = await db.query.cartItems.findFirst({
    where: and(
      eq(cartItems.userId, session.user.id),
      eq(cartItems.productId, parsed.data.productId),
    ),
  });

  const nextQuantity = (existingItem?.quantity ?? 0) + parsed.data.quantity;

  if (nextQuantity > MAX_CART_QUANTITY) {
    return {
      error: `You can only add up to ${MAX_CART_QUANTITY} of this product`,
    };
  }

  if (existingItem) {
    await db
      .update(cartItems)
      .set({
        quantity: nextQuantity,
        updatedAt: new Date(),
      })
      .where(eq(cartItems.id, existingItem.id));
  } else {
    await db.insert(cartItems).values({
      userId: session.user.id,
      productId: parsed.data.productId,
      quantity: parsed.data.quantity,
    });
  }

  revalidatePath("/cart");
  revalidatePath("/");
  return { success: true };
}

export async function updateCartItem(cartItemId: string, quantity: number) {
  const session = await getSession();
  if (!session?.user) {
    return { error: "You must be logged in" };
  }

  if (quantity <= 0) {
    return removeFromCart(cartItemId);
  }

  const parsedId = cartItemIdSchema.safeParse(cartItemId);
  const parsedQuantity = cartItemSchema
    .pick({ quantity: true })
    .safeParse({ quantity });

  if (!parsedId.success) {
    return { error: parsedId.error.issues[0]?.message };
  }

  if (!parsedQuantity.success) {
    return { error: parsedQuantity.error.issues[0]?.message };
  }

  const cartItem = await db.query.cartItems.findFirst({
    where: eq(cartItems.id, parsedId.data),
  });

  if (!cartItem || cartItem.userId !== session.user.id) {
    return { error: "Cart item not found" };
  }

  if (parsedQuantity.data.quantity <= 0) {
    return removeFromCart(parsedId.data);
  }

  await db
    .update(cartItems)
    .set({
      quantity: parsedQuantity.data.quantity,
      updatedAt: new Date(),
    })
    .where(eq(cartItems.id, parsedId.data));

  revalidatePath("/cart");
  revalidatePath("/");
  return { success: true };
}

export async function removeFromCart(cartItemId: string) {
  const session = await getSession();
  if (!session?.user) {
    return { error: "You must be logged in" };
  }

  const parsedId = cartItemIdSchema.safeParse(cartItemId);

  if (!parsedId.success) {
    return { error: parsedId.error.issues[0]?.message };
  }

  const cartItem = await db.query.cartItems.findFirst({
    where: eq(cartItems.id, parsedId.data),
  });

  if (!cartItem || cartItem.userId !== session.user.id) {
    return { error: "Cart item not found" };
  }

  await db.delete(cartItems).where(eq(cartItems.id, parsedId.data));

  revalidatePath("/cart");
  revalidatePath("/");
  return { success: true };
}

export async function getCartCount() {
  const session = await getSession();
  if (!session?.user) {
    return 0;
  }

  const items = await db.query.cartItems.findMany({
    where: eq(cartItems.userId, session.user.id),
  });

  return items.reduce((sum, item) => sum + item.quantity, 0);
}
