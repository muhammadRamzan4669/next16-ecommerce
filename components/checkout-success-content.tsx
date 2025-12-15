import { updateOrderStatus, getOrderByCheckoutId } from "@/lib/order-actions";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { logger } from "@/lib/logger";

interface CheckoutSuccessContentProps {
  checkoutId: string;
}

export default async function CheckoutSuccessContent({
  checkoutId,
}: CheckoutSuccessContentProps) {
  // Get order to check current status
  const order = await getOrderByCheckoutId(checkoutId);

  // Only update if order exists and is not already completed
  if (order && order.status !== "completed") {
    const result = await updateOrderStatus(checkoutId, "completed");

    // If update failed, still show success page but log the error
    if (result.error) {
      logger.error("Failed to update order status:", result.error);
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <CheckCircle2 className="h-16 w-16 text-green-500" />
          </div>
          <CardTitle className="text-3xl">Order Confirmed!</CardTitle>
          <CardDescription>
            Thank you for your purchase. Your order has been confirmed.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center space-y-2">
            <p className="text-muted-foreground">
              Checkout ID:{" "}
              <span className="font-mono text-sm">{checkoutId}</span>
            </p>
            <p className="text-sm text-muted-foreground">
              You will receive an email confirmation shortly.
            </p>
          </div>
          <div className="flex gap-4 justify-center pt-4">
            <Button asChild>
              <Link href="/dashboard/orders">View Orders</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/">Continue Shopping</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
