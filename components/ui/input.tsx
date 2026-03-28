import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "h-10 w-full rounded-xl border border-border bg-muted px-3 text-sm outline-none ring-primary/40 focus:ring-2",
      className,
    )}
    {...props}
  />
));

Input.displayName = "Input";
