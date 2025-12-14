import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/queries";
import { formatePrice } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.slug}`}>
      <Card className="overflow-hidden pt-0 transition-shadow hover:shadow-lg">
        <div className="p-4">
          <div className="relative aspect-video rounded-xl bg-muted">
            {product.image ? (
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover overflow-hidden rounded-xl"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                No Image
              </div>
            )}
          </div>
        </div>
        <CardHeader>
          <CardTitle>{product.name}</CardTitle>
          {product.description && (
            <CardDescription>{product.description}</CardDescription>
          )}
        </CardHeader>
        <CardContent>
          <p className="text-lg font-semibold">{formatePrice(product.price)}</p>
        </CardContent>
        <CardFooter />
      </Card>
    </Link>
  );
}
