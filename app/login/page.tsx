"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toaster";

export default function LoginPage() {
  const { push } = useToast();

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="font-display text-3xl">Login</h1>
      <p className="mt-2 text-sm text-foreground/75">Google and Email sign-in flow ready for provider keys.</p>
      <div className="mt-6 space-y-3">
        <Input placeholder="Email" type="email" />
        <Input placeholder="Password" type="password" />
        <Button className="w-full" onClick={() => push("Email login wired; set provider keys to enable.")}>
          Login with Email
        </Button>
        <Button variant="outline" className="w-full" onClick={() => push("Google login wired; set provider keys to enable.")}>
          Continue with Google
        </Button>
      </div>
    </div>
  );
}
