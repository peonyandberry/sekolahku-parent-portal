/**
 * SekolahKu — DATA DEMONSTRASI SAHAJA.
 * Semua nama, sekolah, tarikh, markah dan maklumat di bawah adalah rekaan
 * dan tidak mewakili mana-mana murid atau sekolah sebenar.
 */

/** Tarikh rujukan tetap untuk paparan demo (Isnin). */
export const DEMO_TODAY = "2026-11-16";

export const school = {
  name: "Sekolah Kebangsaan Taman Seri Murni",
  shortName: "SK Taman Seri Murni",
  code: "DEMO-0001",
  address: "Jalan Murni 3, Taman Seri Murni, 40000 Shah Alam, Selangor (alamat rekaan)",
  phone: "03-0000 1234",
  email: "pentadbiran@sktsm.demo.edu.my",
  headmaster: "Puan Hajah Rohani binti Kassim",
  officeHours: "Isnin – Jumaat, 7:30 pagi – 4:30 petang",
  motto: "Ilmu, Akhlak, Bakti",
};

export const student = {
  name: "Nur Aisyah binti Ahmad Faizal",
  shortName: "Aisyah",
  initials: "NA",
  className: "4 Bestari",
  year: "Tahun 4",
  classTeacher: "Cikgu Siti Mariam binti Yusof",
  studentNo: "DEMO-0425",
  parent: "Encik Ahmad Faizal",
};

/* ---------------------------------- Pengumuman ---------------------------------- */

export type AnnouncementCategory = "Akademik" | "Program" | "Am" | "Kesihatan" | "Keselamatan";

export interface Announcement {
  id: string;
  title: string;
  date: string;
  category: AnnouncementCategory;
  important: boolean;
  summary: string;
  body: string[];
  author: string;
}

export const announcements: Announcement[] = [
  {
    id: "uasa-2026",
    title: "Jadual Ujian Akhir Sesi Akademik (UASA) 2026",
    date: "2026-11-10",
    category: "Akademik",
    important: true,
    summary: "UASA Tahun 4 hingga Tahun 6 akan berlangsung pada 23 – 27 November 2026.",
    body: [
      "Ujian Akhir Sesi Akademik (UASA) bagi murid Tahun 4, 5 dan 6 akan diadakan pada 23 hingga 27 November 2026.",
      "Murid dikehendaki hadir sebelum jam 7:20 pagi dan membawa alat tulis lengkap termasuk pensel 2B, pemadam dan pembaris.",
      "Jadual penuh mengikut mata pelajaran boleh dimuat turun di halaman Dokumen Sekolah.",
    ],
    author: "Unit Peperiksaan",
  },
  {
    id: "anugerah-2026",
    title: "Hari Anugerah Kecemerlangan 2026 — Jemputan Ibu Bapa",
    date: "2026-11-12",
    category: "Program",
    important: true,
    summary: "Ibu bapa dijemput hadir ke majlis pada 3 Disember 2026 di Dewan Seri Murni.",
    body: [
      "Pihak sekolah dengan sukacitanya menjemput ibu bapa dan penjaga ke Majlis Hari Anugerah Kecemerlangan 2026.",
      "Majlis akan bermula jam 8:00 pagi di Dewan Seri Murni. Sila sahkan kehadiran melalui halaman Program & Acara sebelum 26 November 2026.",
    ],
    author: "Pejabat Guru Besar",
  },
  {
    id: "waktu-pulang",
    title: "Perubahan Waktu Pulang pada 20 November 2026",
    date: "2026-11-13",
    category: "Am",
    important: true,
    summary: "Murid akan pulang lebih awal pada jam 11:30 pagi kerana mesyuarat guru.",
    body: [
      "Pada hari Jumaat, 20 November 2026, semua murid akan pulang pada jam 11:30 pagi.",
      "Ibu bapa dan pengusaha van sekolah diminta mengambil murid tepat pada waktunya. Murid yang tidak dijemput akan diawasi di pondok pengawal sehingga jam 12:30 tengah hari.",
    ],
    author: "Penolong Kanan HEM",
  },
  {
    id: "buku-teks",
    title: "Pemulangan Buku Teks Skim Pinjaman (SPBT)",
    date: "2026-11-14",
    category: "Akademik",
    important: false,
    summary: "Semua buku teks perlu dipulangkan kepada guru kelas sebelum 11 Disember 2026.",
    body: [
      "Murid dikehendaki memulangkan semua buku teks SPBT dalam keadaan baik kepada guru kelas sebelum 11 Disember 2026.",
      "Buku yang hilang atau rosak teruk perlu diganti. Sila hubungi guru kelas untuk maklumat lanjut.",
    ],
    author: "Unit SPBT",
  },
  {
    id: "denggi",
    title: "Kempen Cegah Denggi dan Gotong-royong Perdana",
    date: "2026-11-05",
    category: "Kesihatan",
    important: false,
    summary: "Mari bersama membersihkan kawasan sekolah pada 28 November 2026.",
    body: [
      "Sempena Kempen Cegah Denggi, PIBG dengan kerjasama pihak sekolah akan mengadakan Gotong-royong Perdana pada hari Sabtu, 28 November 2026.",
      "Penyertaan ibu bapa amat dialu-alukan. Sarapan ringan disediakan.",
    ],
    author: "PIBG SK Taman Seri Murni",
  },
  {
    id: "daftar-2027",
    title: "Pendaftaran Murid Tahun 1 Sesi 2027",
    date: "2026-11-02",
    category: "Am",
    important: false,
    summary: "Ibu bapa yang mempunyai anak lahir pada tahun 2020 boleh mendaftar sekarang.",
    body: [
      "Pendaftaran murid Tahun 1 bagi sesi persekolahan 2027 kini dibuka.",
      "Sila bawa salinan sijil kelahiran, kad pengenalan ibu bapa dan kad imunisasi ke pejabat sekolah pada waktu pejabat.",
    ],
    author: "Pejabat Sekolah",
  },
  {
    id: "keselamatan-pagi",
    title: "Peringatan Keselamatan Lalu Lintas Waktu Pagi",
    date: "2026-10-28",
    category: "Keselamatan",
    important: false,
    summary: "Sila gunakan lorong menurunkan murid dan elakkan meletak kenderaan di hadapan pagar.",
    body: [
      "Demi keselamatan murid, ibu bapa diminta menggunakan lorong menurunkan murid di Pintu B.",
      "Kenderaan tidak dibenarkan berhenti di hadapan pagar utama antara jam 7:00 hingga 7:30 pagi.",
    ],
    author: "Unit Keselamatan",
  },
];

/* ---------------------------------- Kalendar ---------------------------------- */

export type CalendarType = "cuti" | "peperiksaan" | "program";

export interface CalendarEntry {
  id: string;
  title: string;
  start: string;
  end?: string;
  type: CalendarType;
  note?: string;
}

export const calendarTypeLabel: Record<CalendarType | "sekolah", string> = {
  sekolah: "Hari Persekolahan",
  cuti: "Cuti",
  peperiksaan: "Peperiksaan",
  program: "Program Sekolah",
};

export const calendarEntries: CalendarEntry[] = [
  { id: "minggu-bahasa", title: "Minggu Bahasa Melayu", start: "2026-10-12", end: "2026-10-16", type: "program" },
  { id: "hari-sukan", title: "Hari Sukan Tahunan", start: "2026-10-17", type: "program" },
  { id: "deepavali", title: "Cuti Deepavali", start: "2026-11-08", type: "cuti" },
  { id: "deepavali-ganti", title: "Cuti Ganti Deepavali", start: "2026-11-09", type: "cuti" },
  { id: "karnival", title: "Karnival Keusahawanan Murid", start: "2026-11-19", type: "program" },
  { id: "pulang-awal", title: "Murid pulang awal (11:30 pagi)", start: "2026-11-20", type: "program" },
  { id: "taklimat", title: "Taklimat Ibu Bapa Tahun 4", start: "2026-11-21", type: "program" },
  { id: "uasa", title: "UASA Tahun 4 – 6", start: "2026-11-23", end: "2026-11-27", type: "peperiksaan" },
  { id: "gotong-royong", title: "Gotong-royong Perdana", start: "2026-11-28", type: "program" },
  { id: "anugerah", title: "Hari Anugerah Kecemerlangan", start: "2026-12-03", type: "program" },
  { id: "lawatan", title: "Lawatan ke Pusat Sains Negara (Tahun 4)", start: "2026-12-09", type: "program" },
  { id: "akhir-sesi", title: "Hari Terakhir Persekolahan 2026", start: "2026-12-18", type: "program" },
  { id: "cuti-akhir", title: "Cuti Akhir Persekolahan", start: "2026-12-19", end: "2027-01-10", type: "cuti" },
  { id: "sesi-2027", title: "Sesi Persekolahan 2027 Bermula", start: "2027-01-11", type: "program" },
];

/** Bulan yang boleh dilihat dalam kalendar demo (yyyy-MM). */
export const calendarMonths = ["2026-10", "2026-11", "2026-12", "2027-01"];

/* ------------------------------- Program & Acara ------------------------------- */

export interface SchoolProgram {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  dressCode: string;
  items: string[];
  audience: string;
  description: string;
  organiser: string;
  ackDeadline?: string;
  /** Pengakuan yang sudah wujud dalam data demo. */
  acknowledgedAt?: string;
}

export const programs: SchoolProgram[] = [
  {
    id: "karnival",
    title: "Karnival Keusahawanan Murid",
    date: "2026-11-19",
    time: "8:00 pagi – 12:00 tengah hari",
    location: "Dataran Perhimpunan",
    dressCode: "Baju-T rumah sukan dan seluar trek sekolah",
    items: ["Wang saku (maksimum RM10)", "Beg kain", "Botol air"],
    audience: "Semua murid",
    description:
      "Murid akan menjual hasil kraf dan makanan ringan secara berkumpulan untuk mempelajari asas keusahawanan.",
    organiser: "Kelab Keusahawanan",
    ackDeadline: "2026-11-18",
  },
  {
    id: "taklimat",
    title: "Taklimat Ibu Bapa Tahun 4",
    date: "2026-11-21",
    time: "9:00 pagi – 11:00 pagi",
    location: "Dewan Seri Murni",
    dressCode: "Pakaian kemas (ibu bapa / penjaga)",
    items: ["Buku rekod murid", "Pen"],
    audience: "Ibu bapa murid Tahun 4",
    description:
      "Penerangan tentang UASA, perkembangan pembelajaran dan persediaan ke Tahun 5. Sesi soal jawab bersama guru kelas.",
    organiser: "Guru Kelas Tahun 4",
    ackDeadline: "2026-11-19",
  },
  {
    id: "gotong-royong",
    title: "Gotong-royong Perdana",
    date: "2026-11-28",
    time: "7:30 pagi – 11:00 pagi",
    location: "Seluruh kawasan sekolah",
    dressCode: "Pakaian sukan atau baju-T PIBG",
    items: ["Sarung tangan", "Topi", "Botol air", "Penyapu lidi (jika ada)"],
    audience: "Murid dan ibu bapa (sukarela)",
    description: "Membersihkan kawasan sekolah sempena Kempen Cegah Denggi. Sarapan ringan disediakan oleh PIBG.",
    organiser: "PIBG",
  },
  {
    id: "anugerah",
    title: "Hari Anugerah Kecemerlangan 2026",
    date: "2026-12-03",
    time: "8:00 pagi – 12:30 tengah hari",
    location: "Dewan Seri Murni",
    dressCode: "Murid: baju sekolah lengkap. Ibu bapa: baju batik atau pakaian tradisional",
    items: ["Kad jemputan (jika diterima)"],
    audience: "Murid penerima anugerah dan ibu bapa",
    description:
      "Majlis meraikan kejayaan murid dalam akademik, kokurikulum dan sahsiah sepanjang sesi 2026.",
    organiser: "Pejabat Guru Besar",
    ackDeadline: "2026-11-26",
  },
  {
    id: "lawatan",
    title: "Lawatan Sambil Belajar ke Pusat Sains Negara",
    date: "2026-12-09",
    time: "7:30 pagi – 3:00 petang",
    location: "Pusat Sains Negara, Kuala Lumpur",
    dressCode: "Baju-T sekolah dan seluar trek",
    items: ["Bekal makanan", "Botol air", "Wang saku (RM15)", "Borang kebenaran bertandatangan"],
    audience: "Murid Tahun 4",
    description: "Lawatan pendidikan untuk mengukuhkan pembelajaran Sains. Bayaran pengangkutan RM25 (demo).",
    organiser: "Panitia Sains",
    ackDeadline: "2026-12-01",
  },
  {
    id: "hari-sukan",
    title: "Hari Sukan Tahunan",
    date: "2026-10-17",
    time: "7:30 pagi – 1:00 tengah hari",
    location: "Padang Sekolah",
    dressCode: "Baju-T rumah sukan",
    items: ["Topi", "Botol air", "Tuala kecil"],
    audience: "Semua murid dan ibu bapa",
    description: "Kejohanan olahraga tahunan antara rumah sukan.",
    organiser: "Unit Sukan",
    acknowledgedAt: "2026-10-10T09:12:00",
  },
];

/* ---------------------------------- Jadual Waktu ---------------------------------- */

export type Weekday = "isnin" | "selasa" | "rabu" | "khamis" | "jumaat";

export interface Period {
  start: string;
  end: string;
  subject: string;
  teacher?: string;
  kind?: "kelas" | "rehat" | "aktiviti";
}

export interface DayPlan {
  key: Weekday;
  label: string;
  uniform: string;
  bring: string[];
  periods: Period[];
}

const BMT = "Cikgu Siti Mariam";
const MT = "Cikgu Lim Wei Ling";
const SC = "Cikgu Rajesh a/l Kumar";
const BI = "Teacher Sarah Wong";
const PI = "Ustazah Nor Hidayah / Cikgu Tan Mei Fong";
const rehat = (start: string, end: string): Period => ({ start, end, subject: "Waktu Rehat", kind: "rehat" });

export const timetable: DayPlan[] = [
  {
    key: "isnin",
    label: "Isnin",
    uniform: "Baju sekolah lengkap (kemeja putih, seluar / kain biru gelap)",
    bring: ["Buku teks Bahasa Melayu", "Buku teks Matematik", "Buku aktiviti Sains", "Botol air"],
    periods: [
      { start: "7:30", end: "8:00", subject: "Perhimpunan Mingguan", kind: "aktiviti" },
      { start: "8:00", end: "9:00", subject: "Bahasa Melayu", teacher: BMT },
      { start: "9:00", end: "10:00", subject: "Matematik", teacher: MT },
      rehat("10:00", "10:30"),
      { start: "10:30", end: "11:30", subject: "Sains", teacher: SC },
      { start: "11:30", end: "12:30", subject: "Bahasa Inggeris", teacher: BI },
      { start: "12:30", end: "1:10", subject: "Pendidikan Islam / Pendidikan Moral", teacher: PI },
    ],
  },
  {
    key: "selasa",
    label: "Selasa",
    uniform: "Baju sekolah lengkap — bawa pakaian sukan untuk Pendidikan Jasmani",
    bring: ["Pakaian sukan & kasut sukan", "Tuala kecil", "Buku teks Sejarah", "Krayon & berus warna"],
    periods: [
      { start: "7:30", end: "8:30", subject: "Matematik", teacher: MT },
      { start: "8:30", end: "9:30", subject: "Bahasa Melayu", teacher: BMT },
      { start: "9:30", end: "10:00", subject: "Pendidikan Seni Visual", teacher: "Cikgu Nadia Hassan" },
      rehat("10:00", "10:30"),
      { start: "10:30", end: "11:30", subject: "Pendidikan Jasmani", teacher: "Cikgu Faizal Hakim" },
      { start: "11:30", end: "12:00", subject: "Pendidikan Kesihatan", teacher: "Cikgu Faizal Hakim" },
      { start: "12:00", end: "1:10", subject: "Sejarah", teacher: "Cikgu Azman Ismail" },
    ],
  },
  {
    key: "rabu",
    label: "Rabu",
    uniform: "Baju sekolah (pagi) dan pakaian unit beruniform (petang)",
    bring: ["Pakaian unit beruniform", "Buku Reka Bentuk dan Teknologi", "Rekorder", "Bekal makan tengah hari"],
    periods: [
      { start: "7:30", end: "8:30", subject: "Bahasa Inggeris", teacher: BI },
      { start: "8:30", end: "9:30", subject: "Sains", teacher: SC },
      { start: "9:30", end: "10:00", subject: "Pendidikan Muzik", teacher: "Cikgu Daniel Raj" },
      rehat("10:00", "10:30"),
      { start: "10:30", end: "11:30", subject: "Reka Bentuk dan Teknologi", teacher: "Cikgu Hafiz Rahman" },
      { start: "11:30", end: "12:30", subject: "Bahasa Melayu", teacher: BMT },
      { start: "12:30", end: "1:10", subject: "Pendidikan Islam / Pendidikan Moral", teacher: PI },
      { start: "2:30", end: "4:00", subject: "Kokurikulum — Unit Beruniform", kind: "aktiviti" },
    ],
  },
  {
    key: "khamis",
    label: "Khamis",
    uniform: "Baju sekolah lengkap",
    bring: ["Buku teks Bahasa Inggeris", "Buku Bahasa Arab", "Buku teks Sains", "Botol air"],
    periods: [
      { start: "7:30", end: "8:30", subject: "Matematik", teacher: MT },
      { start: "8:30", end: "9:30", subject: "Bahasa Inggeris", teacher: BI },
      { start: "9:30", end: "10:00", subject: "Bahasa Arab", teacher: "Ustaz Khairul Anuar" },
      rehat("10:00", "10:30"),
      { start: "10:30", end: "11:30", subject: "Bahasa Melayu", teacher: BMT },
      { start: "11:30", end: "12:30", subject: "Sains", teacher: SC },
      { start: "12:30", end: "1:10", subject: "Pendidikan Islam / Pendidikan Moral", teacher: PI },
    ],
  },
  {
    key: "jumaat",
    label: "Jumaat",
    uniform: "Pakaian sukan sekolah",
    bring: ["Kasut sukan", "Botol air", "Buku teks Matematik", "Buku Yasin / buku cerita"],
    periods: [
      { start: "7:30", end: "8:00", subject: "Bacaan Yasin / Program Membaca", kind: "aktiviti" },
      { start: "8:00", end: "9:00", subject: "Matematik", teacher: MT },
      { start: "9:00", end: "9:30", subject: "Pendidikan Jasmani", teacher: "Cikgu Faizal Hakim" },
      rehat("9:30", "10:00"),
      { start: "10:00", end: "11:00", subject: "Bahasa Inggeris", teacher: BI },
      { start: "11:00", end: "12:00", subject: "Pendidikan Islam / Pendidikan Moral", teacher: PI },
    ],
  },
];

/* ------------------------------ Maklumat Sekolah ------------------------------ */

export const schoolHours = [
  { day: "Isnin – Khamis", arrive: "7:15 pagi", start: "7:30 pagi", end: "1:10 tengah hari" },
  { day: "Jumaat", arrive: "7:15 pagi", start: "7:30 pagi", end: "12:00 tengah hari" },
  { day: "Kokurikulum (Rabu)", arrive: "2:15 petang", start: "2:30 petang", end: "4:00 petang" },
];

export const uniformGuide = [
  {
    title: "Pakaian Sekolah Harian",
    days: "Isnin, Selasa, Khamis",
    points: [
      "Lelaki: kemeja putih lengan pendek, seluar panjang biru gelap",
      "Perempuan: baju kurung putih dan kain biru gelap, atau pinafore biru",
      "Kasut sekolah putih dan stokin putih",
      "Tudung putih (bagi murid yang bertudung)",
    ],
  },
  {
    title: "Pakaian Sukan",
    days: "Jumaat & waktu Pendidikan Jasmani",
    points: ["Baju-T rumah sukan", "Seluar trek sekolah", "Kasut sukan", "Topi (digalakkan)"],
  },
  {
    title: "Pakaian Unit Beruniform",
    days: "Rabu (sesi petang)",
    points: [
      "Pakaian lengkap mengikut unit (Pengakap, Puteri Islam, Tunas Kadet, Bulan Sabit Merah)",
      "Lencana dan tali leher unit",
      "Kasut hitam atau kasut sukan mengikut unit",
    ],
  },
];

export const dailyChecklist = [
  "Beg sekolah dengan buku mengikut jadual hari ini",
  "Alat tulis lengkap (pensel, pemadam, pembaris, pengasah)",
  "Botol air yang berlabel nama",
  "Wang saku atau bekal makanan",
  "Pakaian seragam mengikut hari",
  "Buku latihan dan kerja rumah yang telah siap",
];

export const schoolContacts = [
  { role: "Pejabat Sekolah", name: "Puan Rosnah Abdullah", phone: "03-0000 1234" },
  { role: "Penolong Kanan HEM", name: "Encik Zulkifli Omar", phone: "03-0000 1235" },
  { role: "Guru Kelas 4 Bestari", name: "Cikgu Siti Mariam binti Yusof", phone: "03-0000 1240" },
];

/* --------------------------------- Keputusan --------------------------------- */

export interface SubjectResult {
  subject: string;
  score: number;
  tp: number;
  teacher: string;
  feedback: string;
}

export interface ExamResult {
  id: string;
  title: string;
  published: string;
  classPosition: string;
  attendance: number;
  classTeacherNote: string;
  subjects: SubjectResult[];
}

export const results: ExamResult[] = [
  {
    id: "pertengahan-2026",
    title: "Ujian Pertengahan Tahun 2026",
    published: "2026-07-03",
    classPosition: "7 daripada 32",
    attendance: 97,
    classTeacherNote:
      "Aisyah seorang murid yang rajin dan sopan. Beliau aktif dalam perbincangan kumpulan. Teruskan usaha dan perbanyakkan latihan Matematik di rumah.",
    subjects: [
      { subject: "Bahasa Melayu", score: 86, tp: 5, teacher: BMT, feedback: "Penulisan karangan sangat baik dan kemas. Teruskan membaca buku cerita." },
      { subject: "Bahasa Inggeris", score: 78, tp: 4, teacher: BI, feedback: "Good reading skills. Practise speaking with confidence in class." },
      { subject: "Matematik", score: 68, tp: 4, teacher: MT, feedback: "Faham konsep asas. Perlu lebih latihan bagi soalan pecahan dan perpuluhan." },
      { subject: "Sains", score: 82, tp: 5, teacher: SC, feedback: "Sangat berminat semasa eksperimen. Jawapan berstruktur semakin baik." },
      { subject: "Sejarah", score: 75, tp: 4, teacher: "Cikgu Azman Ismail", feedback: "Mengingati fakta dengan baik. Cuba kaitkan peristiwa dengan sebab dan akibat." },
      { subject: "Pendidikan Islam", score: 90, tp: 6, teacher: "Ustazah Nor Hidayah", feedback: "Cemerlang dalam hafazan dan amali solat." },
      { subject: "Reka Bentuk dan Teknologi", score: 72, tp: 4, teacher: "Cikgu Hafiz Rahman", feedback: "Kreatif dalam projek. Perlu siapkan lakaran dengan lebih teliti." },
    ],
  },
  {
    id: "pbd-penggal-1",
    title: "Pentaksiran Bilik Darjah — Penggal 1",
    published: "2026-04-10",
    classPosition: "9 daripada 32",
    attendance: 95,
    classTeacherNote: "Permulaan tahun yang baik. Aisyah cepat menyesuaikan diri dengan rakan dan guru baharu.",
    subjects: [
      { subject: "Bahasa Melayu", score: 80, tp: 5, teacher: BMT, feedback: "Membaca dengan lancar dan sebutan jelas." },
      { subject: "Bahasa Inggeris", score: 72, tp: 4, teacher: BI, feedback: "Shows steady progress in writing short paragraphs." },
      { subject: "Matematik", score: 61, tp: 3, teacher: MT, feedback: "Perlu mengukuhkan sifir 6 hingga 9." },
      { subject: "Sains", score: 77, tp: 4, teacher: SC, feedback: "Pemerhatian teliti semasa aktiviti amali." },
      { subject: "Sejarah", score: 70, tp: 4, teacher: "Cikgu Azman Ismail", feedback: "Baik. Perbanyakkan ulang kaji nota ringkas." },
      { subject: "Pendidikan Islam", score: 88, tp: 5, teacher: "Ustazah Nor Hidayah", feedback: "Sangat baik dalam bacaan dan adab." },
      { subject: "Reka Bentuk dan Teknologi", score: 69, tp: 4, teacher: "Cikgu Hafiz Rahman", feedback: "Idea menarik. Perlu menjaga kekemasan hasil kerja." },
    ],
  },
];

/* ----------------------------------- FAQ ----------------------------------- */

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  { id: "f1", category: "Kehadiran", question: "Bagaimana saya memaklumkan anak tidak hadir ke sekolah?", answer: "Sila maklumkan kepada guru kelas sebelum jam 8:00 pagi melalui telefon atau mesej. Surat atau sijil cuti sakit perlu diserahkan dalam tempoh 3 hari persekolahan." },
  { id: "f2", category: "Kehadiran", question: "Pukul berapa pintu pagar sekolah dibuka?", answer: "Pintu pagar dibuka pada jam 6:45 pagi. Murid digalakkan tiba sebelum jam 7:15 pagi." },
  { id: "f3", category: "Kehadiran", question: "Bolehkah saya mengambil anak lebih awal?", answer: "Boleh. Sila melapor diri di pondok pengawal dan pejabat sekolah serta mengisi borang keluar awal." },
  { id: "f4", category: "Yuran & Bayaran", question: "Bagaimana cara membayar sumbangan PIBG?", answer: "Bayaran boleh dibuat secara tunai di pejabat sekolah atau melalui pindahan bank. Sila simpan resit sebagai bukti." },
  { id: "f5", category: "Yuran & Bayaran", question: "Adakah bayaran lawatan wajib?", answer: "Penyertaan lawatan adalah pilihan. Bayaran hanya diperlukan jika anak menyertai program tersebut." },
  { id: "f6", category: "Akademik", question: "Bilakah keputusan peperiksaan dikeluarkan?", answer: "Keputusan biasanya dikeluarkan dalam tempoh dua minggu selepas peperiksaan tamat dan boleh dilihat di halaman Keputusan Akademik." },
  { id: "f7", category: "Akademik", question: "Apakah maksud Tahap Penguasaan (TP)?", answer: "TP ialah skala 1 hingga 6 yang menunjukkan tahap penguasaan murid dalam sesuatu mata pelajaran. TP 6 ialah tahap tertinggi." },
  { id: "f8", category: "Akademik", question: "Bagaimana saya boleh berjumpa guru kelas?", answer: "Sila hubungi guru kelas atau pejabat sekolah untuk menetapkan temu janji. Pertemuan biasanya diadakan selepas waktu persekolahan." },
  { id: "f9", category: "Pakaian & Persediaan", question: "Apakah pakaian yang perlu dipakai pada hari Jumaat?", answer: "Murid memakai pakaian sukan sekolah pada hari Jumaat. Rujuk halaman Maklumat Sekolah untuk garis panduan penuh." },
  { id: "f10", category: "Pakaian & Persediaan", question: "Di mana saya boleh membeli pakaian seragam sekolah?", answer: "Pakaian seragam dan baju rumah sukan boleh dibeli di koperasi sekolah pada waktu rehat atau selepas sekolah." },
  { id: "f11", category: "Keselamatan", question: "Siapakah yang boleh mengambil anak saya dari sekolah?", answer: "Hanya ibu bapa, penjaga atau individu yang didaftarkan dalam borang maklumat murid. Sila maklumkan pejabat jika ada perubahan." },
  { id: "f12", category: "Keselamatan", question: "Apakah yang berlaku jika hujan lebat semasa waktu pulang?", answer: "Murid akan menunggu di dewan atau kawasan berbumbung di bawah pengawasan guru bertugas sehingga dijemput." },
];

/* --------------------------------- Dokumen --------------------------------- */

export interface SchoolDocument {
  id: string;
  title: string;
  category: "Borang" | "Pekeliling" | "Jadual" | "Panduan";
  date: string;
  size: string;
  description: string;
}

export const documents: SchoolDocument[] = [
  { id: "d1", title: "Jadual UASA Tahun 4 – 6 (2026)", category: "Jadual", date: "2026-11-10", size: "180 KB", description: "Jadual lengkap Ujian Akhir Sesi Akademik mengikut hari dan mata pelajaran." },
  { id: "d2", title: "Borang Kebenaran Lawatan Pusat Sains Negara", category: "Borang", date: "2026-11-12", size: "95 KB", description: "Borang kebenaran ibu bapa untuk lawatan Tahun 4 pada 9 Disember 2026." },
  { id: "d3", title: "Surat Jemputan Hari Anugerah Kecemerlangan", category: "Pekeliling", date: "2026-11-12", size: "120 KB", description: "Surat rasmi jemputan ibu bapa ke majlis anugerah." },
  { id: "d4", title: "Kalendar Persekolahan 2026", category: "Jadual", date: "2026-01-05", size: "240 KB", description: "Takwim hari persekolahan, cuti dan program sepanjang tahun." },
  { id: "d5", title: "Garis Panduan Pakaian Seragam Murid", category: "Panduan", date: "2026-01-05", size: "310 KB", description: "Panduan pakaian sekolah, sukan dan unit beruniform." },
  { id: "d6", title: "Borang Permohonan Cuti Murid", category: "Borang", date: "2026-01-05", size: "70 KB", description: "Untuk memohon cuti melebihi satu hari persekolahan." },
  { id: "d7", title: "Pekeliling Waktu Pulang Awal 20 November", category: "Pekeliling", date: "2026-11-13", size: "85 KB", description: "Makluman rasmi perubahan waktu pulang murid." },
  { id: "d8", title: "Panduan Ibu Bapa: Pentaksiran Bilik Darjah", category: "Panduan", date: "2026-02-16", size: "420 KB", description: "Penerangan ringkas tentang Tahap Penguasaan (TP) dan cara membantu anak di rumah." },
];
