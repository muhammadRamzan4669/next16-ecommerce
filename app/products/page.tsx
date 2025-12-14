import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse our collection of products.",
};

export default function ProductsPage() {
  redirect("/");
}
