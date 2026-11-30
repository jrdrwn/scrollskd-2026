"use client";

import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Coffee,
  Flame,
  RefreshCw,
  Settings,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { STATIC_QUESTIONS, QUESTION_BY_ID } from "@/data/soal";
import { MATERIAL_SUMMARIES, MATERIAL_SUMMARY_BY_ID } from "@/data/materi/summary";
import {
  ALL_TOPIK_2026,
  ATURAN_SKD_2026,
  TOPIK_BY_SLUG,
  type Subtes,
  type TopikResmi2026,
} from "@/types/syllabus";
import {
  computeCurrentStreak,
  useAppStore,
  type TopicMode,
} from "@/store/useAppStore";
import {
  filterEligibleBank,
  pickNextFeedQuestion,
  type FeedCardItem,
} from "@/lib/feed-algorithm";
import { triggerHaptic } from "@/lib/utils";
import { QuestionCard } from "@/components/feed/QuestionCard";
import { ContentControlPanel } from "@/components/content/ContentControlPanel";
import { BrandLogo } from "@/components/ui/BrandLogo";

type QuickFilter = "semua" | "TWK" | "TIU" | "TKP" | "salah";

function FeedContent() {
  const searchParams = useSearchParams();
  const deepLinkSoalId = searchParams.get("soal");
  const deepLinkTopikSlug = searchParams.get("topik");

  const {
    answersById,
    wrongQueue,
    dismissedQuestionIds,
    totalAnswered,
    dailyActivity,
    contentConfig,
    topicWeightBoosts,
    typeWeightBoosts,
    settings,
    updateContentConfig,
    trackTopicShown,
  } = useAppStore();

  const [cards, setCards] = useState<FeedCardItem[]>([]);
  const [showControlSheet, setShowControlSheet] = useState(false);
  const [scrollLocked, setScrollLocked] = useState(false);
  const [sessionStats, setSessionStats] = useState({ answered: 0, scoreSum: 0, maxSum: 0 });
  const [pullDistance, setPullDistance] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  const feedRef = useRef<HTMLDivElement | null>(null);
  const seedCounterRef = useRef(1);
  const questionCounterRef = useRef(0);
  const recentIdsRef = useRef<string[]>([]);
  const recentSubtesRef = useRef<Subtes[]>([]);
  const sessionStartRef = useRef<number>(Date.now());
  const breakInsertedRef = useRef(false);
  const pullStartYRef = useRef<number | null>(null);

  const streak = useMemo(() => computeCurrentStreak(dailyActivity), [dailyActivity]);
  const dismissedSet = useMemo(() => new Set(dismissedQuestionIds), [dismissedQuestionIds]);

  useEffect(() => {
    if (!deepLinkTopikSlug) return;
    const meta = TOPIK_BY_SLUG[deepLinkTopikSlug];
    if (!meta) return;
    const topicModes = Object.fromEntries(
      ALL_TOPIK_2026.map((t) => [t, t === meta.topik ? ("focus" as TopicMode) : ("off" as TopicMode)])
    ) as Record<TopikResmi2026, TopicMode>;
    updateContentConfig({
      enabledSubtes: {
        TWK: meta.subtes === "TWK",
        TIU: meta.subtes === "TIU",
        TKP: meta.subtes === "TKP",
      },
      topicModes,
      statusFilter: "semua",
      activePresetId: null,
    });
  }, [deepLinkTopikSlug, updateContentConfig]);

  const { isPoolLow } = useMemo(
    () =>
      filterEligibleBank({
        bank: STATIC_QUESTIONS,
        config: contentConfig,
        answersById,
        wrongQueue,
        dismissedIds: dismissedSet,
        totalAnswered,
        topicWeightBoosts,
        typeWeightBoosts,
        recentQuestionIds: [],
        recentSubtes: [],
        seedOffset: 0,
      }),
    [
      contentConfig,
      answersById,
      wrongQueue,
      dismissedSet,
      totalAnswered,
      topicWeightBoosts,
      typeWeightBoosts,
    ]
  );

  const generateBatch = useCallback(
    (count: number, prependDeepLinkId?: string | null): FeedCardItem[] => {
      const batch: FeedCardItem[] = [];

      if (prependDeepLinkId && QUESTION_BY_ID[prependDeepLinkId]) {
        const q = QUESTION_BY_ID[prependDeepLinkId]!;
        questionCounterRef.current += 1;
        recentIdsRef.current.push(q.id);
        recentSubtesRef.current.push(q.subtes);
        batch.push({
          key: `dl-${q.id}-${seedCounterRef.current++}`,
          kind: "question",
          question: q,
          reasonLabel: "Tautan soal dibagikan",
          reasonDetail: "Soal ini dibuka langsung dari tautan bagikan.",
        });
      }

      for (let i = 0; i < count; i++) {
        if (!breakInsertedRef.current && Date.now() - sessionStartRef.current >= 30 * 60 * 1000) {
          breakInsertedRef.current = true;
          batch.push({ key: `break-${Date.now()}`, kind: "break-reminder" });
        }

        const picked = pickNextFeedQuestion({
          bank: STATIC_QUESTIONS,
          config: contentConfig,
          answersById,
          wrongQueue,
          dismissedIds: dismissedSet,
          totalAnswered,
          topicWeightBoosts,
          typeWeightBoosts,
          recentQuestionIds: recentIdsRef.current,
          recentSubtes: recentSubtesRef.current,
          seedOffset: seedCounterRef.current++,
        });

        if (!picked) break;

        questionCounterRef.current += 1;
        recentIdsRef.current.push(picked.question.id);
        if (recentIdsRef.current.length > 30) recentIdsRef.current.shift();
        recentSubtesRef.current.push(picked.question.subtes);
        if (recentSubtesRef.current.length > 10) recentSubtesRef.current.shift();

        batch.push({
          key: `q-${picked.question.id}-${seedCounterRef.current}`,
          kind: "question",
          question: picked.question,
          reasonLabel: picked.reasonLabel,
          reasonDetail: picked.reasonDetail,
        });

        if (questionCounterRef.current % 10 === 0) {
          const cycle = (questionCounterRef.current / 10) % 2;
          if (cycle === 1) {
            batch.push({
              key: `recap-${questionCounterRef.current}-${seedCounterRef.current}`,
              kind: "recap",
            });
          } else {
            const mat =
              MATERIAL_SUMMARIES[Math.floor(questionCounterRef.current / 10) % MATERIAL_SUMMARIES.length];
            if (mat) {
              batch.push({
                key: `mat60-${mat.id}-${seedCounterRef.current}`,
                kind: "materi-60s",
                materiId: mat.id,
              });
            }
          }
        }
      }

      return batch;
    },
    [
      contentConfig,
      answersById,
      wrongQueue,
      dismissedSet,
      totalAnswered,
      topicWeightBoosts,
      typeWeightBoosts,
    ]
  );

  useEffect(() => {
    recentIdsRef.current = [];
    recentSubtesRef.current = [];
    questionCounterRef.current = 0;
    const initial = generateBatch(12, deepLinkSoalId);
    setCards(initial);
    if (feedRef.current) feedRef.current.scrollTo({ top: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contentConfig, deepLinkSoalId]);

  const handleScroll = () => {
    const el = feedRef.current;
    if (!el) return;
    if (el.clientHeight > 0) {
      setActiveCardIndex(Math.round(el.scrollTop / el.clientHeight));
    }
    const remaining = el.scrollHeight - el.scrollTop - el.clientHeight;
    if (remaining < el.clientHeight * 3) {
      const more = generateBatch(8);
      if (more.length > 0) setCards((prev) => [...prev, ...more]);
    }
  };

  const scrollToPrevCard = useCallback(() => {
    const el = feedRef.current;
    if (!el) return;
    el.scrollBy({ top: -el.clientHeight, behavior: "smooth" });
  }, []);

  const scrollToNextCard = useCallback(() => {
    const el = feedRef.current;
    if (!el) return;
    el.scrollBy({ top: el.clientHeight, behavior: "smooth" });
  }, []);

  // Keyboard ArrowUp / ArrowDown custom scroll on desktop
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || showControlSheet) return;
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        scrollToNextCard();
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        scrollToPrevCard();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [scrollToNextCard, scrollToPrevCard, showControlSheet]);

  const handleReshuffle = () => {
    setIsRefreshing(true);
    recentIdsRef.current = [];
    recentSubtesRef.current = [];
    const fresh = generateBatch(12);
    setCards(fresh);
    feedRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => setIsRefreshing(false), 400);
  };

  const activeQuickFilter: QuickFilter = useMemo(() => {
    if (contentConfig.statusFilter === "pernah-salah") return "salah";
    const { TWK, TIU, TKP } = contentConfig.enabledSubtes;
    if (TWK && !TIU && !TKP) return "TWK";
    if (!TWK && TIU && !TKP) return "TIU";
    if (!TWK && !TIU && TKP) return "TKP";
    return "semua";
  }, [contentConfig]);

  const applyQuickFilter = (qf: QuickFilter) => {
    if (qf === "semua") {
      updateContentConfig({
        enabledSubtes: { TWK: true, TIU: true, TKP: true },
        statusFilter: "semua",
      });
    } else if (qf === "salah") {
      updateContentConfig({
        enabledSubtes: { TWK: true, TIU: true, TKP: true },
        statusFilter: "pernah-salah",
      });
    } else {
      updateContentConfig({
        enabledSubtes: { TWK: qf === "TWK", TIU: qf === "TIU", TKP: qf === "TKP" },
        statusFilter: "semua",
      });
    }
  };

  const jumpToNextWrong = () => {
    const wrongItem = wrongQueue[0];
    if (wrongItem && QUESTION_BY_ID[wrongItem.questionId]) {
      const q = QUESTION_BY_ID[wrongItem.questionId]!;
      setCards((prev) => [
        ...prev,
        {
          key: `jump-wrong-${q.id}-${Date.now()}`,
          kind: "question",
          question: q,
          reasonLabel: "Lompat ke soal salah",
          reasonDetail: "Kamu menggeser kanan untuk langsung mengulang soal yang pernah salah.",
        },
      ]);
      setTimeout(() => {
        feedRef.current?.scrollTo({ top: feedRef.current.scrollHeight, behavior: "smooth" });
      }, 60);
    } else {
      scrollToNextCard();
    }
  };

  let runningNumber = 0;

  return (
    <div className="relative flex flex-col h-full w-full overflow-hidden">
      {/* CLEAN RESPONSIVE TOP HEADER */}
      <header className="shrink-0 z-20 px-4 pt-3 pb-2.5 bg-[var(--bg)]/95 backdrop-blur-xl border-b border-[var(--border)]">
        <div className="max-w-2xl mx-auto space-y-2.5">
          {/* Row 1: Brand + Streak + Controls */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BrandLogo size={28} className="lg:hidden shrink-0" />
              <span className="text-[17px] font-black tracking-tight lg:hidden">ScrollSKD</span>
              <span className="hidden lg:inline text-base font-black tracking-tight">Feed Latihan</span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-[var(--accent-soft)] text-[var(--accent)]">
                2026
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <div
                title="Streak hari aktif belajar berturut-turut"
                className="lg:hidden inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/12 border border-amber-500/25 text-amber-400 text-xs font-bold"
              >
                <Flame className="w-3.5 h-3.5 fill-amber-400" />
                <span>{streak}</span>
              </div>

              <button
                onClick={() => setShowControlSheet(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-subtle)] hover:bg-[var(--bg-card)] border border-[var(--border-strong)] text-xs font-semibold transition-colors"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>Atur Konten</span>
              </button>

              <Link
                href="/pengaturan"
                aria-label="Pengaturan"
                className="lg:hidden p-1.5 rounded-full bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]"
              >
                <Settings className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Row 2: Segmented Quick Filter Bar */}
          <div className="grid grid-cols-5 gap-1 p-1 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border)]">
            {(
              [
                ["semua", "Semua"],
                ["TWK", "TWK"],
                ["TIU", "TIU"],
                ["TKP", "TKP"],
                ["salah", "Salah"],
              ] as [QuickFilter, string][]
            ).map(([id, label]) => {
              const active = activeQuickFilter === id;
              return (
                <button
                  key={id}
                  onClick={() => applyQuickFilter(id)}
                  className={`py-1.5 rounded-xl text-xs font-bold transition-all ${
                    active
                      ? "bg-[var(--accent)] text-[var(--accent-fg)] shadow-xs"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {isPoolLow && (
            <div className="px-3 py-1.5 rounded-xl bg-amber-500/12 border border-amber-500/25 flex items-center justify-between text-[11px] text-amber-300">
              <span className="inline-flex items-center gap-1.5 truncate">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                Soal unik sedikit — feed akan mengulang &amp; membuat varian
              </span>
              <button
                onClick={() => setShowControlSheet(true)}
                className="ml-2 font-bold underline shrink-0"
              >
                Ubah
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Pull-to-refresh pill */}
      {(pullDistance > 10 || isRefreshing) && (
        <div className="shrink-0 flex justify-center py-2 bg-[var(--bg)]">
          <div className="px-3 py-1 rounded-full bg-[var(--bg-card)] border border-[var(--accent)]/40 flex items-center gap-1.5 text-xs text-[var(--accent)]">
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
            <span>{isRefreshing ? "Mengacak soal baru..." : "Lepas untuk acak ulang"}</span>
          </div>
        </div>
      )}

      {/* VERTICAL SCROLL-SNAP FEED (takes remaining height cleanly) */}
      <div
        ref={feedRef}
        onScroll={handleScroll}
        onTouchStart={(e) => {
          if (feedRef.current && feedRef.current.scrollTop <= 2) {
            pullStartYRef.current = e.touches[0]?.clientY ?? null;
          }
        }}
        onTouchMove={(e) => {
          if (pullStartYRef.current === null) return;
          const curY = e.touches[0]?.clientY ?? pullStartYRef.current;
          const dy = curY - pullStartYRef.current;
          if (dy > 0 && feedRef.current && feedRef.current.scrollTop <= 2) {
            setPullDistance(Math.min(dy, 90));
          }
        }}
        onTouchEnd={() => {
          if (pullDistance >= 65) {
            triggerHaptic(20, settings.hapticsEnabled);
            handleReshuffle();
          }
          pullStartYRef.current = null;
          setPullDistance(0);
        }}
        className={`feed-container flex-1 min-h-0 w-full ${scrollLocked ? "overflow-y-hidden" : ""}`}
      >
        {cards.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center p-6 text-center space-y-3">
            <div className="w-14 h-14 rounded-3xl bg-amber-500/15 text-amber-400 flex items-center justify-center">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <h2 className="text-base font-bold">Belum ada soal yang cocok</h2>
            <p className="text-xs text-[var(--text-muted)] max-w-[260px] leading-relaxed">
              {contentConfig.statusFilter === "pernah-salah"
                ? "Kamu belum punya soal salah untuk diulang. Mulai latihan di tab Semua dulu!"
                : "Filter topik atau tipe interaksimu terlalu sempit. Longgarkan di panel Atur Konten."}
            </p>
            <button
              onClick={() => applyQuickFilter("semua")}
              className="px-5 py-2.5 rounded-2xl bg-[var(--accent)] text-[var(--accent-fg)] font-bold text-xs"
            >
              Tampilkan Semua Soal
            </button>
          </div>
        ) : (
          cards.map((card) => {
            if (card.kind === "question" && card.question) {
              runningNumber += 1;
              const num = runningNumber;
              return (
                <QuestionCard
                  key={card.key}
                  question={card.question}
                  sessionNumber={num}
                  reasonLabel={card.reasonLabel}
                  reasonDetail={card.reasonDetail}
                  onShuffleFeed={handleReshuffle}
                  onJumpToWrong={jumpToNextWrong}
                  onDismissCard={scrollToNextCard}
                  onNextCard={scrollToNextCard}
                  onLockScrollBriefly={() => {
                    setScrollLocked(true);
                    setTimeout(() => setScrollLocked(false), 600);
                  }}
                  onAnswered={(res) => {
                    trackTopicShown(card.question!.topik, card.reasonLabel ?? "Feed latihan");
                    setSessionStats((prev) => ({
                      answered: prev.answered + 1,
                      scoreSum: prev.scoreSum + res.score,
                      maxSum: prev.maxSum + 5,
                    }));
                  }}
                />
              );
            }

            if (card.kind === "recap") {
              const acc =
                sessionStats.maxSum > 0
                  ? Math.round((sessionStats.scoreSum / sessionStats.maxSum) * 100)
                  : 0;
              const estTotal = Math.round((acc / 100) * ATURAN_SKD_2026.skorMaksimalTotal);
              return (
                <section
                  key={card.key}
                  className="feed-snap-item h-full flex flex-col justify-center items-center px-5 text-center"
                >
                  <div className="w-full p-6 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-strong)] space-y-5 shadow-xl">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center mx-auto">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-wider font-bold text-[var(--accent)]">
                        Rekap Mini Sesi Ini
                      </span>
                      <h2 className="text-xl font-black mt-1">
                        {sessionStats.answered} Soal Dikerjakan
                      </h2>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="p-3.5 rounded-2xl bg-[var(--bg-subtle)]">
                        <div className="text-[11px] text-[var(--text-muted)]">Skor Sesi</div>
                        <div className="text-lg font-black text-emerald-400 mt-0.5">
                          {sessionStats.scoreSum}/{sessionStats.maxSum || 50}
                        </div>
                      </div>
                      <div className="p-3.5 rounded-2xl bg-[var(--bg-subtle)]">
                        <div className="text-[11px] text-[var(--text-muted)]">Estimasi Total</div>
                        <div className="text-lg font-black text-[var(--accent)] mt-0.5">~{estTotal}/550</div>
                      </div>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      Estimasi dari latihanmu (passing grade umum: TWK 65, TIU 80, TKP 166). Geser terus untuk lanjut belajar!
                    </p>
                    <button
                      onClick={scrollToNextCard}
                      className="w-full py-3 rounded-2xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] font-bold text-sm"
                    >
                      Lanjut Scroll
                    </button>
                  </div>
                </section>
              );
            }

            if (card.kind === "materi-60s" && card.materiId) {
              const mat = MATERIAL_SUMMARY_BY_ID[card.materiId];
              if (!mat) return null;
              return (
                <section
                  key={card.key}
                  className="feed-snap-item h-full flex flex-col justify-center items-center px-5"
                >
                  <div className="w-full p-6 rounded-3xl bg-[var(--bg-card)] border border-[var(--accent-border)] space-y-4 shadow-xl">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-bold">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Materi 60 Detik • {mat.subtes}</span>
                    </div>
                    <h2 className="text-lg font-bold leading-snug">{mat.judul}</h2>
                    <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                      {mat.rangkumanSatuMenit}
                    </p>
                    <div className="flex gap-2 pt-2">
                      <Link
                        href={`/belajar/${mat.id}`}
                        className="flex-1 py-3 rounded-2xl bg-[var(--accent)] text-[var(--accent-fg)] font-bold text-xs text-center"
                      >
                        Baca lengkap
                      </Link>
                      <button
                        onClick={scrollToNextCard}
                        className="px-4 py-3 rounded-2xl bg-[var(--bg-subtle)] text-xs font-semibold"
                      >
                        Lanjut
                      </button>
                    </div>
                  </div>
                </section>
              );
            }

            return (
              <section
                key={card.key}
                className="feed-snap-item h-full flex flex-col justify-center items-center px-5 text-center"
              >
                <div className="w-full p-6 rounded-3xl bg-[var(--bg-card)] border border-emerald-500/30 space-y-4 shadow-xl">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto">
                    <Coffee className="w-6 h-6" />
                  </div>
                  <h2 className="text-lg font-bold">Sudah 30 Menit Scroll Nonstop!</h2>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    Istirahatkan mata 5 menit, minum air, dan regangkan bahu supaya fokus tetap tajam. Kartu ini tidak mengunci aplikasi.
                  </p>
                  <button
                    onClick={scrollToNextCard}
                    className="w-full py-3 rounded-2xl bg-emerald-500 text-slate-950 font-bold text-sm"
                  >
                    Siap, Lanjut Belajar
                  </button>
                </div>
              </section>
            );
          })
        )}
      </div>

      {/* DESKTOP CUSTOM SCROLL RAIL (↑ / ↓ + position pill, TikTok/Reels style) */}
      {cards.length > 0 && (
        <div className="hidden lg:flex flex-col items-center gap-2 fixed right-6 top-1/2 -translate-y-1/2 z-30">
          <button
            type="button"
            disabled={activeCardIndex === 0}
            onClick={scrollToPrevCard}
            aria-label="Soal sebelumnya"
            title="Soal sebelumnya (Panah Atas)"
            className="w-10 h-10 rounded-full bg-[var(--bg-card)] border border-[var(--border-strong)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-30 flex items-center justify-center shadow-md transition-all"
          >
            <ChevronUp className="w-5 h-5" />
          </button>
          <div className="px-2.5 py-1 rounded-full bg-[var(--bg-card)] border border-[var(--border)] text-[11px] font-mono font-bold text-[var(--text-muted)] shadow-sm">
            {activeCardIndex + 1} / ∞
          </div>
          <button
            type="button"
            onClick={scrollToNextCard}
            aria-label="Soal berikutnya"
            title="Soal berikutnya (Panah Bawah)"
            className="w-10 h-10 rounded-full bg-[var(--bg-card)] border border-[var(--border-strong)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] flex items-center justify-center shadow-md transition-all"
          >
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* ATUR KONTEN MODAL / BOTTOM SHEET */}
      {showControlSheet && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-xs sm:p-4"
          onClick={() => setShowControlSheet(false)}
        >
          <div
            className="w-full sm:max-w-xl max-h-[88dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[var(--bg-card)] border-t sm:border border-[var(--border-strong)] p-5 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <ContentControlPanel
              isPoolLow={isPoolLow}
              onClose={() => setShowControlSheet(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="h-full flex items-center justify-center text-sm text-[var(--text-muted)]">
          Memuat feed soal SKD 2026...
        </div>
      }
    >
      <FeedContent />
    </Suspense>
  );
}
