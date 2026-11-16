import { Link } from "@tanstack/react-router";
import { ChevronRight, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import type { NavItem } from "@/components/layout/nav";
import { cn } from "@/lib/utils";

/** Card section with a title row and optional "view all" link. */
export function Section({
  title,
  icon: Icon,
  link,
  linkLabel = "Lihat semua",
  children,
  className,
}: {
  title: string;
  icon?: LucideIcon;
  link?: NavItem["to"];
  linkLabel?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("surface p-5 sm:p-6", className)}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2.5 font-sans text-base font-semibold text-foreground">
          {Icon && (
            <span className="grid size-8 place-items-center rounded-lg bg-primary-soft text-primary">
              <Icon className="size-4" />
            </span>
          )}
          {title}
        </h2>
        {link && (
          <Link
            to={link}
            className="inline-flex items-center gap-0.5 text-sm font-medium text-primary hover:text-primary-deep"
          >
            {linkLabel}
            <ChevronRight className="size-4" />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

export function EmptyState({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="rounded-xl border border-dashed bg-muted/50 px-6 py-10 text-center">
      <p className="font-medium text-foreground">{title}</p>
      {hint && <p className="mt-1 text-sm text-muted-foreground">{hint}</p>}
    </div>
  );
}
