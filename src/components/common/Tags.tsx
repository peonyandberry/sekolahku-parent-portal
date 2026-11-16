import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export const toneVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
  {
    variants: {
      tone: {
        sekolah: "bg-tone-school text-tone-school-fg",
        cuti: "bg-tone-holiday text-tone-holiday-fg",
        peperiksaan: "bg-tone-exam text-tone-exam-fg",
        program: "bg-tone-program text-tone-program-fg",
        neutral: "bg-secondary text-secondary-foreground",
        important: "bg-tone-exam text-tone-exam-fg",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
);

export type Tone = NonNullable<VariantProps<typeof toneVariants>["tone"]>;

export function Tag({ tone, children, className }: { tone?: Tone; children: ReactNode; className?: string }) {
  return <span className={cn(toneVariants({ tone }), className)}>{children}</span>;
}

export const toneDot: Record<string, string> = {
  sekolah: "bg-tone-school-fg",
  cuti: "bg-tone-holiday-fg",
  peperiksaan: "bg-tone-exam-fg",
  program: "bg-tone-program-fg",
};
