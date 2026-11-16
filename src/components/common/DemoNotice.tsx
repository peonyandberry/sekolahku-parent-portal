import { FlaskConical } from "lucide-react";

import { cn } from "@/lib/utils";

/** Small pill marking content as demonstration data. */
export function DemoBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-tone-holiday-fg/20 bg-tone-holiday px-2.5 py-0.5 text-[11px] font-semibold text-tone-holiday-fg",
        className,
      )}
    >
      <FlaskConical className="size-3" />
      Data Demo
    </span>
  );
}

/** Thin banner shown across the app. */
export function DemoBanner() {
  return (
    <div className="border-b border-tone-holiday-fg/15 bg-tone-holiday px-4 py-2 text-center text-xs text-tone-holiday-fg">
      <span className="font-semibold">Paparan demonstrasi.</span> Semua nama, sekolah, tarikh dan
      markah adalah rekaan semata-mata.
    </div>
  );
}
