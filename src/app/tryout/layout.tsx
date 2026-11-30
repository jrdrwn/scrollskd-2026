import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tryout CAT SKD CPNS 2026 Acak (110 Soal • 100 Menit)",
  description:
    "Simulasi Tryout CAT SKD CPNS 2026 resmi 110 soal (30 TWK, 35 TIU, 45 TKP) dengan soal dan opsi diacak tiap sesi, timer 100/130 menit, serta analisis passing grade 65/80/166.",
  alternates: { canonical: "/tryout" },
};

export default function TryoutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
