import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Clock4, ListChecks, Mail, MapPin, Phone, Shirt } from "lucide-react";
import { useState } from "react";

import { PageHeader } from "@/components/common/PageHeader";
import { Section } from "@/components/common/Section";
import { dailyChecklist, school, schoolContacts, schoolHours, uniformGuide } from "@/data/demo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/maklumat")({
  head: () => ({
    meta: [
      { title: "Maklumat Sekolah — SekolahKu" },
      { name: "description", content: "Waktu persekolahan, garis panduan pakaian seragam, persediaan harian dan hubungan sekolah." },
      { property: "og:title", content: "Maklumat Sekolah — SekolahKu" },
      { property: "og:description", content: "Waktu persekolahan, pakaian seragam dan persediaan harian murid." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: InfoPage,
});

function InfoPage() {
  const [checked, setChecked] = useState<string[]>([]);
  const toggle = (item: string) =>
    setChecked((c) => (c.includes(item) ? c.filter((x) => x !== item) : [...c, item]));

  return (
    <>
      <PageHeader
        eyebrow={school.shortName}
        title="Maklumat Sekolah"
        description="Panduan ringkas tentang waktu sekolah, pakaian seragam dan persediaan anak setiap hari."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Section title="Waktu Persekolahan" icon={Clock4}>
          <div className="overflow-hidden rounded-xl border">
            <table className="w-full text-sm">
              <thead className="bg-muted text-left text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Hari</th>
                  <th className="px-4 py-2.5 font-semibold">Mula</th>
                  <th className="px-4 py-2.5 font-semibold">Tamat</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {schoolHours.map((h) => (
                  <tr key={h.day}>
                    <td className="px-4 py-3 font-semibold text-foreground">{h.day}</td>
                    <td className="px-4 py-3 text-foreground">{h.start}</td>
                    <td className="px-4 py-3 text-foreground">{h.end}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Murid digalakkan tiba sebelum <span className="font-semibold text-foreground">7:15 pagi</span>. Pintu pagar dibuka pada 6:45 pagi.
          </p>
        </Section>

        <Section title="Semakan Persediaan Harian" icon={ListChecks}>
          <p className="mb-3 text-sm text-muted-foreground">Tandakan setiap perkara sebelum anak ke sekolah.</p>
          <ul className="flex flex-col gap-2">
            {dailyChecklist.map((item) => {
              const on = checked.includes(item);
              return (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => toggle(item)}
                    aria-pressed={on}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors",
                      on ? "border-primary/30 bg-primary-soft text-primary-deep" : "bg-background text-foreground hover:bg-secondary",
                    )}
                  >
                    <CheckCircle2 className={cn("size-5 shrink-0", on ? "text-primary" : "text-border")} />
                    <span className={cn(on && "line-through decoration-primary/40")}>{item}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-xs font-medium text-muted-foreground">
            {checked.length} daripada {dailyChecklist.length} sedia
          </p>
        </Section>
      </div>

      <Section title="Garis Panduan Pakaian Seragam" icon={Shirt} className="mt-6">
        <div className="grid gap-4 md:grid-cols-3">
          {uniformGuide.map((u) => (
            <div key={u.title} className="rounded-xl border bg-background p-4">
              <p className="font-semibold text-foreground">{u.title}</p>
              <p className="mb-3 text-xs font-medium text-primary">{u.days}</p>
              <ul className="flex flex-col gap-2">
                {u.points.map((pt) => (
                  <li key={pt} className="flex gap-2 text-sm text-foreground">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Hubungi Sekolah" icon={Phone} className="mt-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-3 text-sm">
            <p className="font-semibold text-foreground">{school.name}</p>
            <p className="flex gap-2 text-muted-foreground"><MapPin className="mt-0.5 size-4 shrink-0 text-primary" />{school.address}</p>
            <a href={`tel:${school.phone.replace(/\D/g, "")}`} className="flex gap-2 text-foreground hover:text-primary"><Phone className="size-4 text-primary" />{school.phone}</a>
            <a href={`mailto:${school.email}`} className="flex gap-2 text-foreground hover:text-primary"><Mail className="size-4 text-primary" />{school.email}</a>
            <p className="flex gap-2 text-muted-foreground"><Clock4 className="size-4 text-primary" />Pejabat: {school.officeHours}</p>
          </div>
          <ul className="flex flex-col divide-y rounded-xl border">
            {schoolContacts.map((c) => (
              <li key={c.role} className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{c.role}</p>
                  <p className="truncate text-sm font-semibold text-foreground">{c.name}</p>
                </div>
                <a href={`tel:${c.phone.replace(/\D/g, "")}`} className="shrink-0 rounded-full bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary-deep hover:bg-accent">
                  {c.phone}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Nombor telefon dan e-mel di atas adalah rekaan untuk demonstrasi.</p>
      </Section>
    </>
  );
}
