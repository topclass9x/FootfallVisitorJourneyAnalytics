"use client";

import { cn } from "@/lib/utils";

interface StatProps {
  label: string;
  value: string | number;
  sub?: string;
  className?: string;
  accent?: string;
}

export function Stat({ label, value, sub, className, accent }: StatProps) {
  return (
    <div className={cn("flex flex-col gap-0.5", className)}>
      <span className="text-xs font-medium text-neutral-500 uppercase tracking-wide">
        {label}
      </span>
      <span
        className="text-2xl font-bold tracking-tight"
        style={accent ? { color: accent } : undefined}
      >
        {value}
      </span>
      {sub && <span className="text-xs text-neutral-400">{sub}</span>}
    </div>
  );
}
