import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";

import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/Section";
import { Tag } from "@/components/common/Tags";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { announcements, type AnnouncementCategory } from "@/data/demo";
import { fmtDate } from "@/lib/school";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/pengumuman")({
  validateSearch: (search: Record<string, unknown>): { id?: string | undefined } => ({
    id: typeof search["id"] === "string" ? search["id"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Pengumuman — SekolahKu" },
      { name: "description", content: "Pengumuman terkini daripada pihak sekolah untuk ibu bapa dan penjaga." },
      { property: "og:title", content: "Pengumuman — SekolahKu" },
      { property: "og:description", content: "Pengumuman terkini daripada pihak sekolah." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AnnouncementsPage,
});

const categories: ("Semua" | AnnouncementCategory)[] = ["Semua", "Akademik", "Program", "Am", "Kesihatan", "Keselamatan"];

function AnnouncementsPage() {
  const { id } = Route.useSearch();
  const navigate = useNavigate({ from: "/pengumuman" });
  const [cat, setCat] = useState<(typeof categories)[number]>("Semua");
  const [q, setQ] = useState("");

  const query = q.trim().toLowerCase();
  const list = [...announcements]
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((a) => cat === "Semua" || a.category === cat)
    .filter((a) => !query || `${a.title} ${a.summary}`.toLowerCase().includes(query));
  const open = announcements.find((a) => a.id === id);
  const setOpen = (next?: string) => navigate({ search: { id: next }, replace: true });

  return (
    <>
      <PageHeader
        eyebrow="Makluman Sekolah"
        title="Pengumuman"
        description="Berita dan makluman terkini daripada pihak sekolah. Tekan pada pengumuman untuk membaca butiran penuh."
      />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                c === cat ? "border-primary bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="relative sm:w-64">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari pengumuman" className="h-10 rounded-full bg-card pl-9" />
        </div>
      </div>

      {list.length === 0 ? (
        <EmptyState title="Tiada pengumuman dijumpai" hint="Cuba kategori atau kata kunci lain." />
      ) : (
        <ul className="flex flex-col gap-3">
          {list.map((a) => (
            <li key={a.id}>
              <button
                type="button"
                onClick={() => setOpen(a.id)}
                className="surface flex w-full flex-col gap-2 p-5 text-left transition-all hover:-translate-y-0.5 hover:shadow-lift sm:flex-row sm:items-start sm:gap-6"
              >
                <div className="shrink-0 sm:w-28">
                  <p className="text-sm font-semibold text-foreground">{fmtDate(a.date, "d MMM yyyy")}</p>
                  <p className="text-xs text-muted-foreground">{fmtDate(a.date, "EEEE")}</p>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="mb-1.5 flex flex-wrap gap-2">
                    {a.important && <Tag tone="important">Penting</Tag>}
                    <Tag>{a.category}</Tag>
                  </div>
                  <p className="font-semibold text-foreground">{a.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{a.summary}</p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}

      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(undefined)}>
        <DialogContent className="max-w-lg rounded-2xl">
          {open && (
            <>
              <DialogHeader>
                <div className="mb-1 flex flex-wrap gap-2">
                  {open.important && <Tag tone="important">Penting</Tag>}
                  <Tag>{open.category}</Tag>
                </div>
                <DialogTitle className="font-display text-2xl leading-snug">{open.title}</DialogTitle>
                <DialogDescription>
                  {fmtDate(open.date, "EEEE, d MMMM yyyy")} · {open.author}
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-3 text-sm leading-relaxed text-foreground">
                {open.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <p className="rounded-lg bg-tone-holiday px-3 py-2 text-xs text-tone-holiday-fg">Pengumuman rekaan untuk tujuan demonstrasi.</p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
