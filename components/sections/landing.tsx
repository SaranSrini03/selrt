"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Star, Truck, Shield, Headphones, Palette } from "lucide-react";
import {
  products,
  artistStory,
  heroMarqueeImages,
  landingCollections,
  designYourOwnCards,
  whyChooseItems,
  verifiedReviews,
} from "@/lib/data";
import { Card } from "@/components/ui/card";

const sectionReveal = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const iconMap = {
  quality: Palette,
  secure: Shield,
  global: Truck,
  support: Headphones,
} as const;

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 text-secondary">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`size-3.5 ${i < count ? "fill-secondary text-secondary" : "fill-transparent text-foreground/25"}`}
        />
      ))}
    </div>
  );
}

export function Landing() {
  const bestSelling = products.filter((p) => p.featured);
  const trending = [...products].sort((a, b) => b.priceInr - a.priceInr);

  return (
    <div className="pb-8">
      <section className="border-b border-border/30 pt-6">
        <div className="marquee-mask mx-auto max-w-[100vw] overflow-hidden">
          <div className="marquee-track pr-4">
            {[...heroMarqueeImages, ...heroMarqueeImages].map((src, i) => (
              <div
                key={`${src}-${i}`}
                className="relative mx-2 h-36 w-56 shrink-0 overflow-hidden rounded-xl border border-border/50 sm:h-44 sm:w-72"
              >
                <Image src={src} alt="" fill className="object-cover" sizes="(max-width: 640px) 224px, 288px" />
              </div>
            ))}
          </div>
        </div>

        <motion.div
          className="mx-auto max-w-5xl px-4 py-12 text-center"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.35em] text-secondary">
            Independent artist · Digital & commissions
          </p>
          <h1 className="font-heading text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl">
            THE MOST AUTHENTIC{" "}
            <span className="text-gradient">ANIME ART</span> EVER
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-sm text-foreground/65 sm:text-base">
            Wall-ready aesthetics, RGB desk energy, and pieces that feel stolen from another universe.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/shop"
              className="inline-flex h-11 items-center rounded-full bg-primary px-8 text-sm font-semibold text-white transition hover:brightness-110"
            >
              Shop now
            </Link>
            <Link
              href="/commission"
              className="inline-flex h-11 items-center rounded-full border border-secondary/50 bg-transparent px-8 text-sm font-semibold text-foreground transition hover:border-secondary hover:text-secondary"
            >
              Commission me
            </Link>
          </div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={sectionReveal}
        >
          <h2 className="font-heading text-center text-xs font-semibold uppercase tracking-[0.28em] text-primary">
            Shop by collection
          </h2>
          <div className="mt-8 flex gap-6 overflow-x-auto pb-4 pt-2 [scrollbar-width:thin] md:justify-center">
            {landingCollections.map((c) => (
              <Link key={c.id} href={c.href} className="group flex shrink-0 flex-col items-center gap-2">
                <div className="relative size-24 overflow-hidden rounded-full border-2 border-border/60 transition duration-300 group-hover:scale-110 group-hover:border-secondary group-hover:shadow-[0_0_24px_rgba(188,19,254,0.35)] sm:size-28">
                  <Image src={c.image} alt={c.label} fill className="object-cover" sizes="112px" />
                </div>
                <span className="text-center text-[11px] font-medium uppercase tracking-widest text-foreground/70 group-hover:text-foreground">
                  {c.label}
                </span>
              </Link>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="border-y border-border/25 bg-muted/30 py-14">
        <div className="mx-auto max-w-7xl px-4">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={sectionReveal}
          >
            <h2 className="font-heading text-center text-xs font-semibold uppercase tracking-[0.28em] text-secondary">
              Design your own
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-center text-sm text-foreground/60">
              Pick a format, go custom, or try the AI anime preview on your photo.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {designYourOwnCards.map((card, index) => (
                <motion.div key={card.id} variants={sectionReveal} custom={index}>
                  <Link href={card.href} className="block h-full">
                    <Card
                      className={`group h-full overflow-hidden p-0 transition duration-300 hover:neon-glow ${
                        card.highlight ? "ring-1 ring-secondary/60" : ""
                      }`}
                    >
                      <div className="relative aspect-[16/10]">
                        <Image
                          src={card.image}
                          alt={card.title}
                          fill
                          className="object-cover transition duration-500 group-hover:scale-105"
                          sizes="(max-width: 1024px) 100vw, 33vw"
                        />
                        {card.highlight ? (
                          <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-background/80 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-secondary backdrop-blur">
                            <Sparkles className="size-3" /> AI
                          </div>
                        ) : null}
                      </div>
                      <div className="p-4">
                        <p className="font-heading text-sm font-semibold text-foreground">{card.title}</p>
                        <p className="mt-1 text-xs text-foreground/55">{card.subtitle}</p>
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14">
        <motion.div
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
        >
          <motion.h2
            variants={sectionReveal}
            className="col-span-full font-heading text-xs font-semibold uppercase tracking-[0.28em] text-primary"
          >
            Best selling
          </motion.h2>
          {bestSelling.map((product) => (
            <motion.div key={product.id} variants={sectionReveal}>
              <Link href={`/shop/${product.slug}`} className="block">
                <div className="product-card-desk glass neon-glow border border-border/40 transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_32px_rgba(15,240,252,0.15)]">
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1280px) 50vw, 25vw"
                    />
                    <div className="rgb-accent" />
                  </div>
                  <div className="relative z-10 px-4 pb-4 pt-3 text-center">
                    <p className="font-medium text-foreground">{product.title}</p>
                    <p className="mt-1 text-sm text-secondary">INR {product.priceInr}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="border-t border-border/25 bg-muted/20 py-14">
        <div className="mx-auto max-w-7xl px-4">
          <motion.div
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
          >
            <motion.h2
              variants={sectionReveal}
              className="col-span-full font-heading text-xs font-semibold uppercase tracking-[0.28em] text-secondary"
            >
              Trending now
            </motion.h2>
            {trending.map((product) => (
              <motion.div key={`t-${product.id}`} variants={sectionReveal}>
                <Link href={`/shop/${product.slug}`} className="block">
                  <div className="product-card-desk glass border border-border/40 transition duration-300 hover:neon-glow">
                    <div className="relative aspect-[4/5]">
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1280px) 33vw, 20vw"
                      />
                      <div className="rgb-accent" />
                    </div>
                    <div className="relative z-10 px-3 pb-3 pt-2 text-center">
                      <p className="text-sm font-medium text-foreground">{product.title}</p>
                      <p className="mt-0.5 text-xs text-primary">INR {product.priceInr}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={sectionReveal}
        >
          <h2 className="font-heading text-center text-xs font-semibold uppercase tracking-[0.28em] text-primary">
            From the studio wall
          </h2>
          <p className="mx-auto mt-2 text-center text-sm text-foreground/55">Community shots &amp; setups</p>
          <div className="mt-8 grid grid-cols-3 gap-1.5 sm:grid-cols-4 md:grid-cols-6 md:gap-2">
            {[...products, ...products].slice(0, 12).map((p, i) => (
              <div key={`ig-${p.id}-${i}`} className="relative aspect-square overflow-hidden rounded-lg border border-border/30">
                <Image src={p.image} alt="" fill className="object-cover" sizes="(max-width: 768px) 33vw, 16vw" />
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="border-y border-border/25 py-14">
        <div className="mx-auto max-w-7xl px-4">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={sectionReveal}
          >
            <h2 className="font-heading text-center text-xs font-semibold uppercase tracking-[0.28em] text-secondary">
              Why choose us
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {whyChooseItems.map((item) => {
                const Icon =
                  item.id in iconMap ? iconMap[item.id as keyof typeof iconMap] : Sparkles;
                return (
                  <Card key={item.id} className="text-center">
                    <div className="mx-auto mb-3 grid size-12 place-items-center rounded-full border border-primary/40 text-primary">
                      <Icon className="size-5" />
                    </div>
                    <p className="font-heading text-sm font-semibold text-foreground">{item.title}</p>
                    <p className="mt-2 text-xs text-foreground/60">{item.body}</p>
                  </Card>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={sectionReveal}
        >
          <h2 className="font-heading text-center text-xs font-semibold uppercase tracking-[0.28em] text-primary">
            Verified reviews
          </h2>
          <div className="mt-8 flex gap-4 overflow-x-auto pb-2 [scrollbar-width:thin] snap-x snap-mandatory md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-4">
            {verifiedReviews.map((r) => (
              <Card key={r.id} className="min-w-[260px] shrink-0 snap-start md:min-w-0">
                <div className="flex items-start gap-3">
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-full border border-border/50">
                    <Image src={r.image} alt="" fill className="object-cover" sizes="48px" />
                  </div>
                  <div>
                    <StarRow count={r.rating} />
                    <p className="mt-2 font-medium text-foreground">{r.name}</p>
                    <p className="mt-1 text-xs text-foreground/65">&quot;{r.quote}&quot;</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="about" className="scroll-mt-24 border-t border-border/30 bg-muted/25 py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.28em] text-secondary">My story</p>
          <h2 className="mt-4 font-heading text-2xl font-bold text-foreground sm:text-3xl">{artistStory.title}</h2>
          <p className="mt-4 text-sm leading-relaxed text-foreground/65 sm:text-base">{artistStory.description}</p>
        </div>
      </section>
    </div>
  );
}
