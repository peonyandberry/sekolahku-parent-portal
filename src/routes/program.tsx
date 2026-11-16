import { createFileRoute } from "@tanstack/react-router";
import { Backpack, CalendarDays, CheckCircle2, Clock4, MapPin, Shirt, Users } from "lucide-react";
import { useEffect, useState } from "react";

import { AcknowledgeDialog } from "@/components/common/AcknowledgeDialog";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/Section";
import { Tag } from "@/components/common/Tags";
import { DEMO_TODAY, programs, type SchoolProgram } from "@/data/demo";
import { useAcknowledgements, withdrawAcknowledgement } from "@/lib/acknowledgements";
import { fmtDate } from "@/lib/school";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/program")({
  head: () => ({
    meta: [
      { title: "Program & Acara — SekolahKu" },
      { name: "description", content: "Butiran program sekolah: tarikh, masa, lokasi, pakaian, barang dibawa dan pengakuan ibu bapa." },
      { property: "og:title", content: "Program & Acara — SekolahKu" },
      { property: "og:description", content: "Butiran program sekolah dan pengakuan ibu bapa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProgramsPage,
});

type Filter = "akan" | "lepas";

function Detail({ icon: Icon, label, children }: { icon: typeof Clock4; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <div className="text-sm text-foreground">{children}</div>
      </div>
    </div>
  );
}

function ProgramCard({ p, ackAt }: { p: SchoolProgram; ackAt?: string | undefined }) {
  const past = p.date < DEMO_TODAY;
  const needsAck = !!p.ackDeadline;
  return (
    <article id={p.id} className="surface scroll-mt-24 overflow-hidden">
      <div className="flex flex-col gap-4 border-b p-5 sm:flex-row sm:items-start sm:p-6">
        <div className="flex w-16 shrink-0 flex-col items-center rounded-2xl bg-primary-soft py-2 text-primary-deep">
          <span className="text-[11px] font-semibold uppercase">{fmtDate(p.date, "MMM")}</span>
          <span className="font-display text-2xl font-semibold leading-none">{fmtDate(p.date, "d")}</span>
          <span className="text-[11px]">{fmtDate(p.date, "EEE")}</span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex flex-wrap gap-2">
            <Tag tone="program">{p.organiser}</Tag>
            {past && <Tag>Telah berlalu</Tag>}
          </div>
          <h2 className="text-xl font-semibold text-foreground sm:text-2xl">{p.title}</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
        </div>
      </div>

      <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
        <Detail icon={CalendarDays} label="Tarikh">{fmtDate(p.date, "EEEE, d MMMM yyyy")}</Detail>
        <Detail icon={Clock4} label="Masa">{p.time}</Detail>
        <Detail icon={MapPin} label="Lokasi">{p.location}</Detail>
        <Detail icon={Users} label="Untuk">{p.audience}</Detail>
        <Detail icon={Shirt} label="Pakaian">{p.dressCode}</Detail>
        <Detail icon={Backpack} label="Barang dibawa">
          <ul className="mt-0.5 flex flex-wrap gap-1.5">
            {p.items.map((i) => (
              <li key={i} className="rounded-full border bg-background px-2.5 py-0.5 text-xs">{i}</li>
            ))}
          </ul>
        </Detail>
      </div>

      <div
        className={cn(
          "flex flex-col gap-3 border-t px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6",
          ackAt ? "bg-primary-soft" : "bg-muted/60",
        )}
      >
        {ackAt ? (
          <>
            <p className="flex items-center gap-2 text-sm font-semibold text-primary-deep">
              <CheckCircle2 className="size-5 text-primary" />
              Telah diakui pada {fmtDate(ackAt.slice(0, 10), "d MMM yyyy")}
            </p>
            {!past && (
              <button
                type="button"
                onClick={() => withdrawAcknowledgement(p.id)}
                className="self-start text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline sm:self-auto"
              >
                Batalkan pengakuan
              </button>
            )}
          </>
        ) : needsAck && !past ? (
          <>
            <p className="text-sm text-foreground">
              <span className="font-semibold">Pengakuan ibu bapa diperlukan</span>
              <span className="text-muted-foreground"> · sebelum {fmtDate(p.ackDeadline!, "d MMMM yyyy")}</span>
            </p>
            <AcknowledgeDialog program={p} />
          </>
        ) : (
          <p className="text-sm text-muted-foreground">Pengakuan tidak diperlukan untuk program ini.</p>
        )}
      </div>
    </article>
  );
}

function ProgramsPage() {
  const acks = useAcknowledgements();
  const [filter, setFilter] = useState<Filter>("akan");

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const list = programs
    .filter((p) => (filter === "akan" ? p.date >= DEMO_TODAY : p.date < DEMO_TODAY))
    .sort((a, b) => (filter === "akan" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)));
  const pending = programs.filter((p) => p.ackDeadline && p.date >= DEMO_TODAY && !acks[p.id] && !p.acknowledgedAt).length;

  return (
    <>
      <PageHeader
        eyebrow="Anak Saya"
        title="Program & Acara"
        description="Semua butiran program sekolah di satu tempat. Tekan “Saya Maklum” untuk memberi pengakuan."
      />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full border bg-card p-1 shadow-soft">
          {(["akan", "lepas"] as Filter[]).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                filter === f ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {f === "akan" ? "Akan Datang" : "Telah Berlalu"}
            </button>
          ))}
        </div>
        {pending > 0 && <Tag tone="important">{pending} menunggu pengakuan</Tag>}
      </div>

      <div className="flex flex-col gap-5">
        {list.length === 0 ? (
          <EmptyState title="Tiada program" />
        ) : (
          list.map((p) => <ProgramCard key={p.id} p={p} ackAt={acks[p.id] ?? p.acknowledgedAt} />)
        )}
      </div>
    </>
  );
}
