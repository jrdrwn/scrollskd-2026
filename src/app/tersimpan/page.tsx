"use client";

import { topicLabel } from "@/types/syllabus";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Bookmark,
  BookOpen,
  Highlighter,
  Play,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { QUESTION_BY_ID } from "@/data/soal";
import { MATERIAL_SUMMARY_BY_ID } from "@/data/materi/summary";
import { useAppStore } from "@/store/useAppStore";
import { SUBTES_STYLE } from "@/lib/utils";
import type { Question } from "@/types/question";
import { QuestionCard } from "@/components/feed/QuestionCard";

type TabType = "soal" | "materi" | "review";

export default function TersimpanPage() {
  const {
    bookmarkedQuestionIds,
    bookmarkedMaterialIds,
    highlights,
    answersById,
    removeBookmarksBulk,
    toggleMaterialBookmark,
    removeHighlight,
  } = useAppStore();

  const [tab, setTab] = useState<TabType>("soal");
  const [selectedForDelete, setSelectedForDelete] = useState<Set<string>>(new Set());
  const [activeFeedQuestions, setActiveFeedQuestions] = useState<Question[] | null>(null);

  const savedQuestions = useMemo(
    () =>
      bookmarkedQuestionIds
        .map((id) => QUESTION_BY_ID[id])
        .filter((q): q is Question => Boolean(q)),
    [bookmarkedQuestionIds]
  );

  const reviewQuestions = useMemo(() => {
    return Object.values(answersById)
      .filter((r) => r.wrongCount > 0 || (r.subtes === "TKP" && r.lastScore < 4))
      .sort((a, b) => b.wrongCount - a.wrongCount)
      .map((r) => ({ rec: r, q: QUESTION_BY_ID[r.questionId] }))
      .filter((x): x is { rec: typeof x.rec; q: Question } => Boolean(x.q));
  }, [answersById]);

  if (activeFeedQuestions) {
    return (
      <div className="relative h-full flex flex-col">
        <div className="shrink-0 px-4 py-2.5 bg-[var(--bg)] border-b border-[var(--border)]">
          <button
            onClick={() => setActiveFeedQuestions(null)}
            className="px-3 py-1.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-strong)] text-xs font-bold"
          >
            ← Tutup Feed Khusus ({activeFeedQuestions.length})
          </button>
        </div>
        <div className="feed-container flex-1 min-h-0 w-full">
          {activeFeedQuestions.map((q, idx) => (
            <QuestionCard
              key={q.id}
              question={q}
              sessionNumber={idx + 1}
              reasonLabel={tab === "review" ? "Mode Review Kesalahan" : "Dari Soal Tersimpan"}
              reasonDetail="Kamu sedang mengerjakan ulang daftar soal khusus."
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto space-y-4">
      <header className="space-y-1">
        <h1 className="text-xl font-black">Tersimpan &amp; Review</h1>
        <p className="text-xs text-[var(--text-muted)]">
          Ulangi soal bookmark, sorotan materi, dan soal yang pernah keliru.
        </p>
      </header>

      {/* Tabs */}
      <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)]">
        {(
          [
            ["soal", `Soal (${savedQuestions.length})`],
            ["materi", `Materi (${bookmarkedMaterialIds.length})`],
            ["review", `Review (${reviewQuestions.length})`],
          ] as [TabType, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`py-2 rounded-xl text-xs font-bold transition-colors ${
              tab === id ? "bg-[var(--accent)] text-[var(--accent-fg)]" : "text-[var(--text-muted)]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* TAB 1: SOAL TERSIMPAN */}
      {tab === "soal" && (
        <div className="space-y-3">
          {savedQuestions.length > 0 && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveFeedQuestions(savedQuestions)}
                className="flex-1 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-fg)] font-bold text-xs inline-flex items-center justify-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Kerjakan Ulang di Feed ({savedQuestions.length})
              </button>
              {selectedForDelete.size > 0 && (
                <button
                  onClick={() => {
                    removeBookmarksBulk(Array.from(selectedForDelete));
                    setSelectedForDelete(new Set());
                  }}
                  className="px-3 py-2.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs font-bold inline-flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Hapus ({selectedForDelete.size})
                </button>
              )}
            </div>
          )}

          {savedQuestions.length === 0 ? (
            <div className="p-8 rounded-3xl bg-[var(--bg-card)] border border-[var(--border)] text-center space-y-2">
              <Bookmark className="w-8 h-8 mx-auto text-[var(--text-muted)] opacity-40" />
              <p className="text-xs text-[var(--text-muted)]">
                Belum ada soal tersimpan. Ketuk ikon Bookmark atau double-tap kartu soal di Beranda.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {savedQuestions.map((q) => {
                const checked = selectedForDelete.has(q.id);
                return (
                  <div
                    key={q.id}
                    className="p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] flex items-start gap-3"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setSelectedForDelete((prev) => {
                          const next = new Set(prev);
                          if (next.has(q.id)) next.delete(q.id);
                          else next.add(q.id);
                          return next;
                        })
                      }
                      className="mt-1 accent-rose-500"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 text-[11px]">
                        <span className={`font-bold ${SUBTES_STYLE[q.subtes].text}`}>{q.subtes}</span>
                        <span className="text-[var(--text-muted)] truncate">• {topicLabel(q.topik)}</span>
                      </div>
                      <p className="text-xs text-[var(--text)] line-clamp-2 mt-1">{q.pertanyaan}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: MATERI & HIGHLIGHT */}
      {tab === "materi" && (
        <div className="space-y-4">
          <section className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Materi Di-bookmark ({bookmarkedMaterialIds.length})
            </h2>
            {bookmarkedMaterialIds.length === 0 ? (
              <p className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] text-xs text-[var(--text-muted)]">
                Belum ada materi yang di-bookmark di Mode Belajar.
              </p>
            ) : (
              bookmarkedMaterialIds.map((id) => {
                const m = MATERIAL_SUMMARY_BY_ID[id];
                if (!m) return null;
                return (
                  <div
                    key={id}
                    className="p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] flex items-center justify-between gap-2"
                  >
                    <Link href={`/belajar/${m.id}`} className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 text-xs">
                        <BookOpen className="w-3.5 h-3.5 text-[var(--accent)]" />
                        <span className="font-bold truncate">{m.judul}</span>
                      </div>
                      <p className="text-[11px] text-[var(--text-muted)] mt-0.5">{topicLabel(m.topik)}</p>
                    </Link>
                    <button
                      onClick={() => toggleMaterialBookmark(id)}
                      className="p-2 text-rose-400"
                      aria-label="Hapus bookmark materi"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })
            )}
          </section>

          <section className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
              <Highlighter className="w-3.5 h-3.5 text-amber-400" />
              Sorotan Kalimat ({highlights.length})
            </h2>
            {highlights.length === 0 ? (
              <p className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] text-xs text-[var(--text-muted)]">
                Belum ada sorotan tersimpan. Ketuk ikon highlighter di bab materi mana saja.
              </p>
            ) : (
              highlights.map((h) => {
                const m = MATERIAL_SUMMARY_BY_ID[h.materiId];
                return (
                  <div
                    key={h.id}
                    className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-1.5"
                  >
                    <p className="text-xs text-[var(--text)] leading-relaxed">“{h.teks}”</p>
                    <div className="flex items-center justify-between text-[11px]">
                      <Link
                        href={`/belajar/${h.materiId}#bab-${h.babId}`}
                        className="text-[var(--accent)] underline"
                      >
                        {m ? topicLabel(m.topik) : h.materiId} →
                      </Link>
                      <button onClick={() => removeHighlight(h.id)} className="text-rose-400">
                        Hapus
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </section>
        </div>
      )}

      {/* TAB 3: MODE REVIEW KESALAHAN */}
      {tab === "review" && (
        <div className="space-y-3">
          {reviewQuestions.length > 0 && (
            <button
              onClick={() => setActiveFeedQuestions(reviewQuestions.map((x) => x.q))}
              className="w-full py-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs inline-flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Mulai Mode Review ({reviewQuestions.length} Soal)
            </button>
          )}
          {reviewQuestions.length === 0 ? (
            <div className="p-8 rounded-3xl bg-[var(--bg-card)] border border-[var(--border)] text-center space-y-2">
              <RotateCcw className="w-8 h-8 mx-auto text-[var(--text-muted)] opacity-40" />
              <p className="text-xs text-[var(--text-muted)]">
                Belum ada soal yang perlu di-review. Soal TWK/TIU yang salah atau TKP di bawah poin 4 otomatis masuk ke sini.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {reviewQuestions.map(({ rec, q }) => (
                <div
                  key={q.id}
                  className="p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] space-y-1"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className={`font-bold ${SUBTES_STYLE[q.subtes].text}`}>
                      {q.subtes} • {topicLabel(q.topik)}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-400 font-bold">
                      {rec.wrongCount}× keliru
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text)] line-clamp-2">{q.pertanyaan}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
