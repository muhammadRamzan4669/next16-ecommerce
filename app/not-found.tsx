import type { Metadata } from "next";
import Link from "next/link";
import { Home, Search, ShoppingBag, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "The page you're looking for doesn't exist.",
};

export default function NotFound() {
  return (
    <main className="flex min-h-[calc(100vh-80px)] items-center justify-center p-4">
      <div className="container mx-auto max-w-2xl text-center">
        {/* Animated 404 Number */}
        <div className="mb-8 relative">
          <h1 className="text-9xl font-bold text-primary/20 select-none tracking-tight">
            404
          </h1>
          <div className="relative -mt-24 mb-8">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 rounded-full bg-primary/10 blur-3xl animate-pulse" />
            </div>
            <div className="relative flex items-center justify-center">
              <div className="relative">
                <Search className="size-24 text-muted-foreground/50 animate-pulse" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-primary/5 blur-xl" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          <div className="space-y-3">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Page Not Found
            </h2>
            <p className="text-lg text-muted-foreground max-w-md mx-auto leading-relaxed">
              Oops! The page you&apos;re looking for seems to have wandered off.
              Let&apos;s get you back on track.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
            <Button asChild size="lg" className="group min-w-[160px]">
              <Link href="/">
                <Home className="mr-2 transition-transform group-hover:-translate-x-1" />
                Go Home
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="group min-w-[160px]">
              <Link href="/">
                <ShoppingBag className="mr-2 transition-transform group-hover:scale-110" />
                Browse Products
              </Link>
            </Button>
          </div>

          {/* Back Button */}
          <div className="pt-4">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="group"
            >
              <Link href="/">
                <ArrowLeft className="mr-2 size-4 transition-transform group-hover:-translate-x-1" />
                Return to Home
              </Link>
            </Button>
          </div>

          {/* Decorative Elements */}
          <div className="pt-12">
            <div className="flex justify-center gap-2 opacity-30">
              <div className="w-2 h-2 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]" />
              <div className="w-2 h-2 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]" />
              <div className="w-2 h-2 rounded-full bg-primary animate-bounce" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

