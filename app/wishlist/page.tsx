import { Card } from "@/components/ui/card";
import { products } from "@/lib/data";

export default function WishlistPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="font-display text-3xl">Wishlist</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {products.slice(0, 2).map((product) => (
          <Card key={product.id}>
            <p>{product.title}</p>
            <p className="text-sm text-foreground/70">INR {product.priceInr}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
