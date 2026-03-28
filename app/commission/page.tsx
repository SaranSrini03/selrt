"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { calcCommissionPrice } from "@/lib/pricing";
import { useToast } from "@/components/ui/toaster";

const styleMap = {
  cinematic: 1.2,
  neon: 1.4,
  soft: 1,
} as const;

export default function CommissionPage() {
  const [style, setStyle] = useState<keyof typeof styleMap>("cinematic");
  const [background, setBackground] = useState("simple");
  const [characters, setCharacters] = useState(1);
  const [notes, setNotes] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const { push } = useToast();

  const price = useMemo(
    () =>
      calcCommissionPrice({
        characters,
        detailedBackground: background === "detailed",
        styleMultiplier: styleMap[style],
      }),
    [characters, background, style],
  );

  const runAiPreview = async (file: File) => {
    const formData = new FormData();
    formData.append("image", file);
    const response = await fetch("/api/ai-preview", { method: "POST", body: formData });
    if (!response.ok) {
      push("Preview generation failed");
      return;
    }
    const data = (await response.json()) as { previewUrl: string };
    setPreviewUrl(data.previewUrl);
  };

  return (
    <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 md:grid-cols-2">
      <div className="glass rounded-2xl p-5">
        <h1 className="font-display text-3xl">Commission Request</h1>
        <div className="mt-4 space-y-3">
          <Input placeholder="Your email" type="email" />
          <select className="h-10 w-full rounded-xl border border-border bg-muted px-3 text-sm" value={style} onChange={(e) => setStyle(e.target.value as keyof typeof styleMap)}>
            <option value="cinematic">Cinematic</option>
            <option value="neon">Neon</option>
            <option value="soft">Soft</option>
          </select>
          <select className="h-10 w-full rounded-xl border border-border bg-muted px-3 text-sm" value={background} onChange={(e) => setBackground(e.target.value)}>
            <option value="simple">Simple background</option>
            <option value="detailed">Detailed background</option>
          </select>
          <Input type="number" min={1} max={4} value={characters} onChange={(e) => setCharacters(Number(e.target.value))} />
          <Textarea placeholder="Describe mood, pose, colors, outfit." value={notes} onChange={(e) => setNotes(e.target.value)} />
          <Input type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && runAiPreview(e.target.files[0])} />
          <p className="text-sm text-secondary">Dynamic estimate: INR {price}</p>
          <Button onClick={() => push("Commission submitted")}>Submit request</Button>
        </div>
      </div>
      <div className="glass rounded-2xl p-5">
        <h2 className="font-display text-xl">AI preview (mock)</h2>
        {previewUrl ? (
          <div className="relative mt-4 h-96 overflow-hidden rounded-xl">
            <Image src={previewUrl} alt="AI preview" fill className="object-cover opacity-85" />
            <div className="absolute inset-0 grid place-items-center text-lg font-semibold text-white/60">SELRT PREVIEW</div>
          </div>
        ) : (
          <p className="mt-4 text-sm text-foreground/70">Upload a reference photo to generate preview with watermark protection.</p>
        )}
        <p className="mt-4 text-xs text-foreground/60">{notes.length} characters in description</p>
      </div>
    </div>
  );
}
