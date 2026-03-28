import { Product, Testimonial } from "@/lib/types";

export const products: Product[] = [
  {
    id: "p1",
    slug: "void-samurai",
    title: "Void Samurai",
    category: "portrait",
    description: "A lone samurai in neon rain, rendered in cinematic anime style.",
    priceInr: 2499,
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    ],
    featured: true,
    limited: false,
  },
  {
    id: "p2",
    slug: "starlit-couple",
    title: "Starlit Couple",
    category: "couple",
    description: "Custom couple portrait with soft bloom and futuristic skyline.",
    priceInr: 3999,
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=1200&q=80",
    ],
    featured: true,
    limited: true,
  },
  {
    id: "p3",
    slug: "custom-avatar",
    title: "Custom Avatar Commission",
    category: "custom",
    description: "Turn any photo into polished anime art with artist-tailored styling.",
    priceInr: 1999,
    image:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1515634928627-2a4e0dae3ddf?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=80",
    ],
    featured: false,
    limited: false,
  },
  {
    id: "p4",
    slug: "neon-alley",
    title: "Neon Alley",
    category: "portrait",
    description: "Rain-slick streets and holographic signage in pure anime noir.",
    priceInr: 2799,
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=1200&q=80",
    ],
    featured: true,
    limited: false,
  },
  {
    id: "p5",
    slug: "sakura-dream",
    title: "Sakura Dream",
    category: "portrait",
    description: "Soft pastel portrait with cherry blossom particles.",
    priceInr: 2299,
    image:
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1615529182904-148148c55df2?auto=format&fit=crop&w=1200&q=80",
    ],
    featured: false,
    limited: false,
  },
  {
    id: "p6",
    slug: "mecha-pilot",
    title: "Mecha Pilot",
    category: "custom",
    description: "Cockpit glow and mecha silhouette; perfect for a battle station setup.",
    priceInr: 3199,
    image:
      "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=1200&q=80",
    ],
    featured: true,
    limited: true,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Ananya S.",
    quote: "The artwork looked like it came straight from an anime opening scene.",
  },
  {
    id: "t2",
    name: "Rohan M.",
    quote: "Fast delivery, insane detail, and the custom request matched my idea.",
  },
  {
    id: "t3",
    name: "Priya K.",
    quote: "The glow, colors, and emotion feel premium.",
  },
];

export const artistStory = {
  title: "From sketchbook nights to neon worlds",
  description:
    "Selrt started with fan art posted after midnight. Over time, those sketches became high-detail anime commissions for clients who wanted identity, emotion, and story in one frame.",
};

export interface LandingCollection {
  id: string;
  label: string;
  image: string;
  href: string;
}

export const landingCollections: LandingCollection[] = [
  {
    id: "anime",
    label: "Anime",
    image:
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=400&q=80",
    href: "/shop",
  },
  {
    id: "cyber",
    label: "Cyber",
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=400&q=80",
    href: "/shop",
  },
  {
    id: "couples",
    label: "Couples",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=400&q=80",
    href: "/shop",
  },
  {
    id: "landscapes",
    label: "Worlds",
    image:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=400&q=80",
    href: "/shop",
  },
  {
    id: "limited",
    label: "Drops",
    image:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=400&q=80",
    href: "/limited-drops",
  },
  {
    id: "custom",
    label: "Custom",
    image:
      "https://images.unsplash.com/photo-1515634928627-2a4e0dae3ddf?auto=format&fit=crop&w=400&q=80",
    href: "/commission",
  },
];

export const heroMarqueeImages: string[] = [
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1615529182904-148148c55df2?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?auto=format&fit=crop&w=600&q=80",
];

export interface DesignYourOwnCard {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  image: string;
  highlight?: boolean;
}

export const designYourOwnCards: DesignYourOwnCard[] = [
  {
    id: "digital",
    title: "Digital print",
    subtitle: "High-res download",
    href: "/shop",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "framed",
    title: "Framed look",
    subtitle: "Mockup presets",
    href: "/shop",
    image:
      "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "wall",
    title: "Wall hero",
    subtitle: "Room scenes",
    href: "/shop",
    image:
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "ai",
    title: "AI anime preview",
    subtitle: "Transform your photos",
    href: "/commission",
    image:
      "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=800&q=80",
    highlight: true,
  },
  {
    id: "commission",
    title: "Full commission",
    subtitle: "One-of-one art",
    href: "/commission",
    image:
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "drops",
    title: "Limited drops",
    subtitle: "Exclusive licenses",
    href: "/limited-drops",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
  },
];

export const whyChooseItems = [
  {
    id: "quality",
    title: "Premium quality",
    body: "Print-ready files and color-calibrated anime rendering.",
  },
  {
    id: "secure",
    title: "Secure checkout",
    body: "Encrypted payments with Razorpay and instant receipts.",
  },
  {
    id: "global",
    title: "Global delivery",
    body: "Digital art worldwide; no shipping wait for downloads.",
  },
  {
    id: "support",
    title: "Artist-led support",
    body: "Direct updates on commissions and revisions.",
  },
];

export interface ReviewCard {
  id: string;
  name: string;
  rating: number;
  quote: string;
  image: string;
}

export const verifiedReviews: ReviewCard[] = [
  {
    id: "r1",
    name: "Ananya S.",
    rating: 5,
    quote: "Looks like a frame from an anime opening. The RGB desk mockup sold me.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "r2",
    name: "Rohan M.",
    rating: 5,
    quote: "Commission matched my brief exactly. Fast turnaround.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "r3",
    name: "Priya K.",
    rating: 5,
    quote: "Neon palette is insane. Already ordered a second piece.",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "r4",
    name: "Vikram T.",
    rating: 4,
    quote: "Clean files, easy download from the dashboard.",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
  },
];
