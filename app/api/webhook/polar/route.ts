import { Webhooks } from "@polar-sh/nextjs";
import { NextResponse } from "next/server";
import { updateOrderStatus } from "@/lib/order-actions";
import { POLAR_WEBHOOK_SECRET } from "@/lib/env";
import { logger } from "@/lib/logger";

export const POST = Webhooks({
  webhookSecret: POLAR_WEBHOOK_SECRET,
  onPayload: async (payload) => {
    try {
      logger.info("Polar webhook received:", payload.type);

      // Handle checkout succeeded event
      if (payload.type === "checkout.succeeded") {
        const checkoutId = payload.data.id;
        const paymentId = payload.data.payment?.id;

        if (checkoutId) {
          await updateOrderStatus(checkoutId, "completed", paymentId);
          logger.info(`Order updated to completed for checkout: ${checkoutId}`);
        } else {
          logger.warn("Checkout succeeded but no checkout ID found");
        }
      }

      // Handle checkout failed event
      else if (payload.type === "checkout.failed") {
        const checkoutId = payload.data.id;
        if (checkoutId) {
          await updateOrderStatus(checkoutId, "cancelled");
          logger.info(`Order updated to cancelled for checkout: ${checkoutId}`);
        } else {
          logger.warn("Checkout failed but no checkout ID found");
        }
      }

      // Handle payment succeeded event (additional safety check)
      else if (payload.type === "payment.succeeded") {
        const checkoutId = payload.data.checkout?.id;
        const paymentId = payload.data.id;

        if (checkoutId) {
          await updateOrderStatus(checkoutId, "completed", paymentId);
          logger.info(
            `Order updated to completed via payment webhook: ${checkoutId}`,
          );
        }
      }

      return NextResponse.json({ received: true });
    } catch (error) {
      logger.error("Error processing Polar webhook:", error);
      // Return 500 to indicate failure, but Polar will retry
      // This is better than silently failing with 200
      return NextResponse.json(
        { error: "Webhook processing failed" },
        { status: 500 },
      );
    }
  },
});
