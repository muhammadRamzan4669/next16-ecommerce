"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { addToCart } from "@/lib/cart-actions";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Link from "next/link";

interface AddToCartButtonProps {
  productId: string;
}

export default function AddToCartButton({ productId }: AddToCartButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [showDialog, setShowDialog] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddToCart = () => {
    setError(null);
    startTransition(async () => {
      const result = await addToCart(productId, 1);
      if (result.error) {
        setError(result.error);
        setShowDialog(true);
      } else {
        setShowDialog(true);
        router.refresh();
      }
    });
  };

  return (
    <>
      <Button
        onClick={handleAddToCart}
        disabled={isPending}
        size="lg"
        className="w-full sm:w-auto text-base h-12 px-8"
      >
        <ShoppingCart className="mr-2 h-5 w-5" />
        {isPending ? "Adding..." : "Add to Cart"}
      </Button>
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{error ? "Error" : "Item Added to Cart"}</DialogTitle>
            <DialogDescription>
              {error
                ? error
                : "The item has been successfully added to your cart."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>
              Continue Shopping
            </Button>
            {!error && (
              <Button asChild>
                <Link href="/cart" onClick={() => setShowDialog(false)}>
                  View Cart
                </Link>
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
