import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth-actions";
import { getCart } from "@/lib/cart-actions";
import CartContent from "@/components/cart-content";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description: "Review your cart items",
};

export default async function CartPage() {
  const session = await getSession();
  if (!session?.user) {
    redirect("/login");
  }

  const cart = await getCart();

  return (
    <main className="container mx-auto px-4 py-8 md:py-12 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight mb-2">
          Shopping Cart
        </h1>
        <p className="text-muted-foreground">
          Review and manage your cart items
        </p>
      </div>
      <CartContent initialCart={cart} />
    </main>
  );
}
