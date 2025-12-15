import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth-actions";
import { Suspense } from "react";
import CheckoutSuccessContent from "@/components/checkout-success-content";

export const metadata: Metadata = {
  title: "Order Confirmed",
  description: "Your order has been confirmed",
};

type SearchParams = Promise<{ checkout_id?: string }>;

export default async function CheckoutSuccessPage(props: {
  searchParams: SearchParams;
}) {
  const session = await getSession();
  if (!session?.user) {
    redirect("/login");
  }

  const searchParams = await props.searchParams;
  const checkoutId = searchParams.checkout_id;

  if (!checkoutId) {
    redirect("/");
  }

  return (
    <main className="container mx-auto px-4 py-8 max-w-4xl">
      <Suspense
        fallback={
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-muted-foreground">
              Loading order details...
            </div>
          </div>
        }
      >
        <CheckoutSuccessContent checkoutId={checkoutId} />
      </Suspense>
    </main>
  );
}
