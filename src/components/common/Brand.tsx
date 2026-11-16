import { GraduationCap } from "lucide-react";

import { school } from "@/data/demo";
import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-soft",
        className,
      )}
    >
      <GraduationCap className="size-5" strokeWidth={2.2} />
    </span>
  );
}

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <BrandMark />
      {!compact && (
        <div className="min-w-0 leading-tight">
          <p className="font-display text-lg font-semibold text-foreground">SekolahKu</p>
          <p className="truncate text-xs text-muted-foreground">{school.shortName}</p>
        </div>
      )}
    </div>
  );
}
