export type ArtCategory = "portrait" | "couple" | "custom" | "limited-drop";

export interface Product {
  id: string;
  slug: string;
  title: string;
  category: ArtCategory;
  description: string;
  priceInr: number;
  image: string;
  gallery: string[];
  featured: boolean;
  limited: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface CommissionFormPayload {
  email: string;
  style: "cinematic" | "neon" | "soft";
  background: "simple" | "detailed";
  characters: number;
  notes: string;
  referenceImageUrl?: string;
}
