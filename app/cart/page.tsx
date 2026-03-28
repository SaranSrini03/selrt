"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useProducts } from "@/hooks/use-products";
import { useCart } from "@/hooks/use-cart";

export default function CartPage() {
  const { data = [] } = useProducts();
  const { items, total, updateQty } = useCart(data);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="font-display text-3xl">Your Cart</h1>
      <div className="mt-6 space-y-3">
        {items.map((item) =>
          item.product ? (
            <div key={item.productId} className="glass flex items-center justify-between rounded-xl p-4">
              <div>
                <p>{item.product.title}</p>
                <p className="text-sm text-foreground/70">INR {item.product.priceInr}</p>
              </div>
              <input
                className="h-10 w-20 rounded-xl border border-border bg-muted px-2"
                type="number"
                min={1}
                value={item.quantity}
                onChange={(e) => updateQty(item.productId, Number(e.target.value))}
              />
            </div>
          ) : null,
        )}
      </div>
      <p className="mt-6 text-xl">Total: INR {total}</p>
      <Link href="/checkout">
        <Button className="mt-4">Proceed to Checkout</Button>
      </Link>
    </div>
  );
}
