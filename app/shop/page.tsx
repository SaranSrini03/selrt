"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useProducts } from "@/hooks/use-products";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function ShopPage() {
  const { data = [] } = useProducts();
  const [query, setQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState(10000);
  const [category, setCategory] = useState("all");

  const filtered = useMemo(
    () =>
      data.filter(
        (product) =>
          product.title.toLowerCase().includes(query.toLowerCase()) &&
          product.priceInr <= maxPrice &&
          (category === "all" || product.category === category),
      ),
    [data, query, maxPrice, category],
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-display text-3xl">Shop</h1>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <Input placeholder="Search artwork" value={query} onChange={(e) => setQuery(e.target.value)} />
        <Input type="number" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} />
        <select className="h-10 rounded-xl border border-border bg-muted px-3 text-sm" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All categories</option>
          <option value="portrait">Portrait</option>
          <option value="couple">Couple art</option>
          <option value="custom">Custom</option>
          <option value="limited-drop">Limited drops</option>
        </select>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <Card key={product.id} className="group overflow-hidden">
            <div className="relative h-52">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <p className="mt-3 font-medium">{product.title}</p>
            <p className="text-sm text-foreground/70">INR {product.priceInr}</p>
            <Link href={`/shop/${product.slug}`} className="mt-2 inline-block text-sm text-secondary">
              Quick view
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
