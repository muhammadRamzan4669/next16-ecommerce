"use client";

import { useRouter } from "next/navigation";
import { addToCart } from "@/lib/cart-actions";
import ProductDetailSelectors from "./product-detail-selectors";

interface ProductDetailClientProps {
  productId: string;
}

export default function ProductDetailClient({
  productId,
}: ProductDetailClientProps) {
  const router = useRouter();

  const handleAddToCart = async (
    quantity: number,
    color?: string,
    size?: string,
  ) => {
    const result = await addToCart(productId, quantity);

    if (result?.error) {
      console.error("Failed to add to cart", result.error);
      return;
    }

    router.refresh();
  };

  return <ProductDetailSelectors onAddToCart={handleAddToCart} />;
}


