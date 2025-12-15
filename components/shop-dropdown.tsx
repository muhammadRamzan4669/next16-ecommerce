"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function ShopDropdown() {
  const [categories, setCategories] = useState<Array<{ id: string; name: string; slug: string }>>([]);

  useEffect(() => {
    // Fetch categories on mount
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => {
        if (data.categories) {
          setCategories(data.categories);
        }
      })
      .catch(() => {
        // Fallback categories if API fails
        setCategories([
          { id: "1", name: "All Products", slug: "all" },
          { id: "2", name: "New Arrivals", slug: "new-arrivals" },
          { id: "3", name: "On Sale", slug: "on-sale" },
        ]);
      });
  }, []);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="flex items-center gap-1 cursor-pointer group">
          <span className="text-[16px] text-black">Shop</span>
          <ChevronDown className="h-4 w-4 text-black" />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-48">
        <DropdownMenuItem asChild>
          <Link href="/products" className="w-full">
            All Products
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/products?newArrivals=true" className="w-full">
            New Arrivals
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/products?onSale=true" className="w-full">
            On Sale
          </Link>
        </DropdownMenuItem>
        {categories.length > 0 && (
          <>
            <div className="h-px bg-border my-1" />
            {categories.slice(0, 5).map((category) => (
              <DropdownMenuItem key={category.id} asChild>
                <Link
                  href={`/products?category=${encodeURIComponent(category.name)}`}
                  className="w-full"
                >
                  {category.name}
                </Link>
              </DropdownMenuItem>
            ))}
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

