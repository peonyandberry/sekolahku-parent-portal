import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Backpack,
  CalendarDays,
  CheckCircle2,
  Clock4,
  Megaphone,
  PartyPopper,
  Shirt,
} from "lucide-react";

import schoolIllustration from "@/assets/school-illustration.jpg";
import { DemoBadge } from "@/components/common/DemoNotice";
import { Section } from "@/components/common/Section";
import { Tag } from "@/components/common/Tags";
import { allNavItems } from "@/components/layout/nav";
import {
  DEMO_TODAY,
  announcements,
  calendarEntries,
  calendarTypeLabel,
  programs,
  school,
  student,
  timetable,
} from "@/data/demo";
import { useAcknowledgements } from "@/lib/acknowledgements";
import { fmtDate } from "@/lib/school";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Papan Utama — SekolahKu" },
      { name: "description", content: "Pengumuman penting, acara akan datang dan persediaan harian anak anda." },
      { property: "og:title", content: "Papan Utama — SekolahKu" },
      { property: "og:description", content: "Pengumuman penting, acara akan datang dan persediaan harian anak anda." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

const weekdayKeys = ["", "isnin", "selasa", "rabu", "khamis", "jumaat", ""];

function Dashboard() {
  const acks = useAcknowledgements();
  const dayIndex = new Date(`${DEMO_TODAY}T00:00:00`).getDay();
  const today = timetable.find((d) => d.key === weekdayKeys[dayIndex]) ?? timetable[0]!;
  const lessons = today.periods.filter((p) => !p.kind || p.kind === "kelas");
  const important = announcements.filter((a) => a.important).slice(0, 3);
  const upcoming = calendarEntries.filter((e) => e.start >= DEMO_TODAY).slice(0, 4);
  const pendingAck = programs.filter(
    (p) => p.ackDeadline && p.date >= DEMO_TODAY && !acks[p.id] && !p.acknowledgedAt,
  );
  const quickLinks = allNavItems.filter((i) => i.to !== "/");

  return (
    <div className="flex flex-col gap-6">
      {/* Welcome */}
      <section className="surface relative overflow-hidden">
        <img
          src={schoolIllustration}
          alt="Ilustrasi bangunan sekolah rendah"
          width={1536}
          height={768}
          className="absolute inset-0 h-full w-full object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-card via-card/85 to-card/10 md:via-card/40 md:to-transparent" />
        <div className="relative max-w-xl p-6 sm:p-8 md:p-10">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="eyebrow">{fmtDate(DEMO_TODAY, "EEEE, d MMMM yyyy")}</span>
            <DemoBadge />
          </div>
          <h1 className="text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            Selamat pagi, {student.parent}
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            Ini ringkasan untuk <span className="font-semibold text-foreground">{student.shortName}</span>{" "}
            ({student.className}) di {school.shortName}.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              to="/jadual"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition-colors hover:bg-primary-deep"
            >
              Jadual hari ini <ArrowRight className="size-4" />
            </Link>
            {pendingAck.length > 0 && (
              <Link
                to="/program"
                className="inline-flex items-center gap-2 rounded-full border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                {pendingAck.length} program perlu pengakuan
              </Link>
            )}
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Daily preparation */}
        <Section title={`Persediaan Hari Ini · ${today.label}`} icon={Backpack} link="/maklumat" linkLabel="Panduan" className="lg:col-span-3">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-primary-soft p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-primary-deep">
                <Shirt className="size-4" /> Pakaian
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground">{today.uniform}</p>
              <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary-deep">
                <Clock4 className="size-4" /> Waktu
              </p>
              <p className="mt-1.5 text-sm text-foreground">
                7:30 pagi – {today.key === "jumaat" ? "12:00" : "1:10"} tengah hari
              </p>
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold text-foreground">Barang untuk dibawa</p>
              <ul className="flex flex-col gap-2">
                {today.bring.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-foreground">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-5 border-t pt-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Mata pelajaran hari ini
            </p>
            <div className="flex flex-wrap gap-2">
              {lessons.map((l) => (
                <span key={l.start} className="rounded-full border bg-background px-3 py-1 text-xs font-medium text-foreground">
                  {l.subject}
                </span>
              ))}
            </div>
          </div>
        </Section>

        {/* Upcoming */}
        <Section title="Acara Akan Datang" icon={CalendarDays} link="/kalendar" className="lg:col-span-2">
          <ul className="flex flex-col divide-y">
            {upcoming.map((e) => (
              <li key={e.id} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
                <div className="w-12 shrink-0 rounded-xl border bg-background py-1.5 text-center">
                  <p className="text-[10px] font-semibold uppercase text-muted-foreground">{fmtDate(e.start, "MMM")}</p>
                  <p className="font-display text-lg font-semibold leading-none text-foreground">{fmtDate(e.start, "d")}</p>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-foreground">{e.title}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <Tag tone={e.type}>{calendarTypeLabel[e.type]}</Tag>
                    <span className="text-xs text-muted-foreground">{fmtDate(e.start, "EEEE")}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Important announcements */}
        <Section title="Pengumuman Penting" icon={Megaphone} link="/pengumuman" className="lg:col-span-3">
          <ul className="flex flex-col gap-3">
            {important.map((a) => (
              <li key={a.id}>
                <Link
                  to="/pengumuman"
                  search={{ id: a.id }}
                  className="block rounded-xl border bg-background p-4 transition-all hover:border-primary/30 hover:shadow-soft"
                >
                  <div className="mb-1.5 flex items-center gap-2">
                    <Tag tone="important">Penting</Tag>
                    <span className="text-xs text-muted-foreground">{fmtDate(a.date)}</span>
                  </div>
                  <p className="font-semibold text-foreground">{a.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{a.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Section>

        {/* Programmes needing acknowledgement */}
        <Section title="Perlu Tindakan" icon={PartyPopper} link="/program" className="lg:col-span-2">
          {pendingAck.length === 0 ? (
            <div className="flex items-center gap-3 rounded-xl bg-primary-soft p-4 text-sm text-primary-deep">
              <CheckCircle2 className="size-5" /> Semua program telah diakui. Terima kasih!
            </div>
          ) : (
            <ul className="flex flex-col gap-3">
              {pendingAck.map((p) => (
                <li key={p.id} className="rounded-xl border bg-background p-4">
                  <p className="font-semibold text-foreground">{p.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {fmtDate(p.date, "EEEE, d MMM")} · Sahkan sebelum {fmtDate(p.ackDeadline!, "d MMM")}
                  </p>
                  <Link
                    to="/program"
                    hash={p.id}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-deep"
                  >
                    Lihat & akui <ArrowRight className="size-4" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Section>
      </div>

      {/* Quick links */}
      <section>
        <h2 className="mb-3 font-sans text-base font-semibold text-foreground">Pautan Pantas</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {quickLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="surface group flex flex-col gap-3 p-4 transition-all hover:-translate-y-0.5 hover:shadow-lift"
            >
              <span className="grid size-10 place-items-center rounded-xl bg-primary-soft text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <item.icon className="size-5" />
              </span>
              <span className="text-sm font-semibold text-foreground">{item.label}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
