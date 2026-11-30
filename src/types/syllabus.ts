export type Subtes = "TWK" | "TIU" | "TKP";

export const TOPIK_TWK_2026 = [
  "Nasionalisme",
  "Integritas",
  "Bela negara",
  "Empat konsensus kebangsaan",
  "Bahasa Indonesia",
] as const;

export const TOPIK_TIU_VERBAL_2026 = [
  "Silogisme",
  "Penalaran induktif",
  "Analitis",
] as const;

export const TOPIK_TIU_NUMERIK_2026 = [
  "Berhitung",
  "Deret angka",
  "Perbandingan kuantitatif",
  "Soal cerita",
] as const;

export const TOPIK_TIU_FIGURAL_2026 = [
  "Serial",
  "Analogi",
  "Penalaran matriks",
] as const;

export const TOPIK_TIU_2026 = [
  ...TOPIK_TIU_VERBAL_2026,
  ...TOPIK_TIU_NUMERIK_2026,
  ...TOPIK_TIU_FIGURAL_2026,
] as const;

export const TOPIK_TKP_2026 = [
  "Pelayanan publik",
  "Jejaring kerja",
  "Sosial budaya",
  "Adaptasi terhadap perkembangan teknologi informasi dan komunikasi",
  "Profesionalisme",
  "Anti radikalisme",
] as const;

export const ALL_TOPIK_2026 = [
  ...TOPIK_TWK_2026,
  ...TOPIK_TIU_2026,
  ...TOPIK_TKP_2026,
] as const;

export type TopikTWK = (typeof TOPIK_TWK_2026)[number];
export type TopikTIU = (typeof TOPIK_TIU_2026)[number];
export type TopikTKP = (typeof TOPIK_TKP_2026)[number];
export type TopikResmi2026 = (typeof ALL_TOPIK_2026)[number];

export interface TopikMeta {
  topik: TopikResmi2026;
  slug: string;
  subtes: Subtes;
  kelompok?: "Verbal" | "Numerik" | "Figural";
  labelPendek: string;
  /** Label tampilan kanonis — satu-satunya nama topik yang boleh tampil di UI. */
  label: string;
  bobotUjian: number; // perkiraan jumlah soal dari 110 untuk rekomendasi urutan belajar
}

const RAW_TOPIK_META: Omit<TopikMeta, "label">[] = [
  // TWK (30 soal)
  { topik: "Nasionalisme", slug: "nasionalisme", subtes: "TWK", labelPendek: "Nasionalisme", bobotUjian: 6 },
  { topik: "Integritas", slug: "integritas", subtes: "TWK", labelPendek: "Integritas", bobotUjian: 6 },
  { topik: "Bela negara", slug: "bela-negara", subtes: "TWK", labelPendek: "Bela Negara", bobotUjian: 6 },
  { topik: "Empat konsensus kebangsaan", slug: "empat-konsensus-kebangsaan", subtes: "TWK", labelPendek: "4 Konsensus", bobotUjian: 7 },
  { topik: "Bahasa Indonesia", slug: "bahasa-indonesia", subtes: "TWK", labelPendek: "Bahasa Indonesia", bobotUjian: 5 },
  // TIU Verbal
  { topik: "Silogisme", slug: "silogisme", subtes: "TIU", kelompok: "Verbal", labelPendek: "Silogisme", bobotUjian: 4 },
  { topik: "Penalaran induktif", slug: "penalaran-induktif", subtes: "TIU", kelompok: "Verbal", labelPendek: "Penalaran Induktif", bobotUjian: 4 },
  { topik: "Analitis", slug: "analitis", subtes: "TIU", kelompok: "Verbal", labelPendek: "Analitis", bobotUjian: 4 },
  // TIU Numerik
  { topik: "Berhitung", slug: "berhitung", subtes: "TIU", kelompok: "Numerik", labelPendek: "Berhitung", bobotUjian: 4 },
  { topik: "Deret angka", slug: "deret-angka", subtes: "TIU", kelompok: "Numerik", labelPendek: "Deret Angka", bobotUjian: 4 },
  { topik: "Perbandingan kuantitatif", slug: "perbandingan-kuantitatif", subtes: "TIU", kelompok: "Numerik", labelPendek: "Perbandingan", bobotUjian: 3 },
  { topik: "Soal cerita", slug: "soal-cerita", subtes: "TIU", kelompok: "Numerik", labelPendek: "Soal Cerita", bobotUjian: 4 },
  // TIU Figural
  { topik: "Serial", slug: "serial", subtes: "TIU", kelompok: "Figural", labelPendek: "Figural Serial", bobotUjian: 3 },
  { topik: "Analogi", slug: "analogi", subtes: "TIU", kelompok: "Figural", labelPendek: "Figural Analogi", bobotUjian: 2 },
  { topik: "Penalaran matriks", slug: "penalaran-matriks", subtes: "TIU", kelompok: "Figural", labelPendek: "Penalaran Matriks", bobotUjian: 3 },
  // TKP (45 soal)
  { topik: "Pelayanan publik", slug: "pelayanan-publik", subtes: "TKP", labelPendek: "Pelayanan Publik", bobotUjian: 8 },
  { topik: "Jejaring kerja", slug: "jejaring-kerja", subtes: "TKP", labelPendek: "Jejaring Kerja", bobotUjian: 7 },
  { topik: "Sosial budaya", slug: "sosial-budaya", subtes: "TKP", labelPendek: "Sosial Budaya", bobotUjian: 7 },
  { topik: "Adaptasi terhadap perkembangan teknologi informasi dan komunikasi", slug: "adaptasi-tik", subtes: "TKP", labelPendek: "Adaptasi TIK", bobotUjian: 8 },
  { topik: "Profesionalisme", slug: "profesionalisme", subtes: "TKP", labelPendek: "Profesionalisme", bobotUjian: 8 },
  { topik: "Anti radikalisme", slug: "anti-radikalisme", subtes: "TKP", labelPendek: "Anti Radikalisme", bobotUjian: 7 },
];

/** REGISTRY TOPIK KANONIS: sumber tunggal label topik untuk seluruh halaman. */
export const TOPIK_LABEL: Record<TopikResmi2026, string> = {
  Nasionalisme: "Nasionalisme",
  Integritas: "Integritas",
  "Bela negara": "Bela Negara",
  "Empat konsensus kebangsaan": "Empat Konsensus Kebangsaan",
  "Bahasa Indonesia": "Bahasa Indonesia",
  Silogisme: "Silogisme",
  "Penalaran induktif": "Penalaran Induktif",
  Analitis: "Analitis",
  Berhitung: "Berhitung",
  "Deret angka": "Deret Angka",
  "Perbandingan kuantitatif": "Perbandingan Kuantitatif",
  "Soal cerita": "Soal Cerita",
  Serial: "Serial",
  Analogi: "Analogi",
  "Penalaran matriks": "Penalaran Matriks",
  "Pelayanan publik": "Pelayanan Publik",
  "Jejaring kerja": "Jejaring Kerja",
  "Sosial budaya": "Sosial Budaya",
  "Adaptasi terhadap perkembangan teknologi informasi dan komunikasi":
    "Adaptasi terhadap Perkembangan Teknologi Informasi dan Komunikasi",
  Profesionalisme: "Profesionalisme",
  "Anti radikalisme": "Anti Radikalisme",
};

export const TOPIK_META_LIST: TopikMeta[] = RAW_TOPIK_META.map((m) => ({
  ...m,
  label: TOPIK_LABEL[m.topik],
}));

/** Label tampilan topik dari nama resmi (atau slug). Selalu dari registry. */
export function topicLabel(topik: string): string {
  const byName = (TOPIK_LABEL as Record<string, string>)[topik];
  if (byName) return byName;
  const bySlug = TOPIK_META_LIST.find((m) => m.slug === topik);
  return bySlug?.label ?? topik;
}

export const TOPIK_BY_SLUG: Record<string, TopikMeta> = Object.fromEntries(
  TOPIK_META_LIST.map((m) => [m.slug, m])
);

export const TOPIK_BY_NAME: Record<TopikResmi2026, TopikMeta> = Object.fromEntries(
  TOPIK_META_LIST.map((m) => [m.topik, m])
) as Record<TopikResmi2026, TopikMeta>;

export const ATURAN_SKD_2026 = {
  dasarHukum: "KepmenPANRB Nomor 674 Tahun 2026",
  totalSoal: 110,
  durasiMenitUmum: 100,
  durasiMenitDisabilitasNetra: 130,
  skorMaksimalTotal: 550,
  subtes: {
    TWK: { jumlahSoal: 30, skorMaksimal: 150, passingGrade: 65, proporsiPersen: 27 },
    TIU: { jumlahSoal: 35, skorMaksimal: 175, passingGrade: 80, proporsiPersen: 32 },
    TKP: { jumlahSoal: 45, skorMaksimal: 225, passingGrade: 166, proporsiPersen: 41 },
  },
  kebutuhanKhusus: {
    cumlaudeDiaspora: { kumulatifMin: 311, tiuMin: 85 },
    disabilitasPapua: { kumulatifMin: 286, tiuMin: 60 },
  },
} as const;

export const LEVEL_ASN = [
  { level: 1, nama: "Calon Pengabdi", minXp: 0 },
  { level: 2, nama: "Pengabdi Muda", minXp: 500 },
  { level: 3, nama: "Pengabdi Terampil", minXp: 1000 },
  { level: 4, nama: "Pengabdi Ahli", minXp: 1500 },
  { level: 5, nama: "Abdi Negara Siap CAT", minXp: 2000 },
] as const;

export function getLevelFromXp(xp: number) {
  let current: (typeof LEVEL_ASN)[number] = LEVEL_ASN[0];
  for (const lvl of LEVEL_ASN) {
    if (xp >= lvl.minXp) current = lvl;
  }
  const next = LEVEL_ASN.find((l) => l.level === current.level + 1) ?? null;
  return { current, next };
}
