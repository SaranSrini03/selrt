"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toaster";

export default function AdminPage() {
  const [title, setTitle] = useState("");
  const [priceInr, setPriceInr] = useState(0);
  const [description, setDescription] = useState("");
  const { push } = useToast();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display text-3xl">Admin Panel</h1>
      <div className="mt-5 space-y-3">
        <Input placeholder="Artwork title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <Input type="number" placeholder="Price in INR" value={priceInr} onChange={(e) => setPriceInr(Number(e.target.value))} />
        <Textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <Button onClick={() => push(`Saved: ${title || "Untitled artwork"}`)}>Upload / Save artwork</Button>
      </div>
    </div>
  );
}
