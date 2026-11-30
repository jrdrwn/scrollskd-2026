import type { FiguralCellSpec, FiguralSpec } from "./figural";
import type { Subtes, TopikResmi2026 } from "./syllabus";

export type TipeInteraksi =
  | "pilihan-ganda"
  | "drag-urutkan"
  | "drag-pasangkan"
  | "drag-susun"
  | "isian-ketik"
  | "benar-salah-cepat";

export type TingkatKesulitan = "mudah" | "sedang" | "sulit" | "HOTS";

export type OpsiHuruf = "A" | "B" | "C" | "D" | "E";

export interface PembahasanSalah {
  kenapaBisaSalah: string;
  kenapaJawabanBenarTepat: string;
  kenapaPengecohTerdekatSalah: string;
  trik: string;
  perbandinganTkp?: string;
}

export interface QuestionBase {
  id: string;
  subtes: Subtes;
  topik: TopikResmi2026;
  subtopik: string;
  tipeInteraksi: TipeInteraksi;
  kesulitan: TingkatKesulitan;
  pertanyaan: string;
  figuralSvg?: FiguralSpec;
  /** ONLY for correct answers (or TKP poin 5): concise, max 5 sentences */
  pembahasan: string;
  trik: string;
  estimasiDetik: number;
  /** REQUIRED for all questions: structured 4-part detailed explanation when wrong or TKP < 5 */
  pembahasanSalah: PembahasanSalah;
  /** REQUIRED: id of LearningMaterial */
  materiId: string;
  /** REQUIRED: id of BabMateri inside that LearningMaterial */
  babMateriId: string;
  babMateriIdKedua?: string;
  isGenerated?: boolean;
}

export interface PilihanGandaQuestion extends QuestionBase {
  tipeInteraksi: "pilihan-ganda";
  opsi: Record<OpsiHuruf, string>;
  /** Required for TWK and TIU */
  kunciJawaban?: OpsiHuruf;
  /** Required for TKP: permutation of [1,2,3,4,5] corresponding to A..E */
  skorOpsi?: [number, number, number, number, number];
}

export interface DragUrutkanQuestion extends QuestionBase {
  tipeInteraksi: "drag-urutkan";
  potongan: { id: string; teks: string }[];
  urutanBenar: string[];
}

export interface DragPasangkanQuestion extends QuestionBase {
  tipeInteraksi: "drag-pasangkan";
  pasangan: {
    id: string;
    kiri: string;
    kanan: string;
    kiriSvg?: FiguralCellSpec;
  }[];
}

export interface DragSusunQuestion extends QuestionBase {
  tipeInteraksi: "drag-susun";
  modeSusun: "matriks" | "serial" | "kalimat";
  potonganSusun: {
    id: string;
    teks?: string;
    svg?: FiguralCellSpec;
  }[];
  susunanBenar: string[];
  selTarget?: { row: number; col: number };
}

export interface IsianKetikQuestion extends QuestionBase {
  tipeInteraksi: "isian-ketik";
  jawabanDiterima: string[];
  jenisKeyboard: "numerik" | "teks" | "simbol";
  placeholder?: string;
  satuan?: string;
}

export interface BenarSalahCepatQuestion extends QuestionBase {
  tipeInteraksi: "benar-salah-cepat";
  pernyataan: string;
  nilaiBenar: boolean;
}

export type Question =
  | PilihanGandaQuestion
  | DragUrutkanQuestion
  | DragPasangkanQuestion
  | DragSusunQuestion
  | IsianKetikQuestion
  | BenarSalahCepatQuestion;
