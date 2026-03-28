"use client";

import useSWR from "swr";
import { Product } from "@/lib/types";

async function fetchProducts(url: string): Promise<Product[]> {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error("Failed to load products");
  }
  return (await response.json()) as Product[];
}

export function useProducts() {
  return useSWR<Product[]>("/api/products", fetchProducts);
}
