"use server";

import { getCart } from "@/lib/cart-actions";
import { getSession } from "@/lib/auth-actions";
import { polar } from "@/lib/polar";
import { createOrder } from "@/lib/order-actions";
import { revalidatePath } from "next/cache";
import { getBaseUrl } from "@/lib/env";
import { logger } from "@/lib/logger";

export async function createCheckoutSession() {
  const session = await getSession();
  if (!session?.user) {
    return { error: "You must be logged in" };
  }

  const cart = await getCart();
  if (cart.items.length === 0) {
    return { error: "Cart is empty" };
  }

  // Validate total amount
  if (cart.total <= 0) {
    return { error: "Invalid cart total" };
  }

  try {
    // Create checkout session with Polar.sh
    const baseUrl = getBaseUrl();
    const amountInCents = Math.round(cart.total * 100);

    // Validate amount is within Polar.sh limits
    if (amountInCents < 50) {
      return { error: "Minimum order amount is $0.50" };
    }

    const checkoutSession = await polar.checkouts.create({
      productName: `Order - ${new Date().toISOString()}`,
      amount: amountInCents,
      currency: "usd",
      successUrl: `${baseUrl}/checkout/success?checkout_id={CHECKOUT_ID}`,
      metadata: {
        userId: session.user.id,
        items: JSON.stringify(
          cart.items.map((item) => ({
            productId: item.product.id,
            quantity: item.quantity,
            price: item.product.price,
          })),
        ),
      },
    });

    if (!checkoutSession?.id || !checkoutSession?.url) {
      return { error: "Failed to create checkout session" };
    }

    // Create order in database
    const orderResult = await createOrder(checkoutSession.id);

    if (orderResult.error) {
      // If order creation fails, we should still return the checkout URL
      // but log the error for investigation
      logger.error("Order creation failed:", orderResult.error);
      revalidatePath("/checkout");
      return {
        url: checkoutSession.url,
        checkoutId: checkoutSession.id,
        warning: "Order creation failed, but checkout is available",
      };
    }

    revalidatePath("/checkout");
    revalidatePath("/cart");
    return { url: checkoutSession.url, checkoutId: checkoutSession.id };
  } catch (error) {
    logger.error("Failed to create checkout session:", error);

    // Provide more specific error messages
    if (error instanceof Error) {
      if (
        error.message.includes("401") ||
        error.message.includes("Unauthorized")
      ) {
        return {
          error:
            "Payment service authentication failed. Please contact support.",
        };
      }
      if (
        error.message.includes("429") ||
        error.message.includes("rate limit")
      ) {
        return { error: "Too many requests. Please try again in a moment." };
      }
    }

    return { error: "Failed to create checkout session. Please try again." };
  }
}
