import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    previewUrl:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
  });
}
