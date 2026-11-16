import { format, parseISO } from "date-fns";
import { ms } from "date-fns/locale";

import type { CalendarEntry, FaqItem } from "@/data/demo";

/** Format an ISO date in Bahasa Melayu, e.g. "16 November 2026". */
export function fmtDate(iso: string, pattern = "d MMMM yyyy") {
  return format(parseISO(iso), pattern, { locale: ms });
}

/** Malaysian primary-school grade bands (A–E) for a score out of 100. */
export function gradeFor(score: number): "A" | "B" | "C" | "D" | "E" {
  if (score >= 80) return "A";
  if (score >= 65) return "B";
  if (score >= 50) return "C";
  if (score >= 40) return "D";
  return "E";
}

/** Case-insensitive FAQ search across question, answer and category. */
export function searchFaqs(items: FaqItem[], query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return items;
  const words = q.split(/\s+/);
  return items.filter((f) => {
    const hay = `${f.question} ${f.answer} ${f.category}`.toLowerCase();
    return words.every((w) => hay.includes(w));
  });
}

/** Calendar entries that cover a given ISO day (yyyy-MM-dd). */
export function entriesOn(entries: CalendarEntry[], day: string) {
  return entries.filter((e) => day >= e.start && day <= (e.end ?? e.start));
}
