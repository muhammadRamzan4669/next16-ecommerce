import Image from "next/image";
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

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="overflow-hidden pt-0">
      <div className="p-4">
        <div className="relative aspect-video rounded-xl bg-muted">
          {product.image && (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw , 30vw"
              className="object-cover overflow-hidden rounded-xl"
            />
          )}
        </div>
      </div>
      <CardHeader>
        <CardTitle>{product.name}</CardTitle>
        <CardDescription>{product.description}</CardDescription>
      </CardHeader>
      <CardContent>{formatePrice(product.price)}</CardContent>
      <CardFooter></CardFooter>
    </Card>
  );
}
