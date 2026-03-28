"use client";

import { useEffect, useMemo, useState } from "react";
import { CartItem, Product } from "@/lib/types";

const STORAGE_KEY = "selrt-cart";

export function useCart(products: Product[]) {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") {
      return [];
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const enriched = useMemo(
    () =>
      items.map((item) => ({
        ...item,
        product: products.find((product) => product.id === item.productId),
      })),
    [items, products],
  );

  const total = useMemo(
    () =>
      enriched.reduce(
        (sum, item) => sum + (item.product?.priceInr ?? 0) * item.quantity,
        0,
      ),
    [enriched],
  );

  const add = (productId: string) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { productId, quantity: 1 }];
    });
  };

  const updateQty = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.productId === productId ? { ...item, quantity } : item)),
    );
  };

  return { items: enriched, total, add, updateQty };
}
