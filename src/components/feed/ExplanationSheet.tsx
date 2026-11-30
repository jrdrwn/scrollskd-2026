"use client";

import { topicLabel } from "@/types/syllabus";
import React from "react";
import Link from "next/link";
import { BookOpen, CheckCircle2, Lightbulb, Sparkles, X, AlertTriangle, ArrowRight } from "lucide-react";
import type { Question } from "@/types/question";
import { getMaterialAndBabSummary } from "@/data/materi/summary";
import { RichText } from "@/components/ui/RichText";

interface ExplanationSheetProps {
  open: boolean;
  onClose: () => void;
  question: Question;
  /** True if TWK/TIU correct OR TKP poin 5; False if wrong or TKP < 5 */
  isMaxScore: boolean;
  earnedScore: number;
  userAnswerSummary?: string;
}

export function ExplanationSheet({
  open,
  onClose,
  question,
  isMaxScore,
  earnedScore,
  userAnswerSummary,
}: ExplanationSheetProps) {
  if (!open) return null;

  const { materi, bab } = getMaterialAndBabSummary(question.materiId, question.babMateriId);
  const deepLinkHref = `/belajar/${question.materiId}#bab-${question.babMateriId}`;
  const isTkp = question.subtes === "TKP";

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-xs sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-xl max-h-[88dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[var(--bg-card)] border-t sm:border border-[var(--border-strong)] p-5 pb-8 sm:p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1.5 rounded-full bg-[var(--border)] mx-auto mb-4" />

        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            {isMaxScore ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                <CheckCircle2 className="w-4 h-4" />
                {isTkp ? `Poin Maksimal (${earnedScore}/5)` : `Jawaban Benar (+${earnedScore})`}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30">
                <AlertTriangle className="w-4 h-4" />
                {isTkp ? `Poin ${earnedScore}/5 — Belum Maksimal` : "Belum Tepat — Pembahasan Detail"}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="Tutup pembahasan"
            className="p-1.5 rounded-full bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {userAnswerSummary && (
          <div className="mb-4 px-3 py-2 rounded-xl bg-[var(--bg-subtle)] text-xs text-[var(--text-muted)]">
            Pilihanmu: <span className="text-[var(--text)] font-medium">{userAnswerSummary}</span>
          </div>
        )}

        {isMaxScore ? (
          /* PEMBAHASAN SINGKAT (MAX 5 KALIMAT) UNTUK JAWABAN BENAR / TKP POIN 5 */
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-[var(--text)] mb-1.5">Pembahasan Singkat</h3>
              <RichText
                content={question.pembahasan}
                className="text-sm text-[var(--text-muted)]"
              />
            </div>
            <div className="p-3.5 rounded-2xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-start gap-2.5">
              <Lightbulb className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed">
                <span className="font-semibold text-[var(--accent)] block mb-0.5">Trik & Kata Kunci</span>
                <span className="text-[var(--text)]">{question.trik}</span>
              </div>
            </div>
          </div>
        ) : (
          /* PEMBAHASAN DETAIL TERSTRUKTUR 4 BAGIAN UNTUK JAWABAN SALAH / TKP < 5 */
          <div className="space-y-3.5">
            <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/25">
              <h4 className="text-xs font-bold uppercase tracking-wide text-rose-400 mb-1.5">
                1. {isTkp ? "Kenapa Pilihanmu Belum Poin 5" : "Kenapa Jawabanmu Belum Tepat"}
              </h4>
              <RichText
                content={question.pembahasanSalah.kenapaBisaSalah}
                className="text-sm text-[var(--text)]"
              />
            </div>

            <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25">
              <h4 className="text-xs font-bold uppercase tracking-wide text-emerald-400 mb-1.5">
                2. {isTkp ? "Kenapa Opsi Poin 5 Paling Tepat" : "Kenapa Jawaban Benar Paling Tepat"}
              </h4>
              <RichText
                content={question.pembahasanSalah.kenapaJawabanBenarTepat}
                className="text-sm text-[var(--text)]"
              />
            </div>

            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/25">
              <h4 className="text-xs font-bold uppercase tracking-wide text-amber-400 mb-1.5">
                3. Kenapa Pengecoh Terdekat Menggoda
              </h4>
              <RichText
                content={question.pembahasanSalah.kenapaPengecohTerdekatSalah}
                className="text-sm text-[var(--text)]"
              />
            </div>

            {isTkp && question.pembahasanSalah.perbandinganTkp && (
              <div className="p-3.5 rounded-2xl bg-purple-500/10 border border-purple-500/25">
                <h4 className="text-xs font-bold uppercase tracking-wide text-purple-400 mb-1.5">
                  Perbandingan Tindakan (Poin 5 vs Pilihan Lain)
                </h4>
                <RichText
                  content={question.pembahasanSalah.perbandinganTkp}
                  className="text-sm text-[var(--text)]"
                />
              </div>
            )}

            <div className="p-3.5 rounded-2xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed">
                <span className="font-semibold text-[var(--accent)] block mb-0.5">4. Trik & Kata Kunci</span>
                <span className="text-[var(--text)]">{question.pembahasanSalah.trik}</span>
              </div>
            </div>
          </div>
        )}

        {/* BLOK WAJIB: DARI PEMBAHASAN LANGSUNG KE BAB MATERI */}
        <div className="mt-5 p-4 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)]">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent)] mb-1">
            <BookOpen className="w-4 h-4" />
            <span>Baca di materi</span>
          </div>
          <p className="text-sm font-semibold text-[var(--text)]">
            {topicLabel(question.topik)}
          </p>
          <p className="text-xs text-[var(--text-muted)] mt-0.5 mb-3">
            Bab: {bab?.subjudul ?? question.babMateriId}
          </p>
          <Link
            href={deepLinkHref}
            onClick={onClose}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] font-bold text-sm transition-colors"
          >
            Baca bagian ini
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
