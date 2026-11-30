import type { OpsiHuruf, PilihanGandaQuestion, Question } from "@/types/question";
import { ATURAN_SKD_2026, type Subtes } from "@/types/syllabus";
import { createCryptoSeed, seededRandom, shuffleWithSeed } from "./utils";
import { questionContentKey } from "./question-key";
import { generateDeretQuestion, generateFiguralMatriksQuestion, generateNumerikCeritaQuestion } from "./question-generator";

/** Ketersediaan soal PG unik per subtes untuk menyusun 30/35/45 soal. */
export function getTryoutPoolInfo(staticBank: Question[]) {
  const keys = new Set<string>();
  const counts: Record<Subtes, number> = { TWK: 0, TIU: 0, TKP: 0 };
  for (const q of staticBank) {
    if (q.tipeInteraksi !== "pilihan-ganda") continue;
    const k = questionContentKey(q);
    if (keys.has(k)) continue;
    keys.add(k);
    counts[q.subtes]++;
  }
  const short = (["TWK", "TIU", "TKP"] as Subtes[])
    .map((s) => ({ subtes: s, have: counts[s], need: ATURAN_SKD_2026.subtes[s].jumlahSoal }))
    // TIU dapat ditambal soal prosedural unik, jadi tidak dianggap kurang
    .filter((x) => x.subtes !== "TIU" && x.have < x.need);
  return { counts, short, limited: short.length > 0 };
}

/** Susun ulang soal tryout dari id + urutan opsi yang tersimpan (riwayat atau sesi belum selesai). */
export function reconstructPrepared(
  questionIds: string[],
  optionOrders: Record<string, OpsiHuruf[]>,
  byId: Record<string, Question>
): PreparedTryoutQuestion[] {
  const prepared: PreparedTryoutQuestion[] = [];
  for (const qid of questionIds) {
    const q = byId[qid];
    if (!q || q.tipeInteraksi !== "pilihan-ganda") continue;
    const order = optionOrders[qid] ?? LETTERS;
    const displayedOpsi: Record<OpsiHuruf, string> = {
      A: q.opsi[order[0]!],
      B: q.opsi[order[1]!],
      C: q.opsi[order[2]!],
      D: q.opsi[order[3]!],
      E: q.opsi[order[4]!],
    };
    let displayedKunci: OpsiHuruf | undefined;
    let displayedSkorOpsi: [number, number, number, number, number] | undefined;
    if (q.subtes === "TKP" && q.skorOpsi) {
      displayedSkorOpsi = order.map((origL) => q.skorOpsi![LETTERS.indexOf(origL)]!) as [
        number,
        number,
        number,
        number,
        number,
      ];
    } else if (q.kunciJawaban) {
      displayedKunci = LETTERS[order.indexOf(q.kunciJawaban)]!;
    }
    prepared.push({ original: q, optionOrder: order, displayedOpsi, displayedKunci, displayedSkorOpsi });
  }
  return prepared;
}

export interface PreparedTryoutQuestion {
  original: PilihanGandaQuestion;
  /** Mapping from displayed letter (A..E) -> original letter (A..E) */
  optionOrder: OpsiHuruf[];
  displayedOpsi: Record<OpsiHuruf, string>;
  /** For TWK/TIU: displayed letter that is correct */
  displayedKunci?: OpsiHuruf;
  /** For TKP: score per displayed A..E */
  displayedSkorOpsi?: [number, number, number, number, number];
}

export interface TryoutSession {
  seed: number;
  durasiMenit: 100 | 130;
  questions: PreparedTryoutQuestion[];
  isLimitedBank: boolean;
}

const LETTERS: OpsiHuruf[] = ["A", "B", "C", "D", "E"];

function pickSubtesQuestions(
  pool: PilihanGandaQuestion[],
  needed: number,
  previousIds: Set<string>,
  rng: () => number
): PilihanGandaQuestion[] {
  const unseen = shuffleWithSeed(
    pool.filter((q) => !previousIds.has(q.id)),
    rng
  );
  const seen = shuffleWithSeed(
    pool.filter((q) => previousIds.has(q.id)),
    rng
  );
  return [...unseen, ...seen].slice(0, needed);
}

export function buildRandomTryoutSession(
  staticBank: Question[],
  previousTryoutQuestionIds: string[],
  durasiMenit: 100 | 130,
  explicitSeed?: number
): TryoutSession {
  const seed = explicitSeed ?? createCryptoSeed();
  const rng = seededRandom(seed);
  const prevSet = new Set(previousTryoutQuestionIds);

  const pgBySubtes: Record<Subtes, PilihanGandaQuestion[]> = {
    TWK: [],
    TIU: [],
    TKP: [],
  };

  const seenKeys = new Set<string>();
  for (const q of staticBank) {
    if (q.tipeInteraksi === "pilihan-ganda") {
      const key = questionContentKey(q);
      if (seenKeys.has(key)) continue; // tidak boleh ada soal berisi sama dalam satu tryout
      seenKeys.add(key);
      pgBySubtes[q.subtes].push(q);
    }
  }

  // Top up TIU dengan PG prosedural segar bila bank kurang (tetap unik; tidak mengulang soal).
  let genIdx = 1;
  while (pgBySubtes.TIU.length < ATURAN_SKD_2026.subtes.TIU.jumlahSoal && genIdx < 300) {
    const g =
      genIdx % 3 === 0
        ? generateDeretQuestion(seed + genIdx * 97, false)
        : genIdx % 3 === 1
          ? generateNumerikCeritaQuestion(seed + genIdx * 131, false)
          : generateFiguralMatriksQuestion(seed + genIdx * 173, false);
    if (g.tipeInteraksi === "pilihan-ganda") {
      const key = questionContentKey(g);
      if (!seenKeys.has(key)) {
        seenKeys.add(key);
        pgBySubtes.TIU.push(g);
      }
    }
    genIdx++;
  }

  const pickedTwk = pickSubtesQuestions(
    pgBySubtes.TWK,
    ATURAN_SKD_2026.subtes.TWK.jumlahSoal,
    prevSet,
    rng
  );
  const pickedTiu = pickSubtesQuestions(
    pgBySubtes.TIU,
    ATURAN_SKD_2026.subtes.TIU.jumlahSoal,
    prevSet,
    rng
  );
  const pickedTkp = pickSubtesQuestions(
    pgBySubtes.TKP,
    ATURAN_SKD_2026.subtes.TKP.jumlahSoal,
    prevSet,
    rng
  );

  // Combine and shuffle overall order (or keep subtes blocks shuffled internally; prompt says "acak urutan soalnya")
  const combined = shuffleWithSeed([...pickedTwk, ...pickedTiu, ...pickedTkp], rng);
  const isLimitedBank = combined.length < ATURAN_SKD_2026.totalSoal;

  const prepared: PreparedTryoutQuestion[] = combined.map((q) => {
    const optionOrder = shuffleWithSeed(LETTERS, rng);
    const displayedOpsi: Record<OpsiHuruf, string> = {
      A: q.opsi[optionOrder[0]!],
      B: q.opsi[optionOrder[1]!],
      C: q.opsi[optionOrder[2]!],
      D: q.opsi[optionOrder[3]!],
      E: q.opsi[optionOrder[4]!],
    };

    let displayedKunci: OpsiHuruf | undefined;
    let displayedSkorOpsi: [number, number, number, number, number] | undefined;

    if (q.subtes === "TKP" && q.skorOpsi) {
      const scores = optionOrder.map((origLetter) => {
        const origIdx = LETTERS.indexOf(origLetter);
        return q.skorOpsi![origIdx]!;
      }) as [number, number, number, number, number];
      displayedSkorOpsi = scores;
    } else if (q.kunciJawaban) {
      const pos = optionOrder.indexOf(q.kunciJawaban);
      displayedKunci = LETTERS[pos]!;
    }

    return {
      original: q,
      optionOrder,
      displayedOpsi,
      displayedKunci,
      displayedSkorOpsi,
    };
  });

  return {
    seed,
    durasiMenit,
    questions: prepared,
    isLimitedBank,
  };
}

export function gradeTryoutSession(
  questions: PreparedTryoutQuestion[],
  userAnswers: Record<string, OpsiHuruf>
) {
  const scores = { TWK: 0, TIU: 0, TKP: 0, total: 0 };

  for (const item of questions) {
    const chosen = userAnswers[item.original.id];
    if (!chosen) continue;

    if (item.original.subtes === "TKP" && item.displayedSkorOpsi) {
      const idx = LETTERS.indexOf(chosen);
      scores.TKP += item.displayedSkorOpsi[idx] ?? 0;
    } else if (chosen === item.displayedKunci) {
      scores[item.original.subtes] += 5;
    }
  }

  scores.total = scores.TWK + scores.TIU + scores.TKP;
  const lulusUmum =
    scores.TWK >= ATURAN_SKD_2026.subtes.TWK.passingGrade &&
    scores.TIU >= ATURAN_SKD_2026.subtes.TIU.passingGrade &&
    scores.TKP >= ATURAN_SKD_2026.subtes.TKP.passingGrade;

  return { scores, lulusUmum };
}
