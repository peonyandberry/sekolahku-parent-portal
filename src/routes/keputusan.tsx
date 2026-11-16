import { createFileRoute } from "@tanstack/react-router";
import { Award, CalendarCheck, MessageSquareQuote, TrendingUp } from "lucide-react";
import { useState } from "react";

import { PageHeader } from "@/components/common/PageHeader";
import { results, student } from "@/data/demo";
import { fmtDate, gradeFor } from "@/lib/school";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/keputusan")({
  head: () => ({
    meta: [
      { title: "Keputusan Akademik — SekolahKu" },
      { name: "description", content: "Markah mata pelajaran, gred, tahap penguasaan dan ulasan guru." },
      { property: "og:title", content: "Keputusan Akademik — SekolahKu" },
      { property: "og:description", content: "Markah mata pelajaran dan ulasan guru." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResultsPage,
});

function ResultsPage() {
  const [examId, setExamId] = useState(results[0]!.id);
  const exam = results.find((r) => r.id === examId)!;
  const avg = Math.round(exam.subjects.reduce((s, x) => s + x.score, 0) / exam.subjects.length);
  const countA = exam.subjects.filter((s) => gradeFor(s.score) === "A").length;

  const stats = [
    { icon: TrendingUp, label: "Purata markah", value: `${avg}%` },
    { icon: Award, label: "Bilangan gred A", value: `${countA} / ${exam.subjects.length}` },
    { icon: CalendarCheck, label: "Kehadiran", value: `${exam.attendance}%` },
  ];

  return (
    <>
      <PageHeader
        eyebrow={`${student.shortName} · ${student.className}`}
        title="Keputusan Akademik"
        description="Markah, gred dan Tahap Penguasaan (TP 1–6) bagi setiap mata pelajaran beserta ulasan guru."
      />

      <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
        {results.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setExamId(r.id)}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
              r.id === examId ? "border-primary bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:text-foreground",
            )}
          >
            {r.title}
          </button>
        ))}
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="surface flex items-center gap-4 p-5">
            <span className="grid size-11 place-items-center rounded-xl bg-primary-soft text-primary">
              <s.icon className="size-5" />
            </span>
            <div>
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="font-display text-2xl font-semibold text-foreground">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      <section className="surface mb-6 p-5 sm:p-6">
        <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-xl font-semibold text-foreground">{exam.title}</h2>
          <p className="text-xs text-muted-foreground">Dikeluarkan {fmtDate(exam.published)} · Kedudukan kelas {exam.classPosition}</p>
        </div>

        <ul className="mt-4 flex flex-col divide-y">
          {exam.subjects.map((s) => {
            const grade = gradeFor(s.score);
            return (
              <li key={s.subject} className="py-4 first:pt-0 last:pb-0">
                <div className="flex items-center gap-4">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-foreground">{s.subject}</p>
                    <p className="text-xs text-muted-foreground">{s.teacher}</p>
                  </div>
                  <span className="hidden rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground sm:inline">
                    TP {s.tp}
                  </span>
                  <div className="text-right">
                    <p className="font-display text-xl font-semibold tabular-nums text-foreground">{s.score}</p>
                  </div>
                  <span
                    className={cn(
                      "grid size-9 place-items-center rounded-lg font-display text-lg font-semibold",
                      grade === "A" ? "bg-primary text-primary-foreground" : grade === "B" ? "bg-primary-soft text-primary-deep" : "bg-tone-holiday text-tone-holiday-fg",
                    )}
                    aria-label={`Gred ${grade}`}
                  >
                    {grade}
                  </span>
                </div>
                <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${s.score}%` }} />
                </div>
                <p className="mt-2.5 flex gap-2 text-sm leading-relaxed text-muted-foreground">
                  <MessageSquareQuote className="mt-0.5 size-4 shrink-0 text-primary/70" />
                  {s.feedback}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="surface hero-wash p-5 sm:p-6">
        <p className="eyebrow mb-2">Ulasan Guru Kelas</p>
        <blockquote className="font-display text-lg leading-relaxed text-foreground sm:text-xl">“{exam.classTeacherNote}”</blockquote>
        <p className="mt-3 text-sm font-semibold text-primary-deep">— {student.classTeacher}</p>
      </section>

      <p className="mt-4 text-xs text-muted-foreground">
        Gred: A (80–100), B (65–79), C (50–64), D (40–49), E (0–39). Semua markah adalah rekaan untuk demonstrasi.
      </p>
    </>
  );
}
