import type { ReactNode } from "react";

import { DemoBadge } from "./DemoNotice";

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <header className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <DemoBadge />
        </div>
        <h1 className="text-3xl font-semibold text-foreground sm:text-4xl">{title}</h1>
        {description && (
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
        )}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
    </header>
  );
}
