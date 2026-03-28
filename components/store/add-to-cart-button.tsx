"use client";

import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toaster";

interface AddToCartButtonProps {
  productId: string;
}

export function AddToCartButton({ productId }: AddToCartButtonProps) {
  const { push } = useToast();

  const onAdd = () => {
    const raw = window.localStorage.getItem("selrt-cart");
    const parsed: Array<{ productId: string; quantity: number }> = raw ? JSON.parse(raw) : [];
    const existing = parsed.find((item) => item.productId === productId);
    const next = existing
      ? parsed.map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
        )
      : [...parsed, { productId, quantity: 1 }];
    window.localStorage.setItem("selrt-cart", JSON.stringify(next));
    push("Added to cart");
  };

  return (
    <Button className="mt-4 w-full" onClick={onAdd}>
      Add to Cart
    </Button>
  );
}
