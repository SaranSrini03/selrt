import Image from "next/image";
import { notFound } from "next/navigation";
import { products } from "@/lib/data";
import { AddToCartButton } from "@/components/store/add-to-cart-button";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-2">
      <div>
        <div className="relative h-96 overflow-hidden rounded-2xl">
          <Image src={product.image} alt={product.title} fill className="object-cover" />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {product.gallery.map((image) => (
            <div key={image} className="relative h-32 overflow-hidden rounded-xl">
              <Image src={image} alt={product.title} fill className="object-cover" />
            </div>
          ))}
        </div>
      </div>
      <div className="glass rounded-2xl p-6">
        <h1 className="font-display text-3xl">{product.title}</h1>
        <p className="mt-2 text-foreground/80">{product.description}</p>
        <p className="mt-4 text-xl font-semibold">INR {product.priceInr}</p>
        <AddToCartButton productId={product.id} />
        <p className="mt-4 text-sm text-secondary">
          Need your own version? Use &quot;Order custom version&quot; in Commission.
        </p>
      </div>
    </div>
  );
}
