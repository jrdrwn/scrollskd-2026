import type { LearningMaterial } from "@/types/material";
import { deepCleanStrings } from "@/lib/tex";
import { MATERI_TWK } from "./twk";
import { MATERI_TIU_VN } from "./tiu-vn";
import { MATERI_TIU_FIGURAL } from "./tiu-figural";
import { MATERI_TKP } from "./tkp";

/**
 * Semua string melewati texToUnicode sehingga rumus selalu tampil sebagai simbol
 * yang terbaca (→, ×, ², ½, dst.), tanpa "$" atau perintah TeX mentah.
 */
export const ALL_MATERIALS: LearningMaterial[] = deepCleanStrings([
  ...MATERI_TWK,
  ...MATERI_TIU_VN,
  ...MATERI_TIU_FIGURAL,
  ...MATERI_TKP,
]);

export const MATERIAL_BY_ID: Record<string, LearningMaterial> = Object.fromEntries(
  ALL_MATERIALS.map((m) => [m.id, m])
);

export const MATERIAL_BY_TOPIK: Record<string, LearningMaterial> = Object.fromEntries(
  ALL_MATERIALS.map((m) => [m.topik, m])
);

export function getMaterialAndBab(materiId: string, babMateriId: string) {
  const materi = MATERIAL_BY_ID[materiId];
  const bab = materi?.isiBab.find((b) => b.id === babMateriId);
  return { materi, bab };
}
