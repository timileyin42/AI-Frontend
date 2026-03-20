import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-xl bg-brand-surface p-5 shadow-ambient ring-1 ring-slate-200/50",
        className
      )}
      {...props}
    />
  );
}
