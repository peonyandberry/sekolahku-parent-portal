import {
  BookOpenCheck,
  CalendarDays,
  CircleHelp,
  Clock4,
  FileText,
  Home,
  Megaphone,
  PartyPopper,
  School,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  to:
    | "/"
    | "/pengumuman"
    | "/kalendar"
    | "/jadual"
    | "/program"
    | "/keputusan"
    | "/maklumat"
    | "/dokumen"
    | "/soalan-lazim";
  label: string;
  short: string;
  icon: LucideIcon;
}

export const navGroups: { title: string; items: NavItem[] }[] = [
  {
    title: "Utama",
    items: [
      { to: "/", label: "Papan Utama", short: "Utama", icon: Home },
      { to: "/pengumuman", label: "Pengumuman", short: "Berita", icon: Megaphone },
      { to: "/kalendar", label: "Kalendar Sekolah", short: "Kalendar", icon: CalendarDays },
      { to: "/jadual", label: "Jadual Waktu", short: "Jadual", icon: Clock4 },
    ],
  },
  {
    title: "Anak Saya",
    items: [
      { to: "/program", label: "Program & Acara", short: "Program", icon: PartyPopper },
      { to: "/keputusan", label: "Keputusan Akademik", short: "Keputusan", icon: BookOpenCheck },
    ],
  },
  {
    title: "Sekolah",
    items: [
      { to: "/maklumat", label: "Maklumat Sekolah", short: "Maklumat", icon: School },
      { to: "/dokumen", label: "Dokumen Sekolah", short: "Dokumen", icon: FileText },
      { to: "/soalan-lazim", label: "Soalan Lazim", short: "FAQ", icon: CircleHelp },
    ],
  },
];

export const allNavItems = navGroups.flatMap((g) => g.items);

/** Items shown in the phone bottom bar; everything else lives in the "Menu" sheet. */
export const mobileBarItems = ["/", "/kalendar", "/jadual", "/program"].map(
  (to) => allNavItems.find((i) => i.to === to)!,
);
