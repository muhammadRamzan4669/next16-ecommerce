import type { Metadata } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import { Bebas_Neue } from "next/font/google";
import "./globals.css";
import UserMenu from "@/components/user-menu";
import CartBadge from "@/components/cart-badge";
import Footer from "@/components/footer";
import PromotionalBanner from "@/components/promotional-banner";
import SearchBar from "@/components/search-bar";
import ShopDropdown from "@/components/shop-dropdown";

// Satoshi font - main body font
const satoshi = localFont({
  src: [
    {
      path: "../public/fonts/Satoshi-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/Satoshi-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Satoshi-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/Satoshi-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/Satoshi-Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

// Bebas Neue for display headings (similar to Integral CF)
const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SHOP.CO | E-Commerce Store",
    template: "%s | SHOP.CO",
  },
  description: "Find clothes that matches your style. Browse our diverse range of meticulously crafted garments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${satoshi.variable} ${bebasNeue.variable}`}>
      <body className={`${satoshi.className} antialiased`}>
        <PromotionalBanner />
        <header className="w-full bg-white">
          <div className="container mx-auto px-4 lg:px-[100px] max-w-[1440px]">
            <div className="flex h-[58px] items-center justify-between gap-10">
              {/* Logo */}
              <Link
                href="/"
                className="font-display text-[32px] font-bold text-black leading-none shrink-0"
              >
                SHOP.CO
              </Link>
              
              {/* Navigation */}
              <nav className="hidden lg:flex items-center gap-6">
                <ShopDropdown />
                <Link href="/products?onSale=true" className="text-[16px] text-black hover:opacity-70 transition-opacity">
                  On Sale
                </Link>
                <Link href="/products?newArrivals=true" className="text-[16px] text-black hover:opacity-70 transition-opacity">
                  New Arrivals
                </Link>
                <Link href="/products" className="text-[16px] text-black hover:opacity-70 transition-opacity">
                  Brands
                </Link>
              </nav>
              
              {/* Search Bar */}
              <div className="hidden md:block flex-1 max-w-[577px]">
                <SearchBar />
              </div>
              
              {/* Icons */}
              <div className="flex items-center gap-3.5">
                <div className="md:hidden">
                  <SearchBar />
                </div>
                <CartBadge />
                <UserMenu />
              </div>
            </div>
          </div>
        </header>
        <div className="flex min-h-screen flex-col">
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
