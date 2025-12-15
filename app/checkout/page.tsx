import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth-actions";
import { getCart } from "@/lib/cart-actions";
import CheckoutContent from "@/components/checkout-content";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your purchase",
};

export default async function CheckoutPage() {
  const session = await getSession();
  if (!session?.user) {
    redirect("/login");
  }

  const cart = await getCart();
  if (cart.items.length === 0) {
    redirect("/cart");
  }

  return (
    <main className="container mx-auto px-4 py-8 md:py-12 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight mb-2">Checkout</h1>
        <p className="text-muted-foreground">Complete your purchase securely</p>
      </div>
      <CheckoutContent cart={cart} />
    </main>
  );
}
