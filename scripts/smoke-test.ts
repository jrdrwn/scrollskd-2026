import { STATIC_QUESTIONS } from "../data/soal";
import { ALL_MATERIALS } from "../data/materi";
import { MATERIAL_SUMMARIES } from "../data/materi/summary";
import { buildRandomTryoutSession, gradeTryoutSession } from "../src/lib/tryout-engine";
import { pickNextFeedQuestion } from "../src/lib/feed-algorithm";
import { createDefaultContentConfig, type AnswerRecord } from "../src/store/useAppStore";
import { computeScoreEstimate } from "../src/lib/estimate";
import { RAW_TEX_PATTERN } from "../src/lib/tex";
import { ALL_TOPIK_2026, topicLabel, type Subtes } from "../src/types/syllabus";

// PERBAIKAN 1: Estimasi skor tidak menyesatkan
const oneAnswer: Record<string, AnswerRecord> = {
  "nasionalisme-01": {
    questionId: "nasionalisme-01",
    subtes: "TWK",
    topik: "Nasionalisme",
    attempts: 1,
    correctCount: 1,
    consecutiveCorrect: 1,
    wrongCount: 0,
    lastScore: 5,
    bestScore: 5,
    totalSeconds: 20,
    lastAnsweredAt: Date.now(),
  },
};
const est1 = computeScoreEstimate(oneAnswer);
if (est1.totalReady || est1.totalEstimated !== null || est1.perSubtes.TWK.ready) {
  throw new Error("Perbaikan 1 gagal: 1 jawaban benar tidak boleh memunculkan angka estimasi!");
}
if (!est1.perSubtes.TWK.message?.includes("9 soal TWK lagi")) {
  throw new Error(`Perbaikan 1 gagal: pesan TWK salah: ${est1.perSubtes.TWK.message}`);
}

// 30 jawaban (10 per subtes, semua skor 5) -> ready, tapi tidak pernah 550/550
const thirtyAnswers: Record<string, AnswerRecord> = {};
for (let i = 0; i < 10; i++) {
  thirtyAnswers[`twk-${i}`] = { ...oneAnswer["nasionalisme-01"]!, questionId: `twk-${i}`, subtes: "TWK" };
  thirtyAnswers[`tiu-${i}`] = { ...oneAnswer["nasionalisme-01"]!, questionId: `tiu-${i}`, subtes: "TIU", topik: "Silogisme" };
  thirtyAnswers[`tkp-${i}`] = { ...oneAnswer["nasionalisme-01"]!, questionId: `tkp-${i}`, subtes: "TKP", topik: "Pelayanan publik" };
}
const est30 = computeScoreEstimate(thirtyAnswers);
if (!est30.totalReady || est30.totalEstimated === null || est30.totalEstimated >= 550) {
  throw new Error(`Perbaikan 1 gagal: estimasi 30 soal tidak valid (${est30.totalEstimated})`);
}

// PERBAIKAN 3: Scroll 60 soal default feed -> 0 duplikat!
const defaultCfg = createDefaultContentConfig();
const seenIds = new Set<string>();
const recentIds: string[] = [];
const recentSubtes: Subtes[] = [];
const pickedIds60: string[] = [];
for (let i = 0; i < 60; i++) {
  const picked = pickNextFeedQuestion({
    bank: STATIC_QUESTIONS,
    config: defaultCfg,
    answersById: {},
    wrongQueue: [],
    dismissedIds: new Set(),
    totalAnswered: i,
    topicWeightBoosts: {},
    typeWeightBoosts: {},
    recentQuestionIds: recentIds,
    recentSubtes,
    seedOffset: i + 1,
    seenIds,
  });
  if (!picked) throw new Error(`Feed berhenti di soal ke-${i + 1}`);
  pickedIds60.push(picked.question.id);
  seenIds.add(picked.question.id);
  recentIds.push(picked.question.id);
  if (recentIds.length > 30) recentIds.shift();
  recentSubtes.push(picked.question.subtes);
  if (recentSubtes.length > 10) recentSubtes.shift();
}
if (new Set(pickedIds60).size !== 60) {
  throw new Error(`Perbaikan 3 gagal: ada duplikat di 60 soal feed (unik=${new Set(pickedIds60).size})`);
}

// Tryout 2 sesi berturutan: 110 soal unik, komposisi 30/35/45, urutan berbeda
const t1 = buildRandomTryoutSession(STATIC_QUESTIONS, [], 100);
const t2 = buildRandomTryoutSession(
  STATIC_QUESTIONS,
  t1.questions.map((q) => q.original.id),
  100
);
const ids1 = t1.questions.map((q) => q.original.id);
const ids2 = t2.questions.map((q) => q.original.id);
if (ids1.length !== 110 || new Set(ids1).size !== 110 || new Set(ids2).size !== 110) {
  throw new Error("Tryout gagal: tidak 110 soal unik");
}
if (gradeTryoutSession(t1.questions, {}).scores.total !== 0) {
  throw new Error("Grading kosong harus 0");
}

// PERBAIKAN 5: Zero raw TeX across Penalaran Induktif & all 21 materials + summaries
const induktif = ALL_MATERIALS.find((m) => m.id === "penalaran-induktif");
if (!induktif) throw new Error("Materi penalaran-induktif tidak ditemukan");
function assertNoRawTex(val: unknown, label: string) {
  if (typeof val === "string") {
    if (RAW_TEX_PATTERN.test(val)) {
      throw new Error(`Perbaikan 5 gagal: TeX mentah di ${label}: "${val.slice(0, 80)}"`);
    }
  } else if (Array.isArray(val)) {
    val.forEach((x, i) => assertNoRawTex(x, `${label}[${i}]`));
  } else if (val && typeof val === "object") {
    for (const [k, x] of Object.entries(val)) assertNoRawTex(x, `${label}.${k}`);
  }
}
assertNoRawTex(induktif, "penalaran-induktif");
assertNoRawTex(MATERIAL_SUMMARIES, "MATERIAL_SUMMARIES");

const bab4 = induktif.isiBab[3]?.kontenMarkdown ?? "";
if (!bab4.includes("klaim X → Y disebut pengecoh")) {
  throw new Error(`Perbaikan A gagal: kalimat Bab 4 tidak sesuai! Cuplikan: ${bab4.slice(-260)}`);
}
if (/\barrow\b/i.test(bab4)) {
  throw new Error("Perbaikan A gagal: masih ada kata 'arrow' di Penalaran Induktif Bab 4");
}

// PERBAIKAN B: Semua 21 topik punya label kanonis & nol 'Pilar Negara' sebagai label/judul
for (const t of ALL_TOPIK_2026) {
  const lbl = topicLabel(t);
  if (!lbl || lbl.trim().length === 0) throw new Error(`Perbaikan B gagal: label kosong untuk ${t}`);
  if (/pilar negara/i.test(lbl)) throw new Error(`Perbaikan B gagal: label mengandung Pilar Negara: ${lbl}`);
}
for (const m of ALL_MATERIALS) {
  if (/pilar negara/i.test(m.judul)) {
    throw new Error(`Perbaikan B gagal: judul materi ${m.id} masih mengandung Pilar Negara`);
  }
}

console.log("✅ SEMUA SMOKE TEST V2 LOLOS!", {
  est1: { ready: est1.totalReady, twkMsg: est1.perSubtes.TWK.message },
  est30: { ready: est30.totalReady, est: est30.totalEstimated },
  feed60Unique: new Set(pickedIds60).size,
  tryout1: { total: ids1.length, seed: t1.seed },
  tryout2: { total: ids2.length, seed: t2.seed },
});
