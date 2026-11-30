import { topicLabel } from "@/types/syllabus";
import type { Question, TingkatKesulitan, TipeInteraksi } from "@/types/question";
import { ALL_TOPIK_2026, type Subtes, type TopikResmi2026 } from "@/types/syllabus";
import type { AnswerRecord, ContentFilterConfig, WrongQueueItem } from "@/store/useAppStore";
import { generateProceduralQuestion } from "./question-generator";

export interface FeedCardItem {
  key: string;
  kind: "question" | "recap" | "materi-60s" | "break-reminder";
  question?: Question;
  reasonLabel?: string;
  reasonDetail?: string;
  materiId?: string;
}

export interface FeedGenerationContext {
  bank: Question[];
  config: ContentFilterConfig;
  answersById: Record<string, AnswerRecord>;
  wrongQueue: WrongQueueItem[];
  dismissedIds: Set<string>;
  totalAnswered: number;
  topicWeightBoosts: Record<string, number>;
  typeWeightBoosts: Record<string, number>;
  recentQuestionIds: string[];
  recentSubtes: Subtes[];
  seedOffset: number;
  /**
   * Id soal yang sudah tampil di sesi feed ini. Soal tidak boleh tampil lagi sebelum seluruh
   * soal untuk filter aktif habis terputar; set ini dikosongkan otomatis untuk putaran baru.
   */
  seenIds?: Set<string>;
}

export function getTopicAccuracyMap(answersById: Record<string, AnswerRecord>) {
  const map = new Map<TopikResmi2026, { attempts: number; correct: number; accuracy: number }>();
  for (const t of ALL_TOPIK_2026) {
    map.set(t, { attempts: 0, correct: 0, accuracy: 0 });
  }
  for (const rec of Object.values(answersById)) {
    const cur = map.get(rec.topik);
    if (!cur) continue;
    cur.attempts += rec.attempts;
    cur.correct += rec.correctCount;
  }
  for (const [, v] of map) {
    v.accuracy = v.attempts > 0 ? Math.round((v.correct / v.attempts) * 100) : -1;
  }
  return map;
}

export function getActiveAllowedTopics(config: ContentFilterConfig): Set<TopikResmi2026> {
  const now = Date.now();
  const allowed = new Set<TopikResmi2026>();
  for (const t of ALL_TOPIK_2026) {
    const mode = config.topicModes[t] ?? "on";
    const mutedUntil = config.mutedTopicsUntil[t] ?? 0;
    if (mode !== "off" && mutedUntil <= now) {
      allowed.add(t);
    }
  }
  return allowed;
}

export function filterEligibleBank(ctx: FeedGenerationContext): {
  eligible: Question[];
  isPoolLow: boolean;
} {
  const { bank, config, answersById, dismissedIds } = ctx;
  const allowedTopics = getActiveAllowedTopics(config);

  const strictPool = bank.filter((q) => {
    if (!config.enabledSubtes[q.subtes]) return false;
    if (!allowedTopics.has(q.topik)) return false;
    if (!config.enabledTypes[q.tipeInteraksi]) return false;
    if (!config.enabledDifficulties[q.kesulitan]) return false;
    if (dismissedIds.has(q.id)) return false;

    const rec = answersById[q.id];
    if (config.statusFilter === "belum-dikerjakan" && rec && rec.attempts > 0) return false;
    if (config.statusFilter === "pernah-salah" && (!rec || rec.wrongCount === 0)) return false;
    // In free feed ("semua"), skip questions mastered twice in a row unless pool gets too small
    return true;
  });

  const nonMastered =
    config.statusFilter === "semua"
      ? strictPool.filter((q) => (answersById[q.id]?.consecutiveCorrect ?? 0) < 2)
      : strictPool;

  const finalPool = nonMastered.length >= 6 ? nonMastered : strictPool;
  return {
    eligible: finalPool,
    isPoolLow: finalPool.length < 12,
  };
}

export function pickNextFeedQuestion(
  ctx: FeedGenerationContext
): { question: Question; reasonLabel: string; reasonDetail: string } | null {
  const {
    config,
    answersById,
    wrongQueue,
    totalAnswered,
    topicWeightBoosts,
    typeWeightBoosts,
    recentQuestionIds,
    recentSubtes,
    seedOffset,
  } = ctx;

  const { eligible: allEligible } = filterEligibleBank(ctx);

  // Anti-duplikat: sembunyikan soal yang sudah tampil di sesi ini. Bila semua sudah tampil
  // untuk filter aktif, mulai putaran baru (urutan acak berbeda).
  let eligible = allEligible;
  if (ctx.seenIds) {
    const unseen = allEligible.filter((q) => !ctx.seenIds!.has(q.id));
    if (unseen.length === 0 && allEligible.length > 0) {
      ctx.seenIds.clear();
      eligible = allEligible;
    } else {
      eligible = unseen;
    }
  }
  const lastId = recentQuestionIds[recentQuestionIds.length - 1];
  const lastTwoSameSubtes =
    recentSubtes.length >= 2 &&
    recentSubtes[recentSubtes.length - 1] === recentSubtes[recentSubtes.length - 2]
      ? recentSubtes[recentSubtes.length - 1]
      : null;

  const accMap = getTopicAccuracyMap(answersById);
  const allowedTopics = getActiveAllowedTopics(config);
  const allowedTypes = new Set(
    (Object.entries(config.enabledTypes) as [TipeInteraksi, boolean][])
      .filter(([, v]) => v)
      .map(([k]) => k)
  );

  // 1. Check spaced repetition due items that STILL obey user's hard filters
  const eligibleMap = new Map(eligible.map((q) => [q.id, q]));
  const dueWrong = wrongQueue.find(
    (item) =>
      item.dueAfterCount <= totalAnswered &&
      item.questionId !== lastId &&
      eligibleMap.has(item.questionId)
  );
  if (dueWrong) {
    const q = eligibleMap.get(dueWrong.questionId)!;
    const daysAgo = Math.max(0, Math.floor((Date.now() - dueWrong.addedAt) / 86400000));
    const timeStr = daysAgo === 0 ? "tadi" : `${daysAgo} hari lalu`;
    return {
      question: q,
      reasonLabel: `Pengulangan — pernah salah ${timeStr}`,
      reasonDetail: `Soal ini masuk antrean pengulangan terjadwal karena sebelumnya belum tepat/belum poin 5 (${timeStr}).`,
    };
  }

  // 2. If pool is empty or low and procedural generator can create a fresh one matching hard filters
  const shouldGenerate =
    eligible.length === 0 || (eligible.length < 15 && seedOffset % 3 === 0);
  if (shouldGenerate) {
    const gen = generateProceduralQuestion(
      allowedTopics,
      allowedTypes,
      (Date.now() % 100000) + seedOffset * 7919
    );
    if (
      gen &&
      config.enabledSubtes[gen.subtes] &&
      config.enabledDifficulties[gen.kesulitan]
    ) {
      return {
        question: gen,
        reasonLabel: "Varian baru prosedural",
        reasonDetail: `Soal ${topicLabel(gen.topik)} ini dibuat segar sesuai pengaturan filter kontenmu agar feed tidak pernah habis.`,
      };
    }
  }

  if (eligible.length === 0) return null;

  // 3. Score every eligible question using Fitur 2 + Fitur 9 weights
  const recentSet = new Set(recentQuestionIds.slice(-12));
  const enabledSubtesCount = Object.values(config.enabledSubtes).filter(Boolean).length;

  let bestWeightSum = 0;
  const weighted: { q: Question; weight: number; reasonLabel: string; reasonDetail: string }[] = [];

  for (const q of eligible) {
    if (q.id === lastId && eligible.length > 1) continue;

    let w = 10;
    let reasonLabel = "Komposisi latihan seimbang";
    let reasonDetail = `Dipilih mengikuti campuran subtes pilihanmu (${config.subtesMix.TWK}% TWK, ${config.subtesMix.TIU}% TIU, ${config.subtesMix.TKP}% TKP).`;

    // Subtes mix percentage
    w *= Math.max(5, config.subtesMix[q.subtes]) / 33;

    // Avoid 3 consecutive same subtes when multiple subtes are enabled
    if (enabledSubtesCount > 1 && lastTwoSameSubtes === q.subtes) {
      w *= 0.08;
    }

    // Topic focus mode
    if (config.topicModes[q.topik] === "focus") {
      w *= 3.2;
      reasonLabel = "Topik fokus pilihanmu";
      reasonDetail = `Kamu menandai ${topicLabel(q.topik)} sebagai topik fokus di panel Atur Konten.`;
    }

    // Weak topic boost (<60% accuracy with min 5 attempts)
    const tStat = accMap.get(q.topik);
    if (tStat && tStat.attempts >= 5 && tStat.accuracy < 60) {
      w *= 2.4;
      reasonLabel = `Akurasi ${topicLabel(q.topik)} kamu ${tStat.accuracy}%`;
      reasonDetail = `Algoritma memperbanyak topik ${topicLabel(q.topik)} karena akurasimu masih di bawah 60% dari ${tStat.attempts} percobaan.`;
    }

    // Gradual difficulty mode
    if (config.gradualDifficulty) {
      const targetDiff: TingkatKesulitan =
        totalAnswered < 10 ? "mudah" : totalAnswered < 25 ? "sedang" : totalAnswered < 45 ? "sulit" : "HOTS";
      if (q.kesulitan === targetDiff) w *= 2.0;
    }

    // Non-PG frequency slider
    const isPg = q.tipeInteraksi === "pilihan-ganda";
    const nonPgFrac = Math.max(0.05, Math.min(0.95, config.nonPgFrequency / 100));
    w *= isPg ? 1 - nonPgFrac : nonPgFrac * 1.4;

    // User card boosts ("Perbanyak seperti ini" / "Kurangi seperti ini")
    const tBoost = topicWeightBoosts[q.topik] ?? 0;
    const typeBoost = typeWeightBoosts[q.tipeInteraksi] ?? 0;
    w *= Math.pow(1.45, tBoost + typeBoost);
    if (tBoost > 0.5) {
      reasonLabel = "Diperbanyak atas pilihanmu";
      reasonDetail = `Kamu memilih "Perbanyak seperti ini" untuk topik ${topicLabel(q.topik)}.`;
    }

    // Downweight recently seen questions so feed feels fresh
    if (recentSet.has(q.id)) {
      w *= 0.12;
    }

    const finalW = Math.max(0.1, w);
    bestWeightSum += finalW;
    weighted.push({ q, weight: finalW, reasonLabel, reasonDetail });
  }

  if (weighted.length === 0) {
    const fallback = eligible[0]!;
    return {
      question: fallback,
      reasonLabel: "Pengulangan terjadwal",
      reasonDetail: "Pilihan filtermu menyisakan sedikit soal unik, sehingga soal diulang dengan jarak wajar.",
    };
  }

  // Deterministic-ish weighted pick using seedOffset + Math.random
  let r = Math.random() * bestWeightSum;
  for (const item of weighted) {
    r -= item.weight;
    if (r <= 0) {
      return {
        question: item.q,
        reasonLabel: item.reasonLabel,
        reasonDetail: item.reasonDetail,
      };
    }
  }

  const last = weighted[weighted.length - 1]!;
  return {
    question: last.q,
    reasonLabel: last.reasonLabel,
    reasonDetail: last.reasonDetail,
  };
}
