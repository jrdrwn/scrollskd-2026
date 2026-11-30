import { ATURAN_SKD_2026, type Subtes } from "@/types/syllabus";
import type { AnswerRecord } from "@/store/useAppStore";

/** Ambang minimum agar estimasi skor masuk akal (bukan ekstrapolasi 1-2 jawaban). */
export const MIN_ANSWERED_PER_SUBTES = 10;
export const MIN_ANSWERED_TOTAL = 30;
/** Estimasi dari latihan tidak pernah menampilkan skor sempurna. */
const PRACTICE_CAP_RATIO = 0.98;

export interface SubtesEstimate {
  subtes: Subtes;
  answered: number;
  needMore: number;
  ready: boolean;
  avgPoints: number;
  estimated: number | null;
  passingGrade: number;
  max: number;
  message: string | null;
}

export interface ScoreEstimate {
  perSubtes: Record<Subtes, SubtesEstimate>;
  totalAnswered: number;
  totalReady: boolean;
  totalEstimated: number | null;
  totalNeedMore: number;
  totalMessage: string | null;
}

const SUBTES_LIST: Subtes[] = ["TWK", "TIU", "TKP"];

export function computeScoreEstimate(answersById: Record<string, AnswerRecord>): ScoreEstimate {
  const acc: Record<Subtes, { sum: number; count: number }> = {
    TWK: { sum: 0, count: 0 },
    TIU: { sum: 0, count: 0 },
    TKP: { sum: 0, count: 0 },
  };
  for (const r of Object.values(answersById)) {
    acc[r.subtes].sum += r.lastScore;
    acc[r.subtes].count += 1;
  }

  const perSubtes = {} as Record<Subtes, SubtesEstimate>;
  let totalAnswered = 0;
  let allSubtesReady = true;
  let sumEstimated = 0;

  for (const s of SUBTES_LIST) {
    const cfg = ATURAN_SKD_2026.subtes[s];
    const { sum, count } = acc[s];
    totalAnswered += count;
    const ready = count >= MIN_ANSWERED_PER_SUBTES;
    const needMore = Math.max(0, MIN_ANSWERED_PER_SUBTES - count);
    const avgPoints = count > 0 ? sum / count : 0;
    let estimated: number | null = null;
    if (ready) {
      const raw = Math.round(avgPoints * cfg.jumlahSoal);
      estimated = Math.min(raw, Math.floor(cfg.skorMaksimal * PRACTICE_CAP_RATIO));
      sumEstimated += estimated;
    } else {
      allSubtesReady = false;
    }
    perSubtes[s] = {
      subtes: s,
      answered: count,
      needMore,
      ready,
      avgPoints,
      estimated,
      passingGrade: cfg.passingGrade,
      max: cfg.skorMaksimal,
      message: ready
        ? null
        : `Estimasi ${s} belum tersedia — jawab ${needMore} soal ${s} lagi biar estimasinya masuk akal.`,
    };
  }

  const totalReady = totalAnswered >= MIN_ANSWERED_TOTAL && allSubtesReady;
  const totalNeedMore = Math.max(0, MIN_ANSWERED_TOTAL - totalAnswered);
  let totalMessage: string | null = null;
  if (!totalReady) {
    if (totalAnswered < MIN_ANSWERED_TOTAL) {
      totalMessage = `Estimasi skor belum tersedia — jawab ${totalNeedMore} soal lagi (minimal ${MIN_ANSWERED_TOTAL} soal total) biar estimasinya masuk akal.`;
    } else {
      const lacking = SUBTES_LIST.filter((s) => !perSubtes[s].ready)
        .map((s) => `${perSubtes[s].needMore} soal ${s}`)
        .join(" dan ");
      totalMessage = `Estimasi skor belum tersedia — jawab ${lacking} lagi biar estimasinya masuk akal.`;
    }
  }

  return {
    perSubtes,
    totalAnswered,
    totalReady,
    totalEstimated: totalReady ? sumEstimated : null,
    totalNeedMore,
    totalMessage,
  };
}

/** Ringkasan progres dari satu sumber data persisten (dipakai Rekap Mini & Statistik). */
export function computeProgressSummary(args: {
  totalAnswered: number;
  xp: number;
  answersById: Record<string, AnswerRecord>;
}) {
  let correct = 0;
  for (const r of Object.values(args.answersById)) correct += r.correctCount;
  return { answered: args.totalAnswered, correct, xp: args.xp };
}
