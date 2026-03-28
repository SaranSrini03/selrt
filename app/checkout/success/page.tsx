import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function OrderSuccessPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <h1 className="font-display text-4xl text-gradient">Order Successful</h1>
      <p className="mt-3 text-foreground/80">Your digital artwork is now linked to your dashboard downloads.</p>
      <Link href="/dashboard">
        <Button className="mt-5">Go to Dashboard</Button>
      </Link>
    </div>
  );
}
