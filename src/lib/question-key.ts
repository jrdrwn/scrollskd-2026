import type { Question } from "@/types/question";

function norm(s: string): string {
  return s
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[.,;:!?\s]+$/g, "")
    .trim();
}

/**
 * Kunci isi soal untuk mendeteksi duplikat: teks soal + semua pilihan/komponen jawaban,
 * dinormalisasi (abaikan huruf besar/kecil, spasi berlebih, tanda baca di ujung kalimat).
 */
export function questionContentKey(q: Question): string {
  const stem = norm(q.pertanyaan);
  switch (q.tipeInteraksi) {
    case "pilihan-ganda":
      return `${q.subtes}|${stem}|${(["A", "B", "C", "D", "E"] as const)
        .map((l) => norm(q.opsi[l]))
        .sort()
        .join("|")}`;
    case "drag-urutkan":
      return `${q.subtes}|${stem}|${q.potongan.map((p) => norm(p.teks)).sort().join("|")}`;
    case "drag-pasangkan":
      return `${q.subtes}|${stem}|${q.pasangan
        .map((p) => `${norm(p.kiri)}=${norm(p.kanan)}`)
        .sort()
        .join("|")}`;
    case "drag-susun":
      return `${q.subtes}|${stem}|${q.potonganSusun.map((p) => norm(p.teks ?? p.id)).sort().join("|")}`;
    case "isian-ketik":
      return `${q.subtes}|${stem}|${q.jawabanDiterima.map(norm).sort().join("|")}`;
    case "benar-salah-cepat":
      return `${q.subtes}|${stem}|${norm(q.pernyataan)}`;
  }
}

/** Buang entri dengan id sama ATAU isi sama; urutan pertama dipertahankan. */
export function dedupeQuestions<T extends Question>(list: T[]): T[] {
  const ids = new Set<string>();
  const keys = new Set<string>();
  const out: T[] = [];
  for (const q of list) {
    const key = questionContentKey(q);
    if (ids.has(q.id) || keys.has(key)) continue;
    ids.add(q.id);
    keys.add(key);
    out.push(q);
  }
  return out;
}
