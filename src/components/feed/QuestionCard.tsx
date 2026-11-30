"use client";

import { topicLabel } from "@/types/syllabus";
import React, { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bookmark,
  BookOpen,
  ChevronDown,
  EyeOff,
  Flag,
  Heart,
  MoreHorizontal,
  Share2,
  Shuffle,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  Type,
  X,
} from "lucide-react";
import type { Question } from "@/types/question";
import { useAppStore } from "@/store/useAppStore";
import { SUBTES_STYLE, triggerHaptic } from "@/lib/utils";
import { FiguralRenderer } from "@/components/figural/FiguralRenderer";
import { QuestionInteractions, type InteractionResult } from "./QuestionInteractions";
import { ExplanationSheet } from "./ExplanationSheet";
import { RichText } from "@/components/ui/RichText";

interface QuestionCardProps {
  question: Question;
  sessionNumber: number;
  reasonLabel?: string;
  reasonDetail?: string;
  onShuffleFeed?: () => void;
  onAnswered?: (res: InteractionResult, topicWrongCount: number) => void;
  onJumpToWrong?: () => void;
  onDismissCard?: () => void;
  onNextCard?: () => void;
  onLockScrollBriefly?: () => void;
}

const FONT_MAP = {
  sm: { q: "text-[14.5px] leading-[1.6]", opt: "text-[13px]" },
  md: { q: "text-[15.5px] leading-[1.6]", opt: "text-[13.5px]" },
  lg: { q: "text-[17px] leading-[1.65]", opt: "text-[15px]" },
};

export function QuestionCard({
  question,
  sessionNumber,
  reasonLabel,
  reasonDetail,
  onShuffleFeed,
  onAnswered,
  onJumpToWrong,
  onDismissCard,
  onNextCard,
  onLockScrollBriefly,
}: QuestionCardProps) {
  const {
    settings,
    bookmarkedQuestionIds,
    recordAnswer,
    toggleBookmarkQuestion,
    dismissQuestion,
    reportQuestion,
    boostTopicAndType,
    muteTopicFor7Days,
    updateSettings,
  } = useAppStore();

  const [answered, setAnswered] = useState<InteractionResult | null>(null);
  const [topicWrongCount, setTopicWrongCount] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [showReasonPopup, setShowReasonPopup] = useState(false);
  const [showActionMenu, setShowActionMenu] = useState(false);
  const [showDoubleTapHeart, setShowDoubleTapHeart] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const startedAtRef = useRef<number>(Date.now());
  const lastTapRef = useRef<number>(0);
  const longPressTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const isBookmarked = bookmarkedQuestionIds.includes(question.id);
  const subStyle = SUBTES_STYLE[question.subtes];
  const topikLabel = topicLabel(question.topik);
  const fonts = FONT_MAP[settings.fontSize];

  const flashToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  const handleComplete = (res: InteractionResult) => {
    setAnswered(res);
    onLockScrollBriefly?.();
    const secs = Math.round((Date.now() - startedAtRef.current) / 1000);
    const { topicWrongCount: wc } = recordAnswer({
      questionId: question.id,
      subtes: question.subtes,
      topik: question.topik,
      score: res.score,
      secondsSpent: secs,
    });
    setTopicWrongCount(wc);

    if (question.subtes === "TKP") {
      triggerHaptic(res.score === 5 ? 35 : 15, settings.hapticsEnabled);
    } else {
      triggerHaptic(res.isMaxScore ? 15 : [25, 45, 25], settings.hapticsEnabled);
    }

    onAnswered?.(res, wc);
  };

  const handleDoubleTapArea = () => {
    const now = Date.now();
    if (now - lastTapRef.current < 300) {
      const added = toggleBookmarkQuestion(question.id);
      triggerHaptic(20, settings.hapticsEnabled);
      setShowDoubleTapHeart(true);
      setTimeout(() => setShowDoubleTapHeart(false), 600);
      flashToast(added ? "Disimpan ke Tersimpan" : "Dihapus dari Tersimpan");
    }
    lastTapRef.current = now;
  };

  const handleShare = async () => {
    const url =
      typeof window !== "undefined"
        ? `${window.location.origin}/?soal=${encodeURIComponent(question.id)}`
        : "";
    const scoreLine = answered
      ? question.subtes === "TKP"
        ? `Skor TKP-ku: ${answered.score}/5.`
        : answered.isMaxScore
          ? "Aku jawab benar (+5)!"
          : "Soal ini lumayan mengecoh!"
      : "Coba kerjakan soal SKD 2026 ini:";
    const shareText = `[ScrollSKD 2026 • ${question.subtes} - ${topikLabel}]\n${question.pertanyaan.slice(0, 140)}...\n\n${scoreLine}\n${url}`;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: "ScrollSKD 2026", text: shareText, url });
        return;
      } catch {}
    }
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(shareText);
      flashToast("Tautan & ringkasan soal disalin!");
    }
  };

  const cycleFontSize = () => {
    const next = settings.fontSize === "sm" ? "md" : settings.fontSize === "md" ? "lg" : "sm";
    updateSettings({ fontSize: next });
    flashToast(`Ukuran huruf: ${next.toUpperCase()}`);
  };

  return (
    <article
      className="feed-snap-item relative w-full h-full flex flex-col bg-[var(--bg)]"
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest("button, input, a")) return;
        longPressTimerRef.current = setTimeout(() => {
          triggerHaptic(25, settings.hapticsEnabled);
          setShowActionMenu(true);
        }, 550);
      }}
      onPointerUp={() => {
        if (longPressTimerRef.current) clearTimeout(longPressTimerRef.current);
      }}
      onPointerMove={() => {
        if (longPressTimerRef.current) clearTimeout(longPressTimerRef.current);
      }}
      onTouchStart={(e) => {
        const t = e.touches[0];
        if (t) swipeStartRef.current = { x: t.clientX, y: t.clientY };
      }}
      onTouchEnd={(e) => {
        if (!swipeStartRef.current || question.tipeInteraksi === "benar-salah-cepat") return;
        const t = e.changedTouches[0];
        if (!t) return;
        const dx = t.clientX - swipeStartRef.current.x;
        const dy = Math.abs(t.clientY - swipeStartRef.current.y);
        swipeStartRef.current = null;
        if (dy > 50) return;
        if (dx > 85 && answered) {
          onJumpToWrong?.();
          flashToast("Melompat ke soal salah berikutnya...");
        } else if (dx < -85) {
          dismissQuestion(question.id, question.topik);
          flashToast("Ditandai sudah paham");
          onDismissCard?.();
        }
      }}
    >
      {/* Double-tap heart burst */}
      <AnimatePresence>
        {showDoubleTapHeart && (
          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1.15, opacity: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center"
          >
            <Heart className="w-20 h-20 fill-rose-500 text-rose-500 drop-shadow-2xl" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      {toast && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-50 px-3.5 py-1.5 rounded-full bg-zinc-900/95 border border-white/15 text-xs font-medium text-white shadow-xl whitespace-nowrap">
          {toast}
        </div>
      )}

      {/* ZONE 1 & 2: FULL-WIDTH SCROLLABLE QUESTION + OPTIONS STAGE */}
      <div
        className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 pt-4 pb-5 no-scrollbar"
        onClick={handleDoubleTapArea}
      >
        <div className="max-w-2xl mx-auto space-y-3.5">
        {/* Clean single-line card header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`shrink-0 px-2.5 py-0.5 rounded-lg text-[11px] font-bold border ${subStyle.badge}`}
            >
              {question.subtes}
            </span>
            <span className="text-xs font-semibold text-[var(--text-muted)] truncate">
              {topikLabel}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span
              className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide ${
                question.kesulitan === "HOTS"
                  ? "bg-rose-500/15 text-rose-400"
                  : question.kesulitan === "sulit"
                    ? "bg-amber-500/15 text-amber-400"
                    : "bg-[var(--bg-subtle)] text-[var(--text-muted)]"
              }`}
            >
              {question.kesulitan}
            </span>
            <span className="text-[11px] font-mono text-[var(--text-muted)]">#{sessionNumber}</span>
          </div>
        </div>

        {/* Subtle tappable algorithm reason */}
        {reasonLabel && (
          <div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowReasonPopup((v) => !v);
              }}
              className="inline-flex items-center gap-1.5 text-[11px] text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
            >
              <Sparkles className="w-3 h-3 text-[var(--accent)] shrink-0" />
              <span className="truncate">{reasonLabel}</span>
            </button>

            {showReasonPopup && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="mt-2 p-3 rounded-2xl bg-[var(--bg-card)] border border-[var(--accent-border)] text-xs space-y-2.5"
              >
                <p className="text-[var(--text)] leading-relaxed">{reasonDetail}</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      boostTopicAndType(question.topik, question.tipeInteraksi, -1);
                      setShowReasonPopup(false);
                      flashToast(`Topik ${topikLabel} dikurangi`);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-[var(--bg-subtle)] font-semibold"
                  >
                    Kurangi
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      muteTopicFor7Days(question.topik);
                      setShowReasonPopup(false);
                      flashToast(`${topikLabel} disembunyikan 7 hari`);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-rose-500/15 text-rose-300 font-semibold"
                  >
                    Matikan topik ini
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Elevated Question Reading Card (Brilliant / Threads style) */}
        <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] shadow-sm">
          <RichText
            content={question.pertanyaan}
            className={`font-medium text-[var(--text)] ${fonts.q}`}
          />
          {question.figuralSvg && (
            <div className="mt-3">
              <FiguralRenderer spec={question.figuralSvg} compact />
            </div>
          )}
        </div>

        {/* Full-width Interaction Area (zero right-rail overlap!) */}
        <div onClick={(e) => e.stopPropagation()}>
          <QuestionInteractions
            question={question}
            answered={answered}
            onComplete={handleComplete}
            fontSizeClass={fonts.opt}
          />
        </div>

        {/* Auto-suggest reading material after >=3 wrongs on this topic */}
        {answered && !answered.isMaxScore && topicWrongCount >= 3 && (
          <Link
            href={`/belajar/${question.materiId}#bab-${question.babMateriId}`}
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-amber-500/12 border border-amber-500/30 text-xs"
          >
            <div className="flex items-center gap-2 text-amber-200">
              <BookOpen className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                Sudah {topicWrongCount}× keliru di <strong>{topikLabel}</strong>. Baca materinya dulu yuk!
              </span>
            </div>
            <span className="font-bold text-amber-400 shrink-0">Baca →</span>
          </Link>
        )}
        </div>
      </div>

      {/* ZONE 3: SLEEK BOTTOM ACTION DOCK (Threads / Duolingo hybrid) */}
      <div className="shrink-0 px-4 sm:px-6 py-2.5 bg-[var(--bg-elevated)]/90 border-t border-[var(--border)]">
        <div className="max-w-2xl mx-auto">
        {answered ? (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between gap-2.5"
          >
            <div className="min-w-0">
              {question.subtes === "TKP" ? (
                <span className="text-sm font-black text-emerald-400">
                  +{answered.score}/5 Poin TKP
                </span>
              ) : answered.isMaxScore ? (
                <span className="text-sm font-black text-emerald-400">Benar • +5 Poin</span>
              ) : (
                <span className="text-sm font-black text-rose-400">Belum Tepat • +0</span>
              )}
              <button
                type="button"
                onClick={() => onNextCard?.()}
                className="flex items-center gap-0.5 text-[11px] text-[var(--text-muted)] hover:text-[var(--text)]"
              >
                <span>Geser ke atas untuk lanjut</span>
                <ChevronDown className="w-3 h-3" />
              </button>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  const added = toggleBookmarkQuestion(question.id);
                  triggerHaptic(15, settings.hapticsEnabled);
                  flashToast(added ? "Disimpan" : "Simpanan dihapus");
                }}
                aria-label="Simpan soal"
                className={`p-2.5 rounded-xl border ${
                  isBookmarked
                    ? "bg-amber-500/15 border-amber-400/50 text-amber-400"
                    : "bg-[var(--bg-subtle)] border-[var(--border)] text-[var(--text-muted)]"
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-amber-400" : ""}`} />
              </button>
              <button
                type="button"
                onClick={() => setShowExplanation(true)}
                className="px-4 py-2.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] font-bold text-xs shadow-xs transition-colors"
              >
                Lihat Pembahasan
              </button>
            </div>
          </motion.div>
        ) : (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  const added = toggleBookmarkQuestion(question.id);
                  triggerHaptic(15, settings.hapticsEnabled);
                  flashToast(added ? "Disimpan ke Tersimpan" : "Simpanan dibatalkan");
                }}
                aria-label="Simpan soal"
                className={`h-9 px-2.5 rounded-xl inline-flex items-center gap-1.5 text-xs font-medium transition-colors ${
                  isBookmarked
                    ? "bg-amber-500/15 text-amber-400"
                    : "text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-subtle)]"
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-amber-400" : ""}`} />
                <span>Simpan</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                aria-label="Bagikan soal"
                className="h-9 px-2.5 rounded-xl inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-subtle)]"
              >
                <Share2 className="w-4 h-4" />
                <span>Bagi</span>
              </button>

              {onShuffleFeed && (
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic(15, settings.hapticsEnabled);
                    onShuffleFeed();
                    flashToast("Urutan soal diacak ulang");
                  }}
                  aria-label="Acak ulang soal"
                  className="h-9 px-2.5 rounded-xl inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-subtle)]"
                >
                  <Shuffle className="w-4 h-4" />
                  <span>Acak</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={cycleFontSize}
                aria-label="Ubah ukuran huruf"
                className="w-9 h-9 rounded-xl flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-subtle)]"
              >
                <Type className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setShowActionMenu(true)}
                aria-label="Menu aksi lainnya"
                className="w-9 h-9 rounded-xl flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-subtle)]"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
        </div>
      </div>

      {/* LONG-PRESS / MORE QUICK ACTION MENU */}
      {showActionMenu && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-xs sm:p-4"
          onClick={() => setShowActionMenu(false)}
        >
          <div
            className="w-full sm:max-w-sm rounded-t-3xl sm:rounded-3xl bg-[var(--bg-card)] border-t sm:border border-[var(--border-strong)] p-4 pb-6 space-y-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-[var(--border)]">
              <span className="text-sm font-bold">Aksi Cepat Kartu</span>
              <button onClick={() => setShowActionMenu(false)} className="p-1">
                <X className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={() => {
                setShowActionMenu(false);
                setShowExplanation(true);
              }}
              className="w-full p-3 rounded-xl bg-[var(--bg-subtle)] text-left text-sm flex items-center gap-3"
            >
              <BookOpen className="w-4 h-4 text-[var(--accent)]" /> Lihat pembahasan &amp; materi
            </button>
            <button
              onClick={() => {
                boostTopicAndType(question.topik, question.tipeInteraksi, 1);
                setShowActionMenu(false);
                flashToast(`Memperbanyak ${topikLabel}`);
              }}
              className="w-full p-3 rounded-xl bg-[var(--bg-subtle)] text-left text-sm flex items-center gap-3"
            >
              <ThumbsUp className="w-4 h-4 text-emerald-400" /> Perbanyak seperti ini
            </button>
            <button
              onClick={() => {
                boostTopicAndType(question.topik, question.tipeInteraksi, -1);
                setShowActionMenu(false);
                flashToast(`Mengurangi ${topikLabel}`);
              }}
              className="w-full p-3 rounded-xl bg-[var(--bg-subtle)] text-left text-sm flex items-center gap-3"
            >
              <ThumbsDown className="w-4 h-4 text-amber-400" /> Kurangi seperti ini
            </button>
            <button
              onClick={() => {
                muteTopicFor7Days(question.topik);
                setShowActionMenu(false);
                flashToast(`Topik ${topikLabel} disembunyikan 7 hari`);
              }}
              className="w-full p-3 rounded-xl bg-rose-500/10 text-rose-300 text-left text-sm flex items-center gap-3"
            >
              <EyeOff className="w-4 h-4" /> Jangan tampilkan topik ini dulu (7 hari)
            </button>
            <button
              onClick={() => {
                reportQuestion(question.id);
                setShowActionMenu(false);
                flashToast("Laporan soal dicatat secara lokal");
              }}
              className="w-full p-3 rounded-xl bg-[var(--bg-subtle)] text-[var(--text-muted)] text-left text-sm flex items-center gap-3"
            >
              <Flag className="w-4 h-4" /> Laporkan soal
            </button>
          </div>
        </div>
      )}

      {/* EXPLANATION BOTTOM SHEET */}
      <ExplanationSheet
        open={showExplanation}
        onClose={() => setShowExplanation(false)}
        question={question}
        isMaxScore={answered ? answered.isMaxScore : false}
        earnedScore={answered?.score ?? 0}
        userAnswerSummary={answered?.summary}
      />
    </article>
  );
}
