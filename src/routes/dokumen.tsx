import { createFileRoute } from "@tanstack/react-router";
import { Download, Eye, FileText } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { PageHeader } from "@/components/common/PageHeader";
import { Tag } from "@/components/common/Tags";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { documents, school, type SchoolDocument } from "@/data/demo";
import { fmtDate } from "@/lib/school";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dokumen")({
  head: () => ({
    meta: [
      { title: "Dokumen Sekolah — SekolahKu" },
      { name: "description", content: "Borang, pekeliling, jadual dan panduan sekolah untuk dimuat turun." },
      { property: "og:title", content: "Dokumen Sekolah — SekolahKu" },
      { property: "og:description", content: "Borang, pekeliling, jadual dan panduan sekolah." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DocumentsPage,
});

const cats = ["Semua", "Borang", "Pekeliling", "Jadual", "Panduan"] as const;

function downloadDemo(doc: SchoolDocument) {
  const text = [
    "DOKUMEN DEMONSTRASI — SekolahKu",
    "",
    doc.title,
    `Kategori: ${doc.category}`,
    `Tarikh: ${fmtDate(doc.date)}`,
    "",
    doc.description,
    "",
    `${school.name} (sekolah rekaan).`,
    "Fail ini hanyalah contoh dan tidak mengandungi maklumat sebenar.",
  ].join("\n");
  const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `${doc.title.replace(/[^\w\s-]/g, "").replace(/\s+/g, "-").toLowerCase()}-demo.txt`;
  a.click();
  URL.revokeObjectURL(url);
  toast.success("Muat turun bermula", { description: "Fail contoh (demo) telah dimuat turun." });
}

function DocumentsPage() {
  const [cat, setCat] = useState<(typeof cats)[number]>("Semua");
  const [preview, setPreview] = useState<SchoolDocument | null>(null);
  const list = [...documents]
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((d) => cat === "Semua" || d.category === cat);

  return (
    <>
      <PageHeader
        eyebrow="Sumber"
        title="Dokumen Sekolah"
        description="Borang, surat pekeliling, jadual dan panduan untuk ibu bapa. Fail di sini adalah contoh demonstrasi."
      />

      <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
        {cats.map((c) => (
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

      <ul className="grid gap-3 md:grid-cols-2">
        {list.map((d) => (
          <li key={d.id} className="surface flex flex-col gap-4 p-5">
            <div className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                <FileText className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold leading-snug text-foreground">{d.title}</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <Tag>{d.category}</Tag>
                  <span>{fmtDate(d.date, "d MMM yyyy")}</span>
                  <span>·</span>
                  <span>PDF · {d.size}</span>
                </div>
              </div>
            </div>
            <div className="mt-auto flex gap-2">
              <Button variant="outline" size="sm" className="flex-1 rounded-full" onClick={() => setPreview(d)}>
                <Eye /> Lihat
              </Button>
              <Button size="sm" className="flex-1 rounded-full" onClick={() => downloadDemo(d)}>
                <Download /> Muat turun
              </Button>
            </div>
          </li>
        ))}
      </ul>

      <Dialog open={!!preview} onOpenChange={(v) => !v && setPreview(null)}>
        <DialogContent className="max-w-md rounded-2xl">
          {preview && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-xl leading-snug">{preview.title}</DialogTitle>
                <DialogDescription>
                  {preview.category} · {fmtDate(preview.date)} · {preview.size}
                </DialogDescription>
              </DialogHeader>
              <div className="rounded-xl border bg-muted/50 p-5">
                <p className="eyebrow mb-2">{school.shortName}</p>
                <p className="text-sm leading-relaxed text-foreground">{preview.description}</p>
                <div className="mt-4 flex flex-col gap-1.5">
                  <span className="h-2 w-full rounded bg-border" />
                  <span className="h-2 w-5/6 rounded bg-border" />
                  <span className="h-2 w-4/6 rounded bg-border" />
                </div>
              </div>
              <p className="text-xs text-muted-foreground">Pratonton contoh. Dokumen sebenar akan dimuat naik oleh pihak sekolah.</p>
              <Button className="rounded-full" onClick={() => downloadDemo(preview)}>
                <Download /> Muat turun contoh
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
