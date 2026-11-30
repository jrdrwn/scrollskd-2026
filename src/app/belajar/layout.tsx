import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mode Belajar — 21 Materi Lengkap SKD CPNS 2026",
  description:
    "Perpustakaan 21 materi baca lengkap SKD CPNS 2026 (5 TWK, 10 TIU, 6 TKP) sesuai KepmenPANRB Nomor 674 Tahun 2026, lengkap dengan sumber primer, contoh soal, dan latihan mini.",
  alternates: { canonical: "/belajar" },
};

export default function BelajarLayout({ children }: { children: React.ReactNode }) {
  return children;
}
