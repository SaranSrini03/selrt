"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toaster";

interface RazorpayOrderResponse {
  id: string;
  amount: number;
  currency: string;
}

export default function CheckoutPage() {
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState(1999);
  const { push } = useToast();
  const router = useRouter();

  const payNow = async () => {
    const response = await fetch("/api/orders/create-razorpay", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount }),
    });
    if (!response.ok) {
      push("Payment init failed");
      return;
    }
    const order = (await response.json()) as RazorpayOrderResponse;
    push(`Order created: ${order.id}`);
    router.push("/checkout/success");
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="font-display text-3xl">Checkout</h1>
      <div className="mt-5 space-y-3">
        <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" />
        <Input value={amount} onChange={(e) => setAmount(Number(e.target.value))} type="number" />
        <Button onClick={payNow}>Pay with Razorpay</Button>
      </div>
    </div>
  );
}
