import { createFileRoute } from "@tanstack/react-router";
import { Backpack, Coffee, Shirt, Sparkles } from "lucide-react";
import { useState } from "react";

import { PageHeader } from "@/components/common/PageHeader";
import { DEMO_TODAY, student, timetable, type Weekday } from "@/data/demo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/jadual")({
  head: () => ({
    meta: [
      { title: "Jadual Waktu — SekolahKu" },
      { name: "description", content: "Jadual mata pelajaran mingguan mengikut hari, berserta pakaian dan barang yang perlu dibawa." },
      { property: "og:title", content: "Jadual Waktu — SekolahKu" },
      { property: "og:description", content: "Jadual mata pelajaran mingguan mengikut hari." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TimetablePage,
});

const keys: Weekday[] = ["isnin", "selasa", "rabu", "khamis", "jumaat"];
const todayKey = keys[new Date(`${DEMO_TODAY}T00:00:00`).getDay() - 1] ?? "isnin";

function TimetablePage() {
  const [day, setDay] = useState<Weekday>(todayKey);
  const plan = timetable.find((d) => d.key === day)!;

  return (
    <>
      <PageHeader
        eyebrow={`${student.year} · ${student.className}`}
        title="Jadual Waktu"
        description="Pilih hari untuk melihat mata pelajaran, guru, pakaian dan barang yang perlu dibawa."
      />

      <div role="tablist" aria-label="Hari" className="mb-6 grid grid-cols-5 gap-1 rounded-2xl border bg-card p-1 shadow-soft">
        {timetable.map((d) => {
          const on = d.key === day;
          return (
            <button
              key={d.key}
              role="tab"
              aria-selected={on}
              type="button"
              onClick={() => setDay(d.key)}
              className={cn(
                "relative rounded-xl px-1 py-2.5 text-sm font-semibold transition-colors",
                on ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              <span className="hidden sm:inline">{d.label}</span>
              <span className="sm:hidden">{d.label.slice(0, 3)}</span>
              {d.key === todayKey && (
                <span className={cn("absolute right-1.5 top-1.5 size-1.5 rounded-full", on ? "bg-primary-foreground" : "bg-primary")} aria-label="Hari ini" />
              )}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="surface p-2 sm:p-3 lg:col-span-2" aria-label={`Jadual ${plan.label}`}>
          <ol className="flex flex-col">
            {plan.periods.map((p) => {
              const isBreak = p.kind === "rehat";
              const isActivity = p.kind === "aktiviti";
              return (
                <li
                  key={p.start + p.subject}
                  className={cn(
                    "flex items-center gap-4 rounded-xl px-3 py-3.5 sm:px-4",
                    isBreak && "bg-muted",
                  )}
                >
                  <div className="w-20 shrink-0 text-sm tabular-nums">
                    <p className="font-semibold text-foreground">{p.start}</p>
                    <p className="text-xs text-muted-foreground">{p.end}</p>
                  </div>
                  <span
                    className={cn(
                      "h-10 w-1 shrink-0 rounded-full",
                      isBreak ? "bg-border" : isActivity ? "bg-tone-program-fg/60" : "bg-primary",
                    )}
                  />
                  <div className="min-w-0 flex-1">
                    <p className={cn("flex items-center gap-2 font-semibold", isBreak ? "text-muted-foreground" : "text-foreground")}>
                      {isBreak && <Coffee className="size-4" />}
                      {isActivity && <Sparkles className="size-4 text-tone-program-fg" />}
                      {p.subject}
                    </p>
                    {p.teacher && <p className="truncate text-sm text-muted-foreground">{p.teacher}</p>}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <aside className="flex flex-col gap-4">
          <div className="surface p-5">
            <p className="flex items-center gap-2 text-sm font-semibold text-primary-deep">
              <Shirt className="size-4" /> Pakaian hari {plan.label}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-foreground">{plan.uniform}</p>
          </div>
          <div className="surface p-5">
            <p className="flex items-center gap-2 text-sm font-semibold text-primary-deep">
              <Backpack className="size-4" /> Barang untuk dibawa
            </p>
            <ul className="mt-3 flex flex-col gap-2">
              {plan.bring.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-foreground">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <p className="px-1 text-xs text-muted-foreground">
            Jadual ini adalah contoh rekaan. Jadual sebenar akan dikemas kini oleh guru kelas.
          </p>
        </aside>
      </div>
    </>
  );
}
