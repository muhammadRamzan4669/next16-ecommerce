"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

const COLORS = [
  { name: "Blue", value: "blue", hex: "#3B82F6" },
  { name: "Navy", value: "navy", hex: "#1E3A8A" },
  { name: "Green", value: "green", hex: "#10B981" },
];

const SIZES = ["Small", "Medium", "Large", "X-Large"];

interface ProductDetailSelectorsProps {
  onAddToCart: (quantity: number, color?: string, size?: string) => void;
}

export default function ProductDetailSelectors({
  onAddToCart,
}: ProductDetailSelectorsProps) {
  const [selectedColor, setSelectedColor] = useState<string>(COLORS[0].value);
  const [selectedSize, setSelectedSize] = useState<string>(SIZES[2]); // Default to Large
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    onAddToCart(quantity, selectedColor, selectedSize);
  };

  return (
    <div className="space-y-6">
      {/* Color Selection */}
      <div className="space-y-3">
        <h3 className="text-base font-medium">Select Colors</h3>
        <div className="flex gap-3">
          {COLORS.map((color) => (
            <button
              key={color.value}
              onClick={() => setSelectedColor(color.value)}
              className={cn(
                "w-10 h-10 rounded-full border-2 transition-all",
                selectedColor === color.value
                  ? "border-foreground scale-110"
                  : "border-gray-300 hover:border-gray-400",
              )}
              style={{ backgroundColor: color.hex }}
              aria-label={`Select ${color.name} color`}
            />
          ))}
        </div>
      </div>

      {/* Size Selection */}
      <div className="space-y-3">
        <h3 className="text-base font-medium">Choose Size</h3>
        <div className="flex flex-wrap gap-3">
          {SIZES.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={cn(
                "px-6 py-2 border-2 rounded transition-all text-sm font-medium",
                selectedSize === size
                  ? "border-foreground bg-foreground text-background"
                  : "border-gray-300 hover:border-gray-400 bg-background",
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity Selector */}
      <div className="space-y-3">
        <h3 className="text-base font-medium">Quantity</h3>
        <div className="flex items-center gap-4">
          <div className="flex items-center border-2 rounded border-gray-300">
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 rounded-none"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-12 text-center font-medium">{quantity}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 rounded-none"
              onClick={() => setQuantity(quantity + 1)}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Add to Cart Button */}
      <Button
        onClick={handleAddToCart}
        size="lg"
        className="w-full bg-black text-white hover:bg-black/90 h-14 rounded-none"
      >
        Add to Cart
      </Button>
    </div>
  );
}


