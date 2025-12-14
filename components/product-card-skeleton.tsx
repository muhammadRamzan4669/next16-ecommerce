import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Skeleton } from "./ui/skeleton";

export default function ProductCardSkeleton() {
  return (
    <Card className="overflow-hidden pt-0">
      <div className="p-4">
        <div className="relative aspect-video rounded-xl bg-muted">
          <Skeleton className="absolute inset-0 rounded-xl" />
        </div>
      </div>
      <CardHeader>
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </CardHeader>

      <CardContent>
        <Skeleton className="h-5 w-16" />
      </CardContent>

      <CardFooter>
        <Skeleton className="h-9 w-24" />
      </CardFooter>
    </Card>
  );
}
