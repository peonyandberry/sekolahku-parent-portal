import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, Search, X } from "lucide-react";
import { useState } from "react";

import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/Section";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { faqs } from "@/data/demo";
import { searchFaqs } from "@/lib/school";

export const Route = createFileRoute("/soalan-lazim")({
  head: () => ({
    meta: [
      { title: "Soalan Lazim Ibu Bapa — SekolahKu" },
      { name: "description", content: "Jawapan kepada soalan lazim ibu bapa tentang kehadiran, yuran, akademik dan keselamatan." },
      { property: "og:title", content: "Soalan Lazim Ibu Bapa — SekolahKu" },
      { property: "og:description", content: "Cari jawapan kepada soalan lazim ibu bapa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  const [q, setQ] = useState("");
  const found = searchFaqs(faqs, q);
  const groups = [...new Set(found.map((f) => f.category))];

  return (
    <>
      <PageHeader
        eyebrow="Bantuan"
        title="Soalan Lazim"
        description="Cari jawapan dengan cepat. Taip kata kunci seperti “cuti”, “yuran” atau “pakaian”."
      />

      <div className="relative mb-8 max-w-2xl">
        <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cari soalan…"
          aria-label="Cari soalan lazim"
          className="h-14 rounded-2xl bg-card pl-12 pr-12 text-base shadow-soft"
        />
        {q && (
          <button
            type="button"
            onClick={() => setQ("")}
            className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-secondary"
            aria-label="Kosongkan carian"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      {found.length === 0 ? (
        <EmptyState title={`Tiada jawapan untuk “${q}”`} hint="Cuba perkataan lain atau hubungi pejabat sekolah." />
      ) : (
        <div className="flex flex-col gap-6">
          {q && <p className="text-sm text-muted-foreground">{found.length} soalan dijumpai</p>}
          {groups.map((g) => (
            <section key={g}>
              <h2 className="eyebrow mb-2">{g}</h2>
              <Accordion type="single" collapsible className="surface overflow-hidden px-5">
                {found
                  .filter((f) => f.category === g)
                  .map((f) => (
                    <AccordionItem key={f.id} value={f.id} className="last:border-b-0">
                      <AccordionTrigger className="py-4 text-left text-[15px] font-semibold text-foreground hover:no-underline">
                        {f.question}
                      </AccordionTrigger>
                      <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                        {f.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
              </Accordion>
            </section>
          ))}
        </div>
      )}

      <div className="surface hero-wash mt-8 flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-foreground">Masih ada soalan?</p>
          <p className="text-sm text-muted-foreground">Pejabat sekolah sedia membantu pada waktu pejabat.</p>
        </div>
        <Link
          to="/maklumat"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-deep"
        >
          <Phone className="size-4" /> Hubungi sekolah
        </Link>
      </div>
    </>
  );
}
