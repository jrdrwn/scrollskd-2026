import fs from "fs";
import { ALL_MATERIALS } from "../data/materi";

const summaries = ALL_MATERIALS.map((m) => ({
  id: m.id,
  subtes: m.subtes,
  topik: m.topik,
  judul: m.judul,
  estimasiMenitBaca: m.estimasiMenitBaca,
  tujuanBelajar: m.tujuanBelajar,
  babCount: m.isiBab.length,
  rangkumanSatuMenit: m.rangkumanSatuMenit,
  babs: m.isiBab.map((b) => ({ id: b.id, subjudul: b.subjudul })),
}));

const out = `import type { Subtes, TopikResmi2026 } from "@/types/syllabus";

export interface MaterialSummary {
  id: string;
  subtes: Subtes;
  topik: TopikResmi2026;
  judul: string;
  estimasiMenitBaca: number;
  tujuanBelajar: string;
  babCount: number;
  rangkumanSatuMenit: string;
  babs: { id: string; subjudul: string }[];
}

export const MATERIAL_SUMMARIES: MaterialSummary[] = ${JSON.stringify(summaries, null, 2)};

export const MATERIAL_SUMMARY_BY_ID: Record<string, MaterialSummary> = Object.fromEntries(
  MATERIAL_SUMMARIES.map((m) => [m.id, m])
);

export function getMaterialAndBabSummary(materiId: string, babMateriId: string) {
  const materi = MATERIAL_SUMMARY_BY_ID[materiId];
  const bab = materi?.babs.find((b) => b.id === babMateriId);
  return { materi, bab };
}
`;

fs.writeFileSync("data/materi/summary.ts", out, "utf8");
console.log(`Generated data/materi/summary.ts (${summaries.length} entries, ${out.length} bytes)`);
