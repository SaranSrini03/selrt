import Link from "next/link";

const shopLinks = [
  { href: "/shop", label: "All art" },
  { href: "/limited-drops", label: "Limited drops" },
  { href: "/commission", label: "Commissions" },
  { href: "/wishlist", label: "Wishlist" },
];

const supportLinks = [
  { href: "/dashboard", label: "Orders & downloads" },
  { href: "/commission", label: "Commission status" },
  { href: "/login", label: "Account" },
];

const legalLinks = [
  { href: "#", label: "Privacy" },
  { href: "#", label: "Terms" },
  { href: "#", label: "Refunds" },
];

export function Footer() {
  return (
    <footer className="mt-0 border-t border-border/40 bg-[#050505]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-heading text-sm font-semibold tracking-[0.2em] text-foreground">SELRT</p>
          <p className="mt-3 max-w-xs text-sm text-foreground/60">
            Anime-style digital art, limited drops, and custom commissions with a cyberpunk edge.
          </p>
        </div>
        <div>
          <p className="font-heading text-xs font-semibold uppercase tracking-widest text-secondary">Shop</p>
          <ul className="mt-4 space-y-2 text-sm text-foreground/70">
            {shopLinks.map((l) => (
              <li key={l.href + l.label}>
                <Link href={l.href} className="hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-heading text-xs font-semibold uppercase tracking-widest text-secondary">Support</p>
          <ul className="mt-4 space-y-2 text-sm text-foreground/70">
            {supportLinks.map((l) => (
              <li key={l.href + l.label}>
                <Link href={l.href} className="hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-heading text-xs font-semibold uppercase tracking-widest text-secondary">Legal</p>
          <ul className="mt-4 space-y-2 text-sm text-foreground/70">
            {legalLinks.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-primary/30 bg-gradient-to-r from-accent/90 via-primary to-secondary py-3">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-center text-xs font-semibold text-[#0a0a0a] sm:flex-row sm:text-left">
          <p>2026 Selrt. All rights reserved.</p>
          <p className="opacity-90">Razorpay · UPI · Cards</p>
        </div>
      </div>
    </footer>
  );
}
