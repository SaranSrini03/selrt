import { TextareaHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "min-h-24 w-full rounded-xl border border-border bg-muted px-3 py-2 text-sm outline-none ring-primary/40 focus:ring-2",
      className,
    )}
    {...props}
  />
));

Textarea.displayName = "Textarea";
