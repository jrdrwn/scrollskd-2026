import { STATIC_QUESTIONS } from "../data/soal";
import { buildRandomTryoutSession, gradeTryoutSession } from "../src/lib/tryout-engine";
import { pickNextFeedQuestion } from "../src/lib/feed-algorithm";
import { createDefaultContentConfig } from "../src/store/useAppStore";
import type { Subtes } from "../src/types/syllabus";

// 1. Test Tryout Randomization & Composition (2 consecutive sessions)
const t1 = buildRandomTryoutSession(STATIC_QUESTIONS, [], 100);
const t2 = buildRandomTryoutSession(
  STATIC_QUESTIONS,
  t1.questions.map((q) => q.original.id),
  100
);

const ids1 = t1.questions.map((q) => q.original.id);
const ids2 = t2.questions.map((q) => q.original.id);
const sub1 = {
  TWK: t1.questions.filter((q) => q.original.subtes === "TWK").length,
  TIU: t1.questions.filter((q) => q.original.subtes === "TIU").length,
  TKP: t1.questions.filter((q) => q.original.subtes === "TKP").length,
};
const samePos = ids1.filter((id, i) => ids2[i] === id).length;
const overlap = ids1.filter((id) => ids2.includes(id)).length;

if (ids1.length !== 110 || new Set(ids1).size !== 110) {
  throw new Error(`Tryout 1 harus 110 soal unik, dapat ${ids1.length} (unik ${new Set(ids1).size})`);
}
if (sub1.TWK !== 30 || sub1.TIU !== 35 || sub1.TKP !== 45) {
  throw new Error(`Komposisi tryout salah: ${JSON.stringify(sub1)}`);
}
if (t1.seed === t2.seed || samePos > 20) {
  throw new Error(`Tryout tidak teracak: seed1=${t1.seed}, seed2=${t2.seed}, samePos=${samePos}`);
}

const sampleGrade = gradeTryoutSession(t1.questions, {});
if (sampleGrade.scores.total !== 0) {
  throw new Error("Grading kosong harus 0");
}

// 2. Test Unlimited Feed (120 questions) + Hard Filter Compliance (TWK disabled)
const cfg = createDefaultContentConfig();
cfg.enabledSubtes.TWK = false;
const recentIds: string[] = [];
const recentSubtes: Subtes[] = [];
for (let i = 0; i < 120; i++) {
  const picked = pickNextFeedQuestion({
    bank: STATIC_QUESTIONS,
    config: cfg,
    answersById: {},
    wrongQueue: [],
    dismissedIds: new Set(),
    totalAnswered: i,
    topicWeightBoosts: {},
    typeWeightBoosts: {},
    recentQuestionIds: recentIds,
    recentSubtes,
    seedOffset: i + 1,
  });
  if (!picked) throw new Error(`Feed berhenti di soal ke-${i + 1}`);
  if (picked.question.subtes === "TWK") {
    throw new Error(`Filter gagal: TWK muncul padahal dimatikan (soal ke-${i + 1})`);
  }
  recentIds.push(picked.question.id);
  if (recentIds.length > 30) recentIds.shift();
  recentSubtes.push(picked.question.subtes);
  if (recentSubtes.length > 10) recentSubtes.shift();
}

console.log("✅ TRYOUT CHECK LOLOS:", {
  total: ids1.length,
  subtes: sub1,
  seed1: t1.seed,
  seed2: t2.seed,
  overlapAntarSesi: overlap,
  posisiSama: samePos,
});
console.log("✅ FEED 120 SOAL UNLIMITED + HARD FILTER (TWK OFF) LOLOS!");
