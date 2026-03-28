import Link from "next/link";
import { Search, ShoppingCart, User } from "lucide-react";

const navLinks = [
  { href: "/shop", label: "Shop all" },
  { href: "/shop", label: "Collections" },
  { href: "/shop", label: "Best sellers" },
  { href: "/commission", label: "Custom art" },
  { href: "/#about", label: "About" },
];

export function Navbar() {
  return (
    <header className="header-glass sticky top-0 z-50">
      <nav className="mx-auto max-w-7xl px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/"
            className="font-heading shrink-0 text-lg font-semibold tracking-[0.2em] text-foreground"
          >
            SELRT
          </Link>

          <div className="hidden items-center justify-center gap-8 text-[11px] font-medium uppercase tracking-[0.18em] text-foreground/75 md:flex">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="transition-colors hover:text-secondary"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <Link
              href="/shop"
              aria-label="Search shop"
              className="grid size-10 place-items-center rounded-lg text-foreground/80 transition-colors hover:bg-muted hover:text-secondary"
            >
              <Search className="size-5" />
            </Link>
            <Link
              href="/login"
              aria-label="Account"
              className="grid size-10 place-items-center rounded-lg text-foreground/80 transition-colors hover:bg-muted hover:text-secondary"
            >
              <User className="size-5" />
            </Link>
            <Link
              href="/cart"
              aria-label="Cart"
              className="grid size-10 place-items-center rounded-lg text-foreground/80 transition-colors hover:bg-muted hover:text-secondary"
            >
              <ShoppingCart className="size-5" />
            </Link>
          </div>
        </div>

        <div className="mt-3 flex gap-5 overflow-x-auto pb-1 text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/65 md:hidden">
          {navLinks.map((item) => (
            <Link key={item.label} href={item.href} className="whitespace-nowrap hover:text-secondary">
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
