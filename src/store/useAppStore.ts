"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { OpsiHuruf, TingkatKesulitan, TipeInteraksi } from "@/types/question";
import { ALL_TOPIK_2026, type Subtes, type TopikResmi2026 } from "@/types/syllabus";
import { getTodayKey } from "@/lib/utils";

export type TopicMode = "off" | "on" | "focus";
export type StatusFilter = "semua" | "belum-dikerjakan" | "pernah-salah" | "campuran";

export interface ContentFilterConfig {
  enabledSubtes: Record<Subtes, boolean>;
  topicModes: Record<TopikResmi2026, TopicMode>;
  mutedTopicsUntil: Record<string, number>; // timestamp ms
  enabledTypes: Record<TipeInteraksi, boolean>;
  nonPgFrequency: number; // 0..100 (default 35)
  enabledDifficulties: Record<TingkatKesulitan, boolean>;
  gradualDifficulty: boolean;
  statusFilter: StatusFilter;
  subtesMix: Record<Subtes, number>; // sums to 100
  activePresetId: string | null;
}

export interface CustomPreset {
  id: string;
  nama: string;
  config: ContentFilterConfig;
}

export interface AnswerRecord {
  questionId: string;
  subtes: Subtes;
  topik: TopikResmi2026;
  attempts: number;
  correctCount: number;
  consecutiveCorrect: number;
  wrongCount: number;
  lastScore: number; // 0 or 5 for TWK/TIU; 1-5 for TKP
  bestScore: number;
  totalSeconds: number;
  lastAnsweredAt: number;
}

export interface WrongQueueItem {
  questionId: string;
  dueAfterCount: number; // totalAnswers threshold when it should reappear
  addedAt: number;
}

export interface TryoutHistoryItem {
  id: string;
  seed: number;
  startedAt: number;
  finishedAt: number;
  durasiMenit: 100 | 130;
  totalSoal: number;
  isLimitedBank: boolean;
  questionIds: string[];
  optionOrders: Record<string, OpsiHuruf[]>;
  userAnswers: Record<string, OpsiHuruf>;
  scores: {
    TWK: number;
    TIU: number;
    TKP: number;
    total: number;
  };
  lulusUmum: boolean;
  avgSecondsPerQuestion: number;
}

export interface MaterialHighlight {
  id: string;
  materiId: string;
  babId: string;
  teks: string;
  createdAt: number;
}

/** Sesi tryout yang belum selesai (bisa dilanjutkan dari halaman Tryout). */
export interface TryoutDraft {
  seed: number;
  durasiMenit: 100 | 130;
  questionIds: string[];
  optionOrders: Record<string, OpsiHuruf[]>;
  answers: Record<string, OpsiHuruf>;
  flagged: string[];
  currentIdx: number;
  /** Sisa waktu (detik) saat terakhir disimpan; waktu berhenti selama tryout ditinggalkan. */
  secondsLeft: number;
  startedAt: number;
  savedAt: number;
  isLimitedBank: boolean;
}

export interface AppSettings {
  theme: "dark" | "light" | "sepia";
  hapticsEnabled: boolean;
  fontSize: "sm" | "md" | "lg";
  reminderTime: string; // HH:mm default "19:30"
  notificationsEnabled: boolean;
  onboardingDone: boolean;
  installBannerDismissed: boolean;
  notificationPromptShown: boolean;
}

export function createDefaultContentConfig(): ContentFilterConfig {
  const topicModes = Object.fromEntries(
    ALL_TOPIK_2026.map((t) => [t, "on" as TopicMode])
  ) as Record<TopikResmi2026, TopicMode>;

  return {
    enabledSubtes: { TWK: true, TIU: true, TKP: true },
    topicModes,
    mutedTopicsUntil: {},
    enabledTypes: {
      "pilihan-ganda": true,
      "drag-urutkan": true,
      "drag-pasangkan": true,
      "drag-susun": true,
      "isian-ketik": true,
      "benar-salah-cepat": true,
    },
    nonPgFrequency: 35,
    enabledDifficulties: {
      mudah: true,
      sedang: true,
      sulit: true,
      HOTS: true,
    },
    gradualDifficulty: false,
    statusFilter: "semua",
    subtesMix: { TWK: 27, TIU: 32, TKP: 41 },
    activePresetId: "campuran-ujian",
  };
}

interface AppState {
  // Progress & gamification (NO daily target anywhere!)
  xp: number;
  totalAnswered: number;
  answersById: Record<string, AnswerRecord>;
  wrongQueue: WrongQueueItem[];
  dismissedQuestionIds: string[];
  bookmarkedQuestionIds: string[];
  reportedQuestionIds: string[];
  dailyActivity: Record<string, { soal: number; materi: number }>; // YYYY-MM-DD -> counts (for streak & heatmap only)
  longestStreak: number;

  // Learning materials state
  completedMaterialIds: string[];
  bookmarkedMaterialIds: string[];
  highlights: MaterialHighlight[];

  // Algorithm & content controls (Fitur 9)
  contentConfig: ContentFilterConfig;
  customPresets: CustomPreset[];
  topicWeightBoosts: Record<string, number>; // -3..+3 adjustments from card actions
  typeWeightBoosts: Record<string, number>;
  weeklyTopicShown: Record<string, { count: number; reason: string; weekKey: string }>;

  // Tryout history + sesi belum selesai
  tryoutHistory: TryoutHistoryItem[];
  tryoutDraft: TryoutDraft | null;

  // Settings
  settings: AppSettings;

  // Actions
  recordAnswer: (params: {
    questionId: string;
    subtes: Subtes;
    topik: TopikResmi2026;
    score: number; // 0 or 5 for TWK/TIU; 1..5 for TKP
    secondsSpent: number;
  }) => { xpEarned: number; streakNow: number; topicWrongCount: number };
  toggleBookmarkQuestion: (id: string) => boolean;
  removeBookmarksBulk: (ids: string[]) => void;
  dismissQuestion: (id: string, topik: TopikResmi2026) => void;
  reportQuestion: (id: string) => void;
  toggleMaterialCompleted: (materiId: string) => void;
  toggleMaterialBookmark: (materiId: string) => void;
  addHighlight: (materiId: string, babId: string, teks: string) => void;
  removeHighlight: (id: string) => void;
  updateContentConfig: (patch: Partial<ContentFilterConfig>) => void;
  applyPreset: (presetId: string) => void;
  saveCustomPreset: (nama: string) => void;
  renameCustomPreset: (id: string, nama: string) => void;
  deleteCustomPreset: (id: string) => void;
  boostTopicAndType: (topik: TopikResmi2026, tipe: TipeInteraksi, delta: number) => void;
  muteTopicFor7Days: (topik: TopikResmi2026) => void;
  unmuteTopic: (topik: TopikResmi2026) => void;
  resetAlgorithm: () => void;
  trackTopicShown: (topik: TopikResmi2026, reason: string) => void;
  addTryoutResult: (item: TryoutHistoryItem) => void;
  saveTryoutDraft: (draft: TryoutDraft) => void;
  clearTryoutDraft: () => void;
  updateSettings: (patch: Partial<AppSettings>) => void;
  exportProgressJson: () => string;
  importProgressJson: (raw: string) => { ok: boolean; error?: string };
  resetAllData: () => void;
}

export function computeCurrentStreak(dailyActivity: Record<string, { soal: number; materi: number }>): number {
  let streak = 0;
  const cursor = new Date();
  const todayKey = getTodayKey();
  const hasToday =
    (dailyActivity[todayKey]?.soal ?? 0) > 0 || (dailyActivity[todayKey]?.materi ?? 0) > 0;

  if (!hasToday) {
    // Check starting from yesterday so streak doesn't look broken before user studies today
    cursor.setDate(cursor.getDate() - 1);
  }

  for (let i = 0; i < 365; i++) {
    const y = cursor.getFullYear();
    const m = String(cursor.getMonth() + 1).padStart(2, "0");
    const d = String(cursor.getDate()).padStart(2, "0");
    const key = `${y}-${m}-${d}`;
    const entry = dailyActivity[key];
    if (entry && (entry.soal > 0 || entry.materi > 0)) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

function getWeekKey(): string {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const diff = Math.floor((now.getTime() - start.getTime()) / 86400000);
  const week = Math.ceil((diff + start.getDay() + 1) / 7);
  return `${now.getFullYear()}-W${week}`;
}

const DEFAULT_SETTINGS: AppSettings = {
  theme: "dark",
  hapticsEnabled: true,
  fontSize: "md",
  reminderTime: "19:30",
  notificationsEnabled: false,
  onboardingDone: false,
  installBannerDismissed: false,
  notificationPromptShown: false,
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      xp: 0,
      totalAnswered: 0,
      answersById: {},
      wrongQueue: [],
      dismissedQuestionIds: [],
      bookmarkedQuestionIds: [],
      reportedQuestionIds: [],
      dailyActivity: {},
      longestStreak: 0,
      completedMaterialIds: [],
      bookmarkedMaterialIds: [],
      highlights: [],
      contentConfig: createDefaultContentConfig(),
      customPresets: [],
      topicWeightBoosts: {},
      typeWeightBoosts: {},
      weeklyTopicShown: {},
      tryoutHistory: [],
      tryoutDraft: null,
      settings: DEFAULT_SETTINGS,

      recordAnswer: ({ questionId, subtes, topik, score, secondsSpent }) => {
        const state = get();
        const prev = state.answersById[questionId];
        const isGood = subtes === "TKP" ? score >= 4 : score === 5;
        const xpEarned = subtes === "TKP" ? score * 2 : score === 5 ? 10 : 0;
        const newTotal = state.totalAnswered + 1;

        const updatedRec: AnswerRecord = {
          questionId,
          subtes,
          topik,
          attempts: (prev?.attempts ?? 0) + 1,
          correctCount: (prev?.correctCount ?? 0) + (isGood ? 1 : 0),
          consecutiveCorrect: isGood ? (prev?.consecutiveCorrect ?? 0) + 1 : 0,
          wrongCount: (prev?.wrongCount ?? 0) + (isGood ? 0 : 1),
          lastScore: score,
          bestScore: Math.max(prev?.bestScore ?? 0, score),
          totalSeconds: (prev?.totalSeconds ?? 0) + Math.max(1, Math.min(secondsSpent, 600)),
          lastAnsweredAt: Date.now(),
        };

        // Spaced repetition queue: reappear after 8–15 questions if wrong or TKP < 4
        let nextQueue = state.wrongQueue.filter((item) => item.questionId !== questionId);
        if (!isGood) {
          const delay = 8 + (newTotal % 8); // 8..15
          nextQueue = [
            ...nextQueue,
            { questionId, dueAfterCount: newTotal + delay, addedAt: Date.now() },
          ];
        }

        const today = getTodayKey();
        const todayEntry = state.dailyActivity[today] ?? { soal: 0, materi: 0 };
        const nextDaily = {
          ...state.dailyActivity,
          [today]: { ...todayEntry, soal: todayEntry.soal + 1 },
        };
        const streakNow = computeCurrentStreak(nextDaily);
        const nextLongest = Math.max(state.longestStreak, streakNow);

        // Count total wrongs on this topic so UI can recommend reading the material after 3 wrongs
        const nextAnswersById = { ...state.answersById, [questionId]: updatedRec };
        let topicWrongCount = 0;
        for (const rec of Object.values(nextAnswersById)) {
          if (rec.topik === topik) topicWrongCount += rec.wrongCount;
        }

        set({
          xp: state.xp + xpEarned,
          totalAnswered: newTotal,
          answersById: nextAnswersById,
          wrongQueue: nextQueue,
          dailyActivity: nextDaily,
          longestStreak: nextLongest,
        });

        return { xpEarned, streakNow, topicWrongCount };
      },

      toggleBookmarkQuestion: (id) => {
        const current = get().bookmarkedQuestionIds;
        const exists = current.includes(id);
        set({
          bookmarkedQuestionIds: exists
            ? current.filter((x) => x !== id)
            : [id, ...current],
        });
        return !exists;
      },

      removeBookmarksBulk: (ids) => {
        const removeSet = new Set(ids);
        set({
          bookmarkedQuestionIds: get().bookmarkedQuestionIds.filter((x) => !removeSet.has(x)),
        });
      },

      dismissQuestion: (id, topik) => {
        const state = get();
        const prevBoost = state.topicWeightBoosts[topik] ?? 0;
        set({
          dismissedQuestionIds: state.dismissedQuestionIds.includes(id)
            ? state.dismissedQuestionIds
            : [...state.dismissedQuestionIds, id],
          topicWeightBoosts: {
            ...state.topicWeightBoosts,
            [topik]: Math.max(-3, prevBoost - 0.5),
          },
        });
      },

      reportQuestion: (id) => {
        const current = get().reportedQuestionIds;
        if (!current.includes(id)) {
          set({ reportedQuestionIds: [...current, id] });
        }
      },

      toggleMaterialCompleted: (materiId) => {
        const state = get();
        const exists = state.completedMaterialIds.includes(materiId);
        const nextCompleted = exists
          ? state.completedMaterialIds.filter((x) => x !== materiId)
          : [...state.completedMaterialIds, materiId];

        const today = getTodayKey();
        const todayEntry = state.dailyActivity[today] ?? { soal: 0, materi: 0 };
        const nextDaily = exists
          ? state.dailyActivity
          : {
              ...state.dailyActivity,
              [today]: { ...todayEntry, materi: todayEntry.materi + 1 },
            };
        const streakNow = computeCurrentStreak(nextDaily);

        set({
          completedMaterialIds: nextCompleted,
          dailyActivity: nextDaily,
          longestStreak: Math.max(state.longestStreak, streakNow),
        });
      },

      toggleMaterialBookmark: (materiId) => {
        const current = get().bookmarkedMaterialIds;
        const exists = current.includes(materiId);
        set({
          bookmarkedMaterialIds: exists
            ? current.filter((x) => x !== materiId)
            : [materiId, ...current],
        });
      },

      addHighlight: (materiId, babId, teks) => {
        const clean = teks.trim();
        if (!clean) return;
        const item: MaterialHighlight = {
          id: `hl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          materiId,
          babId,
          teks: clean,
          createdAt: Date.now(),
        };
        set({ highlights: [item, ...get().highlights] });
      },

      removeHighlight: (id) => {
        set({ highlights: get().highlights.filter((h) => h.id !== id) });
      },

      updateContentConfig: (patch) => {
        set({
          contentConfig: {
            ...get().contentConfig,
            ...patch,
            activePresetId: patch.activePresetId !== undefined ? patch.activePresetId : null,
          },
        });
      },

      applyPreset: (presetId) => {
        const state = get();
        const custom = state.customPresets.find((p) => p.id === presetId);
        if (custom) {
          set({ contentConfig: { ...custom.config, activePresetId: custom.id } });
          return;
        }

        const base = createDefaultContentConfig();
        if (presetId === "campuran-ujian") {
          set({ contentConfig: { ...base, activePresetId: "campuran-ujian" } });
          return;
        }
        if (presetId === "tantangan-hots") {
          set({
            contentConfig: {
              ...base,
              enabledDifficulties: { mudah: false, sedang: false, sulit: true, HOTS: true },
              activePresetId: "tantangan-hots",
            },
          });
          return;
        }
        if (presetId === "sprint-kilat") {
          set({
            contentConfig: {
              ...base,
              enabledTypes: {
                "pilihan-ganda": false,
                "drag-urutkan": false,
                "drag-pasangkan": false,
                "drag-susun": false,
                "isian-ketik": true,
                "benar-salah-cepat": true,
              },
              nonPgFrequency: 100,
              enabledDifficulties: { mudah: true, sedang: true, sulit: false, HOTS: false },
              activePresetId: "sprint-kilat",
            },
          });
          return;
        }
        if (presetId === "review-kesalahan") {
          set({
            contentConfig: {
              ...base,
              statusFilter: "pernah-salah",
              activePresetId: "review-kesalahan",
            },
          });
          return;
        }
        if (presetId === "fokus-terlemah" || presetId === "kejar-passing-grade") {
          // Compute weakest topics from answersById
          const statsByTopic = new Map<TopikResmi2026, { attempts: number; scoreSum: number }>();
          for (const rec of Object.values(state.answersById)) {
            const cur = statsByTopic.get(rec.topik) ?? { attempts: 0, scoreSum: 0 };
            cur.attempts += rec.attempts;
            cur.scoreSum += rec.lastScore;
            statsByTopic.set(rec.topik, cur);
          }
          const ranked = [...ALL_TOPIK_2026].sort((a, b) => {
            const sa = statsByTopic.get(a);
            const sb = statsByTopic.get(b);
            const accA = sa && sa.attempts > 0 ? sa.scoreSum / (sa.attempts * 5) : 0.5;
            const accB = sb && sb.attempts > 0 ? sb.scoreSum / (sb.attempts * 5) : 0.5;
            return accA - accB;
          });
          const weakest3 = new Set(ranked.slice(0, 3));
          const topicModes = { ...base.topicModes };
          if (presetId === "fokus-terlemah") {
            for (const t of ALL_TOPIK_2026) {
              topicModes[t] = weakest3.has(t) ? "focus" : "off";
            }
          } else {
            for (const t of ALL_TOPIK_2026) {
              topicModes[t] = weakest3.has(t) ? "focus" : "on";
            }
          }
          set({
            contentConfig: {
              ...base,
              topicModes,
              activePresetId: presetId,
            },
          });
        }
      },

      saveCustomPreset: (nama) => {
        const clean = nama.trim();
        if (!clean) return;
        const id = `preset-${Date.now()}`;
        const preset: CustomPreset = {
          id,
          nama: clean,
          config: { ...get().contentConfig, activePresetId: id },
        };
        set({
          customPresets: [...get().customPresets, preset],
          contentConfig: { ...get().contentConfig, activePresetId: id },
        });
      },

      renameCustomPreset: (id, nama) => {
        const clean = nama.trim();
        if (!clean) return;
        set({
          customPresets: get().customPresets.map((p) => (p.id === id ? { ...p, nama: clean } : p)),
        });
      },

      deleteCustomPreset: (id) => {
        const state = get();
        set({
          customPresets: state.customPresets.filter((p) => p.id !== id),
          contentConfig:
            state.contentConfig.activePresetId === id
              ? { ...state.contentConfig, activePresetId: null }
              : state.contentConfig,
        });
      },

      boostTopicAndType: (topik, tipe, delta) => {
        const state = get();
        const curT = state.topicWeightBoosts[topik] ?? 0;
        const curType = state.typeWeightBoosts[tipe] ?? 0;
        set({
          topicWeightBoosts: {
            ...state.topicWeightBoosts,
            [topik]: Math.max(-3, Math.min(3, curT + delta)),
          },
          typeWeightBoosts: {
            ...state.typeWeightBoosts,
            [tipe]: Math.max(-3, Math.min(3, curType + delta * 0.5)),
          },
        });
      },

      muteTopicFor7Days: (topik) => {
        const until = Date.now() + 7 * 24 * 60 * 60 * 1000;
        const cfg = get().contentConfig;
        set({
          contentConfig: {
            ...cfg,
            mutedTopicsUntil: { ...cfg.mutedTopicsUntil, [topik]: until },
          },
        });
      },

      unmuteTopic: (topik) => {
        const cfg = get().contentConfig;
        const nextMuted = { ...cfg.mutedTopicsUntil };
        delete nextMuted[topik];
        set({
          contentConfig: {
            ...cfg,
            mutedTopicsUntil: nextMuted,
          },
        });
      },

      resetAlgorithm: () => {
        set({
          contentConfig: createDefaultContentConfig(),
          topicWeightBoosts: {},
          typeWeightBoosts: {},
          dismissedQuestionIds: [],
        });
      },

      trackTopicShown: (topik, reason) => {
        const state = get();
        const weekKey = getWeekKey();
        const prev = state.weeklyTopicShown[topik];
        const count = prev && prev.weekKey === weekKey ? prev.count + 1 : 1;
        set({
          weeklyTopicShown: {
            ...state.weeklyTopicShown,
            [topik]: { count, reason, weekKey },
          },
        });
      },

      addTryoutResult: (item) => {
        set({ tryoutHistory: [item, ...get().tryoutHistory] });
      },

      saveTryoutDraft: (draft) => {
        set({ tryoutDraft: draft });
      },

      clearTryoutDraft: () => {
        set({ tryoutDraft: null });
      },

      updateSettings: (patch) => {
        set({ settings: { ...get().settings, ...patch } });
      },

      exportProgressJson: () => {
        const s = get();
        return JSON.stringify(
          {
            version: 1,
            exportedAt: new Date().toISOString(),
            xp: s.xp,
            totalAnswered: s.totalAnswered,
            answersById: s.answersById,
            wrongQueue: s.wrongQueue,
            bookmarkedQuestionIds: s.bookmarkedQuestionIds,
            dailyActivity: s.dailyActivity,
            longestStreak: s.longestStreak,
            completedMaterialIds: s.completedMaterialIds,
            bookmarkedMaterialIds: s.bookmarkedMaterialIds,
            highlights: s.highlights,
            contentConfig: s.contentConfig,
            customPresets: s.customPresets,
            tryoutHistory: s.tryoutHistory,
            settings: s.settings,
          },
          null,
          2
        );
      },

      importProgressJson: (raw) => {
        try {
          const parsed = JSON.parse(raw);
          if (!parsed || typeof parsed !== "object" || typeof parsed.xp !== "number") {
            return { ok: false, error: "Format berkas progres ScrollSKD tidak valid." };
          }
          set({
            xp: parsed.xp ?? 0,
            totalAnswered: parsed.totalAnswered ?? 0,
            answersById: parsed.answersById ?? {},
            wrongQueue: parsed.wrongQueue ?? [],
            bookmarkedQuestionIds: parsed.bookmarkedQuestionIds ?? [],
            dailyActivity: parsed.dailyActivity ?? {},
            longestStreak: parsed.longestStreak ?? 0,
            completedMaterialIds: parsed.completedMaterialIds ?? [],
            bookmarkedMaterialIds: parsed.bookmarkedMaterialIds ?? [],
            highlights: parsed.highlights ?? [],
            contentConfig: parsed.contentConfig ?? createDefaultContentConfig(),
            customPresets: parsed.customPresets ?? [],
            tryoutHistory: parsed.tryoutHistory ?? [],
            settings: { ...DEFAULT_SETTINGS, ...(parsed.settings ?? {}) },
          });
          return { ok: true };
        } catch {
          return { ok: false, error: "Gagal membaca JSON. Pastikan file tidak rusak." };
        }
      },

      resetAllData: () => {
        set({
          xp: 0,
          totalAnswered: 0,
          answersById: {},
          wrongQueue: [],
          dismissedQuestionIds: [],
          bookmarkedQuestionIds: [],
          reportedQuestionIds: [],
          dailyActivity: {},
          longestStreak: 0,
          completedMaterialIds: [],
          bookmarkedMaterialIds: [],
          highlights: [],
          contentConfig: createDefaultContentConfig(),
          customPresets: [],
          topicWeightBoosts: {},
          typeWeightBoosts: {},
          weeklyTopicShown: {},
          tryoutHistory: [],
          tryoutDraft: null,
          settings: { ...DEFAULT_SETTINGS, onboardingDone: true },
        });
      },
    }),
    {
      name: "scrollskd-2026-storage",
      version: 2,
      // v1 -> v2: hanya menambah field baru (tryoutDraft). Seluruh data lama dipertahankan apa adanya.
      migrate: (persisted) => {
        const old = (persisted ?? {}) as Record<string, unknown>;
        return { ...old, tryoutDraft: old.tryoutDraft ?? null } as unknown as AppState;
      },
    }
  )
);
