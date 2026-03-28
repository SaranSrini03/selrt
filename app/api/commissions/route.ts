import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

const schema = z.object({
  email: z.string().email(),
  style: z.enum(["cinematic", "neon", "soft"]),
  background: z.enum(["simple", "detailed"]),
  characters: z.number().int().min(1).max(4),
  notes: z.string().min(10),
});

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  if (smtpUser && smtpPass) {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: smtpUser, pass: smtpPass },
    });
    await transporter.sendMail({
      from: smtpUser,
      to: parsed.data.email,
      subject: "Selrt commission request received",
      text: "Your commission request is received. We will contact you shortly.",
    });
  }

  return NextResponse.json({ success: true });
}
