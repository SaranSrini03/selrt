import { Card } from "@/components/ui/card";
import { products } from "@/lib/data";

export default function LimitedDropsPage() {
  const drops = products.filter((product) => product.limited);
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="font-display text-3xl">Limited Drops</h1>
      <p className="mt-2 text-foreground/80">Exclusive anime art releases with finite licenses.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {drops.map((drop) => (
          <Card key={drop.id} className="neon-glow">
            <p className="font-medium">{drop.title}</p>
            <p className="text-sm text-foreground/70">INR {drop.priceInr}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
