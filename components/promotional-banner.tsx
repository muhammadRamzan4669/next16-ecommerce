"use client";

import { useState } from "react";
import { X } from "lucide-react";
import Link from "next/link";

export default function PromotionalBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-black text-white h-[38px] relative flex items-center justify-center overflow-hidden">
      <p className="text-[14px] text-center">
        <span>Sign up and get 20% off to your first order. </span>
        <Link
          href="/signup"
          className="underline hover:opacity-80"
        >
          Sign Up Now
        </Link>
      </p>
      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-[100px] top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity"
        aria-label="Close banner"
      >
        <X className="h-5 w-5" />
      </button>
    </div>
  );
}


