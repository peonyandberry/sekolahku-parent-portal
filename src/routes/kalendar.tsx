import { createFileRoute } from "@tanstack/react-router";
import {
  addDays,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  isWeekend,
  parseISO,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";

import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/Section";
import { Tag, toneDot } from "@/components/common/Tags";
import { Button } from "@/components/ui/button";
import {
  DEMO_TODAY,
  calendarEntries,
  calendarMonths,
  calendarTypeLabel,
  type CalendarType,
} from "@/data/demo";
import { entriesOn, fmtDate } from "@/lib/school";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/kalendar")({
  head: () => ({
    meta: [
      { title: "Kalendar Sekolah — SekolahKu" },
      { name: "description", content: "Hari persekolahan, cuti, peperiksaan dan program sekolah dalam satu kalendar." },
      { property: "og:title", content: "Kalendar Sekolah — SekolahKu" },
      { property: "og:description", content: "Hari persekolahan, cuti, peperiksaan dan program sekolah dalam satu kalendar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CalendarPage,
});

const types: CalendarType[] = ["cuti", "peperiksaan", "program"];
const weekdayHeads = ["Isn", "Sel", "Rab", "Kha", "Jum", "Sab", "Ahd"];

function dayKind(iso: string, active: CalendarType[]) {
  const list = entriesOn(calendarEntries, iso).filter((e) => active.includes(e.type));
  const isHoliday = entriesOn(calendarEntries, iso).some((e) => e.type === "cuti");
  const weekend = isWeekend(parseISO(iso));
  const school = !weekend && !isHoliday;
  return { list, school, weekend };
}

function CalendarPage() {
  const [monthIdx, setMonthIdx] = useState(calendarMonths.indexOf(DEMO_TODAY.slice(0, 7)));
  const [active, setActive] = useState<CalendarType[]>(types);
  const [selected, setSelected] = useState<string>(DEMO_TODAY);

  const month = parseISO(`${calendarMonths[monthIdx]}-01`);
  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(month), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(month), { weekStartsOn: 1 });
    const out: Date[] = [];
    for (let d = start; d <= end; d = addDays(d, 1)) out.push(d);
    return out;
  }, [month]);

  const monthKey = calendarMonths[monthIdx] ?? DEMO_TODAY.slice(0, 7);
  const monthEntries = calendarEntries.filter(
    (e) =>
      active.includes(e.type) &&
      e.start.slice(0, 7) <= monthKey &&
      (e.end ?? e.start).slice(0, 7) >= monthKey,
  );
  const schoolDays = days.filter((d) => isSameMonth(d, month) && dayKind(format(d, "yyyy-MM-dd"), types).school).length;
  const selectedInfo = dayKind(selected, types);

  const toggle = (t: CalendarType) =>
    setActive((a) => (a.includes(t) ? a.filter((x) => x !== t) : [...a, t]));

  return (
    <>
      <PageHeader
        eyebrow="Takwim 2026"
        title="Kalendar Sekolah"
        description="Lihat hari persekolahan, cuti, peperiksaan dan program sekolah. Tekan pada tarikh untuk butiran."
      />

      <div className="mb-5 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm text-muted-foreground">Tunjukkan:</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1.5 text-xs font-semibold text-tone-school-fg">
          <span className={cn("size-2 rounded-full", toneDot["sekolah"])} />
          {calendarTypeLabel.sekolah}
        </span>
        {types.map((t) => {
          const on = active.includes(t);
          return (
            <button
              key={t}
              type="button"
              onClick={() => toggle(t)}
              aria-pressed={on}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                on ? "bg-card text-foreground" : "bg-transparent text-muted-foreground line-through opacity-60",
              )}
            >
              <span className={cn("size-2 rounded-full", toneDot[t])} />
              {calendarTypeLabel[t]}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="surface p-4 sm:p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold capitalize text-foreground">{fmtDate(format(month, "yyyy-MM-dd"), "MMMM yyyy")}</h2>
              <p className="text-xs text-muted-foreground">{schoolDays} hari persekolahan</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" aria-label="Bulan sebelumnya" disabled={monthIdx === 0} onClick={() => setMonthIdx((i) => i - 1)}>
                <ChevronLeft />
              </Button>
              <Button variant="outline" size="icon" aria-label="Bulan berikutnya" disabled={monthIdx === calendarMonths.length - 1} onClick={() => setMonthIdx((i) => i + 1)}>
                <ChevronRight />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
            {weekdayHeads.map((d) => (
              <div key={d} className="pb-2 text-center text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {d}
              </div>
            ))}
            {days.map((d) => {
              const iso = format(d, "yyyy-MM-dd");
              const inMonth = isSameMonth(d, month);
              const { list, school, weekend } = dayKind(iso, active);
              const holiday = list.some((e) => e.type === "cuti");
              const exam = list.some((e) => e.type === "peperiksaan");
              const isToday = iso === DEMO_TODAY;
              const isSel = iso === selected;
              return (
                <button
                  key={iso}
                  type="button"
                  onClick={() => setSelected(iso)}
                  disabled={!inMonth}
                  className={cn(
                    "relative flex aspect-square flex-col items-center justify-start rounded-lg p-1 text-sm transition-colors sm:aspect-[1.1] sm:items-start sm:p-2",
                    !inMonth && "invisible",
                    weekend && !holiday && "text-muted-foreground",
                    school && !exam && "bg-tone-school/50",
                    holiday && "bg-tone-holiday",
                    exam && "bg-tone-exam",
                    isSel ? "ring-2 ring-primary" : "hover:ring-1 hover:ring-border",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-7 place-items-center rounded-full font-medium",
                      isToday && "bg-primary text-primary-foreground",
                    )}
                  >
                    {format(d, "d")}
                  </span>
                  <span className="mt-auto flex gap-0.5 sm:mt-1">
                    {list.map((e) => (
                      <span key={e.id} className={cn("size-1.5 rounded-full", toneDot[e.type])} />
                    ))}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <aside className="flex flex-col gap-6">
          <section className="surface p-5">
            <p className="eyebrow mb-1">Tarikh dipilih</p>
            <p className="font-display text-xl font-semibold text-foreground">{fmtDate(selected, "EEEE, d MMMM yyyy")}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {selectedInfo.school ? (
                <Tag tone="sekolah">Hari Persekolahan</Tag>
              ) : selectedInfo.weekend ? (
                <Tag>Hujung Minggu</Tag>
              ) : null}
              {selectedInfo.list.map((e) => (
                <Tag key={e.id} tone={e.type}>{e.title}</Tag>
              ))}
            </div>
          </section>

          <section className="surface p-5">
            <h2 className="mb-3 font-sans text-base font-semibold text-foreground">Senarai bulan ini</h2>
            {monthEntries.length === 0 ? (
              <EmptyState title="Tiada acara" hint="Cuba tunjukkan kategori lain." />
            ) : (
              <ul className="flex flex-col gap-3">
                {monthEntries.map((e) => (
                  <li key={e.id}>
                    <button
                      type="button"
                      onClick={() => setSelected(e.start.slice(0, 7) === monthKey ? e.start : `${monthKey}-01`)}
                      className="flex w-full items-start gap-3 rounded-lg text-left"
                    >
                      <span className={cn("mt-1.5 size-2.5 shrink-0 rounded-full", toneDot[e.type])} />
                      <span>
                        <span className="block text-sm font-semibold text-foreground">{e.title}</span>
                        <span className="text-xs text-muted-foreground">
                          {fmtDate(e.start, "d MMM")}
                          {e.end && ` – ${fmtDate(e.end, "d MMM yyyy")}`}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </aside>
      </div>
    </>
  );
}
