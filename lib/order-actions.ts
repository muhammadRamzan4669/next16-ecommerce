"use server";

import { db } from "@/db";
import { orders, orderItems, cartItems } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { getSession } from "@/lib/auth-actions";
import { getCart } from "@/lib/cart-actions";
import { revalidatePath } from "next/cache";

export async function createOrder(polarCheckoutId: string) {
  const session = await getSession();
  if (!session?.user) {
    return { error: "You must be logged in" };
  }

  const cart = await getCart();
  if (cart.items.length === 0) {
    return { error: "Cart is empty" };
  }

  // Create order
  const [order] = await db
    .insert(orders)
    .values({
      userId: session.user.id,
      total: cart.total,
      polarCheckoutId,
      status: "pending",
    })
    .returning();

  // Create order items
  await db.insert(orderItems).values(
    cart.items.map((item) => ({
      orderId: order.id,
      productId: item.product.id,
      quantity: item.quantity,
      price: item.product.price,
    })),
  );

  // Clear cart
  await db.delete(cartItems).where(eq(cartItems.userId, session.user.id));

  revalidatePath("/dashboard/orders");
  return { success: true, orderId: order.id };
}

export async function updateOrderStatus(
  polarCheckoutId: string,
  status: "pending" | "processing" | "completed" | "cancelled",
  polarPaymentId?: string,
) {
  // Only update if status is different to prevent unnecessary updates
  const existingOrder = await db.query.orders.findFirst({
    where: eq(orders.polarCheckoutId, polarCheckoutId),
  });

  if (!existingOrder) {
    return { error: "Order not found" };
  }

  // Don't update if already in the target status
  if (existingOrder.status === status) {
    return { success: true, alreadyUpdated: true };
  }

  await db
    .update(orders)
    .set({
      status,
      polarPaymentId: polarPaymentId || undefined,
      updatedAt: new Date(),
    })
    .where(eq(orders.polarCheckoutId, polarCheckoutId));

  revalidatePath("/dashboard/orders");
  revalidatePath("/checkout/success");
  return { success: true };
}

export async function getOrders() {
  const session = await getSession();
  if (!session?.user) {
    return [];
  }

  const userOrders = await db.query.orders.findMany({
    where: eq(orders.userId, session.user.id),
    with: {
      items: {
        with: {
          product: true,
        },
      },
    },
    orderBy: (orders, { desc }) => [desc(orders.createdAt)],
  });

  return userOrders;
}

export async function getOrderByCheckoutId(checkoutId: string) {
  const session = await getSession();
  if (!session?.user) {
    return null;
  }

  const order = await db.query.orders.findFirst({
    where: and(
      eq(orders.polarCheckoutId, checkoutId),
      eq(orders.userId, session.user.id),
    ),
    with: {
      items: {
        with: {
          product: true,
        },
      },
    },
  });

  return order;
}
