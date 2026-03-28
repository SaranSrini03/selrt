import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";

interface CreateOrderBody {
  amount: number;
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as CreateOrderBody;
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    return NextResponse.json({ error: "Razorpay keys not configured" }, { status: 500 });
  }

  const client = new Razorpay({ key_id: keyId, key_secret: keySecret });
  const order = await client.orders.create({
    amount: Math.round(body.amount * 100),
    currency: "INR",
    receipt: `selrt_${Date.now()}`,
  });
  return NextResponse.json(order);
}
