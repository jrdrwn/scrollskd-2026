"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Flag,
  Grid,
  History,
  Play,
  ShieldAlert,
  X,
} from "lucide-react";
import { STATIC_QUESTIONS, QUESTION_BY_ID } from "@/data/soal";
import { ATURAN_SKD_2026, topicLabel } from "@/types/syllabus";
import type { OpsiHuruf, PilihanGandaQuestion } from "@/types/question";
import { useAppStore, type TryoutHistoryItem } from "@/store/useAppStore";
import {
  buildRandomTryoutSession,
  getTryoutPoolInfo,
  gradeTryoutSession,
  reconstructPrepared,
  type PreparedTryoutQuestion,
  type TryoutSession,
} from "@/lib/tryout-engine";
import { formatDuration, SUBTES_STYLE } from "@/lib/utils";
import { FiguralCellSvg, FiguralRenderer } from "@/components/figural/FiguralRenderer";
import { ExplanationSheet } from "@/components/feed/ExplanationSheet";
import { RichText } from "@/components/ui/RichText";
import { useTryoutGuard } from "@/store/useTryoutGuard";

const LETTERS: OpsiHuruf[] = ["A", "B", "C", "D", "E"];

export default function TryoutPage() {
  const { tryoutHistory, addTryoutResult, tryoutDraft, saveTryoutDraft, clearTryoutDraft } =
    useAppStore();
  const setGuard = useTryoutGuard((st) => st.setGuard);

  const [durasi, setDurasi] = useState<100 | 130>(100);
  const [session, setSession] = useState<TryoutSession | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, OpsiHuruf>>({});
  const [flagged, setFlagged] = useState<Set<string>>(new Set());
  const [secondsLeft, setSecondsLeft] = useState(100 * 60);
  const [startedAt, setStartedAt] = useState(0);
  const [showGrid, setShowGrid] = useState(false);
  const [showFinishConfirm, setShowFinishConfirm] = useState(false);

  // Result / Review state
  const [viewingResult, setViewingResult] = useState<{
    historyItem: TryoutHistoryItem;
    prepared: PreparedTryoutQuestion[];
  } | null>(null);
  const [reviewExpItem, setReviewExpItem] = useState<{
    prepared: PreparedTryoutQuestion;
    chosen?: OpsiHuruf;
  } | null>(null);

  const poolInfo = useMemo(() => getTryoutPoolInfo(STATIC_QUESTIONS), []);

  // Snapshot terbaru untuk menyimpan sesi (dibaca lewat ref agar fungsi simpan stabil).
  const latestRef = useRef({ session, answers, flagged, currentIdx, secondsLeft, startedAt });
  latestRef.current = { session, answers, flagged, currentIdx, secondsLeft, startedAt };

  const persistDraft = useCallback(() => {
    const L = latestRef.current;
    if (!L.session) return;
    const optionOrders: Record<string, OpsiHuruf[]> = {};
    for (const q of L.session.questions) optionOrders[q.original.id] = q.optionOrder;
    saveTryoutDraft({
      seed: L.session.seed,
      durasiMenit: L.session.durasiMenit,
      questionIds: L.session.questions.map((q) => q.original.id),
      optionOrders,
      answers: L.answers,
      flagged: Array.from(L.flagged),
      currentIdx: L.currentIdx,
      secondsLeft: L.secondsLeft,
      startedAt: L.startedAt,
      savedAt: Date.now(),
      isLimitedBank: L.session.isLimitedBank,
    });
  }, [saveTryoutDraft]);

  // Penjaga navigasi + simpan otomatis berkala selama tryout berjalan.
  useEffect(() => {
    if (!session) {
      setGuard(false, null);
      return;
    }
    setGuard(true, persistDraft);
    persistDraft();
    const iv = setInterval(persistDraft, 10000);
    return () => {
      clearInterval(iv);
      setGuard(false, null);
    };
  }, [session, persistDraft, setGuard]);

  // Simpan juga setiap jawaban / nomor / tanda ragu berubah.
  useEffect(() => {
    if (session) persistDraft();
  }, [answers, flagged, currentIdx, session, persistDraft]);

  // Countdown timer during active tryout
  useEffect(() => {
    if (!session) return;
    if (secondsLeft <= 0) {
      finishTryout();
      return;
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session, secondsLeft]);

  const startTryout = () => {
    const prevIds = tryoutHistory[0]?.questionIds ?? [];
    const built = buildRandomTryoutSession(STATIC_QUESTIONS, prevIds, durasi);
    setSession(built);
    setCurrentIdx(0);
    setAnswers({});
    setFlagged(new Set());
    setSecondsLeft(durasi * 60);
    setStartedAt(Date.now());
    setViewingResult(null);
    setShowFinishConfirm(false);
  };

  const resumeDraft = () => {
    if (!tryoutDraft) return;
    const prepared = reconstructPrepared(
      tryoutDraft.questionIds,
      tryoutDraft.optionOrders,
      QUESTION_BY_ID
    );
    if (prepared.length === 0) {
      clearTryoutDraft();
      return;
    }
    setSession({
      seed: tryoutDraft.seed,
      durasiMenit: tryoutDraft.durasiMenit,
      questions: prepared,
      isLimitedBank: tryoutDraft.isLimitedBank,
    });
    setAnswers(tryoutDraft.answers);
    setFlagged(new Set(tryoutDraft.flagged));
    setCurrentIdx(Math.min(tryoutDraft.currentIdx, prepared.length - 1));
    setSecondsLeft(tryoutDraft.secondsLeft);
    // Waktu berhenti saat tryout ditinggalkan: geser startedAt agar rata-rata detik/soal tetap wajar.
    setStartedAt(Date.now() - (tryoutDraft.durasiMenit * 60 - tryoutDraft.secondsLeft) * 1000);
    setViewingResult(null);
    setShowFinishConfirm(false);
  };

  const finishTryout = () => {
    if (!session) return;
    clearTryoutDraft();
    const finishedAt = Date.now();
    const elapsedSecs = Math.max(1, Math.round((finishedAt - startedAt) / 1000));
    const { scores, lulusUmum } = gradeTryoutSession(session.questions, answers);

    const optionOrders: Record<string, OpsiHuruf[]> = {};
    for (const q of session.questions) {
      optionOrders[q.original.id] = q.optionOrder;
    }

    const item: TryoutHistoryItem = {
      id: `to-${finishedAt}`,
      seed: session.seed,
      startedAt,
      finishedAt,
      durasiMenit: session.durasiMenit,
      totalSoal: session.questions.length,
      isLimitedBank: session.isLimitedBank,
      questionIds: session.questions.map((q) => q.original.id),
      optionOrders,
      userAnswers: answers,
      scores,
      lulusUmum,
      avgSecondsPerQuestion: Math.round(elapsedSecs / Math.max(1, session.questions.length)),
    };

    addTryoutResult(item);
    setViewingResult({ historyItem: item, prepared: session.questions });
    setSession(null);
    setShowFinishConfirm(false);
  };

  const openPastTryout = (item: TryoutHistoryItem) => {
    // Reconstruct prepared questions from saved ids & optionOrders
    const prepared: PreparedTryoutQuestion[] = [];
    for (const qid of item.questionIds) {
      const q = QUESTION_BY_ID[qid];
      if (!q || q.tipeInteraksi !== "pilihan-ganda") continue;
      const order = item.optionOrders[qid] ?? LETTERS;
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
        displayedSkorOpsi = order.map(
          (origL) => q.skorOpsi![LETTERS.indexOf(origL)]!
        ) as [number, number, number, number, number];
      } else if (q.kunciJawaban) {
        displayedKunci = LETTERS[order.indexOf(q.kunciJawaban)]!;
      }
      prepared.push({
        original: q as PilihanGandaQuestion,
        optionOrder: order,
        displayedOpsi,
        displayedKunci,
        displayedSkorOpsi,
      });
    }
    setViewingResult({ historyItem: item, prepared });
  };

  /* 1. ACTIVE CAT TRYOUT SCREEN */
  if (session) {
    const cur = session.questions[currentIdx]!;
    const q = cur.original;
    const chosen = answers[q.id];
    const isFlagged = flagged.has(q.id);
    const answeredCount = Object.keys(answers).length;
    const subStyle = SUBTES_STYLE[q.subtes];

    return (
      <div className="flex-1 min-h-0 bg-[var(--bg)] flex justify-center">
        <div className="w-full max-w-6xl h-full flex flex-col border-x border-[var(--border)]">
          {/* CAT Header */}
          <header className="px-4 py-3 bg-[var(--bg-card)] border-b border-[var(--border)] flex items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-1.5">
                <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${subStyle.badge}`}>
                  {q.subtes}
                </span>
                <span className="text-xs font-bold">
                  Soal {currentIdx + 1}/{session.questions.length}
                </span>
              </div>
              <p className="text-[11px] text-[var(--text-muted)]">
                Dijawab: {answeredCount} • Ragu: {flagged.size}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`px-2.5 py-1 rounded-xl font-mono text-sm font-bold inline-flex items-center gap-1 ${
                  secondsLeft < 600
                    ? "bg-rose-500/20 text-rose-400"
                    : "bg-[var(--bg-subtle)] text-[var(--accent)]"
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                {formatDuration(secondsLeft)}
              </span>
              <button
                onClick={() => setShowGrid(true)}
                aria-label="Daftar nomor soal"
                className="lg:hidden p-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)]"
              >
                <Grid className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* Question Body + Desktop Side-by-Side 1–110 Number Grid */}
          <div className="flex-1 min-h-0 flex overflow-hidden">
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              <div className="max-w-2xl mx-auto space-y-4">
                <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)]">
                  <RichText
                    content={q.pertanyaan}
                    className="text-[15px] font-medium text-[var(--text)]"
                  />
                </div>
                {q.figuralSvg && <FiguralRenderer spec={q.figuralSvg} compact />}

                <div className="space-y-2">
                  {LETTERS.map((letter) => {
                    const origLetter = cur.optionOrder[LETTERS.indexOf(letter)]!;
                    const svgOpt = q.figuralSvg?.optionCells?.[origLetter];
                    const selected = chosen === letter;
                    return (
                      <button
                        key={letter}
                        type="button"
                        onClick={() => setAnswers((p) => ({ ...p, [q.id]: letter }))}
                        className={`tactile-option w-full min-h-[50px] px-3.5 py-2.5 rounded-2xl border text-left flex items-center gap-3 transition-colors ${
                          selected
                            ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--text)]"
                            : "bg-[var(--bg-card)] border-[var(--border)] text-[var(--text)]"
                        }`}
                      >
                        <span
                          className={`w-7 h-7 rounded-xl shrink-0 flex items-center justify-center text-xs font-bold ${
                            selected
                              ? "bg-[var(--accent)] text-[var(--accent-fg)]"
                              : "bg-[var(--bg-subtle)] text-[var(--text)]"
                          }`}
                        >
                          {letter}
                        </span>
                        {svgOpt ? (
                          <FiguralCellSvg cell={svgOpt} size={50} />
                        ) : (
                          <span className="text-sm leading-snug">{cur.displayedOpsi[letter]}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Desktop Side-by-Side CAT Navigation Panel (lg+) */}
            <aside className="hidden lg:flex lg:flex-col w-72 shrink-0 bg-[var(--bg-elevated)] border-l border-[var(--border)] p-4 gap-3 overflow-y-auto">
              <div className="space-y-1">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Nomor Soal ({session.questions.length})
                </h3>
                <div className="flex flex-wrap gap-2 text-[10px] text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded bg-emerald-500" /> Dijawab ({answeredCount})
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded bg-amber-500" /> Ragu ({flagged.size})
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {session.questions.map((item, idx) => {
                  const isAns = Boolean(answers[item.original.id]);
                  const isFlg = flagged.has(item.original.id);
                  const isCur = idx === currentIdx;
                  return (
                    <button
                      key={item.original.id}
                      onClick={() => setCurrentIdx(idx)}
                      className={`h-8 rounded-lg text-xs font-bold border transition-colors ${
                        isCur ? "ring-2 ring-[var(--accent)]" : ""
                      } ${
                        isFlg
                          ? "bg-amber-500/25 border-amber-400 text-amber-200"
                          : isAns
                            ? "bg-emerald-500/25 border-emerald-500 text-emerald-200"
                            : "bg-[var(--bg-subtle)] border-[var(--border)] text-[var(--text-muted)]"
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </aside>
          </div>

          {/* CAT Bottom Controls */}
          <footer className="p-3 bg-[var(--bg-card)] border-t border-[var(--border)] flex items-center gap-2">
            <button
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="p-2.5 rounded-xl bg-[var(--bg-subtle)] disabled:opacity-30"
              aria-label="Soal sebelumnya"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() =>
                setFlagged((prev) => {
                  const next = new Set(prev);
                  if (next.has(q.id)) next.delete(q.id);
                  else next.add(q.id);
                  return next;
                })
              }
              className={`px-3 py-2.5 rounded-xl text-xs font-bold border inline-flex items-center gap-1 ${
                isFlagged
                  ? "bg-amber-500/20 border-amber-400 text-amber-300"
                  : "bg-[var(--bg-subtle)] border-[var(--border)] text-[var(--text-muted)]"
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              Ragu
            </button>
            {currentIdx < session.questions.length - 1 ? (
              <button
                onClick={() => setCurrentIdx((i) => i + 1)}
                className="flex-1 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-fg)] font-bold text-sm inline-flex items-center justify-center gap-1"
              >
                Berikutnya
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => setShowFinishConfirm(true)}
                className="flex-1 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm"
              >
                Selesai Tryout
              </button>
            )}
            <button
              onClick={() => setShowFinishConfirm(true)}
              className="px-3 py-2.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 font-bold text-xs"
            >
              Akhiri
            </button>
          </footer>

          {/* Question Grid Drawer */}
          {showGrid && (
            <div
              className="fixed inset-0 z-50 bg-black/70 flex items-end justify-center"
              onClick={() => setShowGrid(false)}
            >
              <div
                className="w-full max-w-[430px] max-h-[75dvh] overflow-y-auto rounded-t-3xl bg-[var(--bg-card)] border-t border-[var(--border)] p-4 space-y-3"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold">Navigasi Nomor Soal ({session.questions.length})</h3>
                  <button onClick={() => setShowGrid(false)} className="p-1">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex gap-3 text-[11px] text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded bg-emerald-500" /> Dijawab
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded bg-amber-500" /> Ragu-ragu
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded bg-[var(--bg-subtle)] border border-[var(--border)]" /> Belum
                  </span>
                </div>
                <div className="grid grid-cols-7 gap-1.5">
                  {session.questions.map((item, idx) => {
                    const isAns = Boolean(answers[item.original.id]);
                    const isFlg = flagged.has(item.original.id);
                    const isCur = idx === currentIdx;
                    return (
                      <button
                        key={item.original.id}
                        onClick={() => {
                          setCurrentIdx(idx);
                          setShowGrid(false);
                        }}
                        className={`h-9 rounded-lg text-xs font-bold border ${
                          isCur ? "ring-2 ring-[var(--accent)]" : ""
                        } ${
                          isFlg
                            ? "bg-amber-500/25 border-amber-400 text-amber-200"
                            : isAns
                              ? "bg-emerald-500/25 border-emerald-500 text-emerald-200"
                              : "bg-[var(--bg-subtle)] border-[var(--border)] text-[var(--text-muted)]"
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Finish confirmation */}
          {showFinishConfirm && (
            <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-5">
              <div className="w-full max-w-[350px] rounded-3xl bg-[var(--bg-card)] border border-[var(--border)] p-5 space-y-4">
                <h3 className="text-base font-bold">Akhiri Tryout Sekarang?</h3>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Kamu sudah menjawab <strong>{answeredCount}</strong> dari{" "}
                  <strong>{session.questions.length}</strong> soal (masih kosong:{" "}
                  {session.questions.length - answeredCount}). Setelah selesai, skor dan pembahasan lengkap akan ditampilkan.
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowFinishConfirm(false)}
                    className="flex-1 py-2.5 rounded-xl bg-[var(--bg-subtle)] text-xs font-semibold"
                  >
                    Lanjut Kerjakan
                  </button>
                  <button
                    onClick={finishTryout}
                    className="flex-1 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs"
                  >
                    Ya, Selesai
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* 2. TRYOUT RESULT & REVIEW SCREEN */
  if (viewingResult) {
    const { historyItem, prepared } = viewingResult;
    const { scores } = historyItem;
    const subtesRows = [
      { key: "TWK" as const, score: scores.TWK, pg: ATURAN_SKD_2026.subtes.TWK.passingGrade, max: 150 },
      { key: "TIU" as const, score: scores.TIU, pg: ATURAN_SKD_2026.subtes.TIU.passingGrade, max: 175 },
      { key: "TKP" as const, score: scores.TKP, pg: ATURAN_SKD_2026.subtes.TKP.passingGrade, max: 225 },
    ];

    return (
      <div className="p-4 sm:p-6 max-w-3xl mx-auto space-y-5">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setViewingResult(null)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)]"
          >
            <ChevronLeft className="w-4 h-4" /> Kembali ke Tryout
          </button>
          <span className="text-[11px] font-mono text-[var(--text-muted)]">
            Seed #{historyItem.seed}
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-[var(--bg-card)] border border-[var(--border)] text-center space-y-2">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
              historyItem.lulusUmum
                ? "bg-emerald-500/20 text-emerald-400"
                : "bg-rose-500/20 text-rose-400"
            }`}
          >
            {historyItem.lulusUmum ? (
              <>
                <CheckCircle2 className="w-4 h-4" /> Memenuhi Passing Grade Umum
              </>
            ) : (
              <>
                <ShieldAlert className="w-4 h-4" /> Belum Memenuhi Passing Grade Umum
              </>
            )}
          </span>
          <div className="text-4xl font-black">
            {scores.total}
            <span className="text-base text-[var(--text-muted)] font-semibold"> / 550</span>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            Rata-rata {historyItem.avgSecondsPerQuestion} detik/soal • {historyItem.totalSoal} soal ({historyItem.durasiMenit} mnt)
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {subtesRows.map((r) => {
            const pass = r.score >= r.pg;
            return (
              <div
                key={r.key}
                className={`p-3 rounded-2xl border text-center ${
                  pass
                    ? "bg-emerald-500/10 border-emerald-500/30"
                    : "bg-rose-500/10 border-rose-500/30"
                }`}
              >
                <div className="text-xs font-bold">{r.key}</div>
                <div className="text-xl font-black mt-0.5">{r.score}</div>
                <div className="text-[10px] text-[var(--text-muted)]">PG: {r.pg} / {r.max}</div>
              </div>
            );
          })}
        </div>

        {/* Question-by-question review */}
        <section className="space-y-2">
          <h2 className="text-sm font-bold">Pembahasan Per Soal (Ketuk untuk Membuka)</h2>
          <div className="space-y-2">
            {prepared.map((item, idx) => {
              const q = item.original;
              const chosen = historyItem.userAnswers[q.id];
              let earned = 0;
              if (chosen) {
                if (q.subtes === "TKP" && item.displayedSkorOpsi) {
                  earned = item.displayedSkorOpsi[LETTERS.indexOf(chosen)] ?? 0;
                } else if (chosen === item.displayedKunci) {
                  earned = 5;
                }
              }
              const isMax = earned === 5;
              return (
                <button
                  key={q.id}
                  onClick={() => setReviewExpItem({ prepared: item, chosen })}
                  className="w-full p-3 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] text-left flex items-center justify-between gap-3"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-[11px]">
                      <span className="font-bold">#{idx + 1}</span>
                      <span className={SUBTES_STYLE[q.subtes].text}>{q.subtes}</span>
                      <span className="text-[var(--text-muted)] truncate">• {topicLabel(q.topik)}</span>
                    </div>
                    <p className="text-xs text-[var(--text)] truncate mt-0.5">{q.pertanyaan}</p>
                  </div>
                  <span
                    className={`shrink-0 px-2 py-1 rounded-lg text-xs font-bold ${
                      isMax
                        ? "bg-emerald-500/15 text-emerald-400"
                        : q.subtes === "TKP" && earned >= 3
                          ? "bg-amber-500/15 text-amber-300"
                          : "bg-rose-500/15 text-rose-400"
                    }`}
                  >
                    {chosen ? `+${earned}` : "Kosong"}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {reviewExpItem && (
          <ExplanationSheet
            open
            onClose={() => setReviewExpItem(null)}
            question={reviewExpItem.prepared.original}
            isMaxScore={
              reviewExpItem.prepared.original.subtes === "TKP"
                ? (reviewExpItem.chosen &&
                    reviewExpItem.prepared.displayedSkorOpsi?.[
                      LETTERS.indexOf(reviewExpItem.chosen)
                    ]) === 5
                : reviewExpItem.chosen === reviewExpItem.prepared.displayedKunci
            }
            earnedScore={
              !reviewExpItem.chosen
                ? 0
                : reviewExpItem.prepared.original.subtes === "TKP"
                  ? reviewExpItem.prepared.displayedSkorOpsi?.[
                      LETTERS.indexOf(reviewExpItem.chosen)
                    ] ?? 0
                  : reviewExpItem.chosen === reviewExpItem.prepared.displayedKunci
                    ? 5
                    : 0
            }
            userAnswerSummary={
              reviewExpItem.chosen
                ? `${reviewExpItem.chosen} — ${reviewExpItem.prepared.displayedOpsi[reviewExpItem.chosen].slice(0, 45)}`
                : "Tidak dijawab (kosong)"
            }
          />
        )}
      </div>
    );
  }

  /* 3. TRYOUT LOBBY */
  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto space-y-5">
      <header className="space-y-1">
        <h1 className="text-xl font-black">Mode Tryout CAT 2026</h1>
        <p className="text-xs text-[var(--text-muted)]">
          Simulasi resmi {ATURAN_SKD_2026.dasarHukum}. Soal, urutan, dan posisi opsi A–E diacak ulang setiap sesi — tidak dipengaruhi filter feed.
        </p>
      </header>

      {tryoutDraft && (
        <div className="p-4 rounded-3xl bg-[var(--accent-soft)] border border-[var(--accent-border)] space-y-3">
          <div>
            <div className="text-sm font-black">Tryout belum selesai</div>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              {Object.keys(tryoutDraft.answers).length} dari {tryoutDraft.questionIds.length} soal terjawab • sisa waktu{" "}
              {formatDuration(tryoutDraft.secondsLeft)}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={resumeDraft}
              className="flex-1 py-2.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] font-bold text-sm"
            >
              Lanjutkan Tryout
            </button>
            <button
              onClick={clearTryoutDraft}
              className="px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] text-xs font-semibold"
            >
              Buang
            </button>
          </div>
        </div>
      )}

      <div className="p-4 rounded-3xl bg-[var(--bg-card)] border border-[var(--border)] space-y-4">
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-2.5 rounded-2xl bg-[var(--bg-subtle)]">
            <div className="text-xs font-bold text-blue-400">TWK</div>
            <div className="text-lg font-black">30</div>
            <div className="text-[10px] text-[var(--text-muted)]">PG 65 / 150</div>
          </div>
          <div className="p-2.5 rounded-2xl bg-[var(--bg-subtle)]">
            <div className="text-xs font-bold text-purple-400">TIU</div>
            <div className="text-lg font-black">35</div>
            <div className="text-[10px] text-[var(--text-muted)]">PG 80 / 175</div>
          </div>
          <div className="p-2.5 rounded-2xl bg-[var(--bg-subtle)]">
            <div className="text-xs font-bold text-emerald-400">TKP</div>
            <div className="text-lg font-black">45</div>
            <div className="text-[10px] text-[var(--text-muted)]">PG 166 / 225</div>
          </div>
        </div>

        {poolInfo.limited && (
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-2 text-xs text-amber-200">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              Bank soal belum cukup untuk 110 soal unik (
              {poolInfo.short.map((x) => `${x.subtes} ${x.have}/${x.need}`).join(", ")}). Tryout hanya berisi soal yang tersedia dan tidak mengulang soal untuk menambal jumlahnya.
            </span>
          </div>
        )}

        <div className="space-y-2">
          <span className="text-xs font-bold text-[var(--text-muted)]">Pilih Durasi Ujian:</span>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setDurasi(100)}
              className={`p-3 rounded-2xl border text-left ${
                durasi === 100
                  ? "bg-[var(--accent-soft)] border-[var(--accent)]"
                  : "bg-[var(--bg-subtle)] border-[var(--border)]"
              }`}
            >
              <div className="text-sm font-bold">100 Menit</div>
              <div className="text-[11px] text-[var(--text-muted)]">Durasi standar umum</div>
            </button>
            <button
              onClick={() => setDurasi(130)}
              className={`p-3 rounded-2xl border text-left ${
                durasi === 130
                  ? "bg-[var(--accent-soft)] border-[var(--accent)]"
                  : "bg-[var(--bg-subtle)] border-[var(--border)]"
              }`}
            >
              <div className="text-sm font-bold">130 Menit</div>
              <div className="text-[11px] text-[var(--text-muted)]">Aksesibilitas disabilitas netra</div>
            </button>
          </div>
        </div>

        <button
          onClick={startTryout}
          className="w-full py-3.5 rounded-2xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] font-black text-sm inline-flex items-center justify-center gap-2"
        >
          <Play className="w-4 h-4 fill-current" />
          Mulai Tryout Acak (110 Soal)
        </button>
      </div>

      {/* History */}
      <section className="space-y-2.5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
          <History className="w-3.5 h-3.5" /> Riwayat Tryout ({tryoutHistory.length})
        </h2>
        {tryoutHistory.length === 0 ? (
          <div className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] text-center text-xs text-[var(--text-muted)]">
            <ClipboardCheck className="w-8 h-8 mx-auto mb-2 opacity-40" />
            Belum ada riwayat tryout. Mulai simulasi pertamamu di atas!
          </div>
        ) : (
          <div className="space-y-2">
            {tryoutHistory.map((h) => (
              <button
                key={h.id}
                onClick={() => openPastTryout(h)}
                className="w-full p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] text-left flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-black">{h.scores.total}/550</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        h.lulusUmum
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-rose-500/15 text-rose-400"
                      }`}
                    >
                      {h.lulusUmum ? "Lulus PG" : "Belum PG"}
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                    TWK {h.scores.TWK} • TIU {h.scores.TIU} • TKP {h.scores.TKP}
                  </p>
                  <p className="text-[10px] text-[var(--text-muted)]">
                    {new Date(h.finishedAt).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}{" "}
                    • Seed #{h.seed}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[var(--accent)]">Pembahasan →</span>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
