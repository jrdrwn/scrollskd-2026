"use client";

import React, { useMemo } from "react";
import { Sparkles } from "lucide-react";
import { computeCurrentStreak, useAppStore } from "@/store/useAppStore";
import { computeProgressSummary, computeScoreEstimate } from "@/lib/estimate";
import { ATURAN_SKD_2026, type Subtes } from "@/types/syllabus";

/**
 * Rekap Mini. Membaca dari store progres persisten yang SAMA dengan halaman Statistik,
 * sehingga angkanya tidak pernah reset saat reload.
 */
export function RecapCard({ onContinue }: { onContinue: () => void }) {
  const { xp, totalAnswered, answersById, dailyActivity } = useAppStore();

  const summary = useMemo(
    () => computeProgressSummary({ totalAnswered, xp, answersById }),
    [totalAnswered, xp, answersById]
  );
  const streak = useMemo(() => computeCurrentStreak(dailyActivity), [dailyActivity]);
  const estimate = useMemo(() => computeScoreEstimate(answersById), [answersById]);

  return (
    <section className="feed-snap-item h-full flex flex-col justify-center items-center px-5 text-center">
      <div className="w-full max-w-md p-6 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-strong)] space-y-4 shadow-xl">
        <div className="w-12 h-12 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center mx-auto">
          <Sparkles className="w-6 h-6" />
        </div>
        <div>
          <span className="text-[11px] uppercase tracking-wider font-bold text-[var(--accent)]">
            Rekap Mini
          </span>
          <h2 className="text-xl font-black mt-1">{summary.answered} Soal Terjawab</h2>
        </div>

        <div className="grid grid-cols-2 gap-2.5 text-left">
          <div className="p-3 rounded-2xl bg-[var(--bg-subtle)]">
            <div className="text-[11px] text-[var(--text-muted)]">Jawaban tepat</div>
            <div className="text-lg font-black text-emerald-400">{summary.correct}</div>
          </div>
          <div className="p-3 rounded-2xl bg-[var(--bg-subtle)]">
            <div className="text-[11px] text-[var(--text-muted)]">XP</div>
            <div className="text-lg font-black text-[var(--accent)]">{summary.xp}</div>
          </div>
          <div className="p-3 rounded-2xl bg-[var(--bg-subtle)] col-span-2">
            <div className="text-[11px] text-[var(--text-muted)]">Streak hari aktif</div>
            <div className="text-lg font-black text-amber-400">{streak} hari</div>
          </div>
        </div>

        {/* Estimasi skor: hanya tampil bila datanya cukup */}
        <div className="p-3 rounded-2xl bg-[var(--bg-subtle)] text-left space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Estimasi skor
          </div>
          {estimate.totalReady && estimate.totalEstimated !== null ? (
            <div>
              <div className="text-lg font-black text-[var(--accent)]">
                ~{estimate.totalEstimated}/{ATURAN_SKD_2026.skorMaksimalTotal}
                <span className="ml-1.5 text-xs font-medium text-[var(--text-muted)]">
                  · dari {estimate.totalAnswered} soal terjawab
                </span>
              </div>
              <p className="text-[11px] text-[var(--text-muted)] mt-1">
                Perkiraan dari latihan, bukan jaminan skor ujian. Passing grade umum: TWK 65, TIU 80, TKP 166.
              </p>
            </div>
          ) : (
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">{estimate.totalMessage}</p>
          )}
          <div className="grid grid-cols-3 gap-1.5 pt-1">
            {(["TWK", "TIU", "TKP"] as Subtes[]).map((s) => {
              const e = estimate.perSubtes[s];
              return (
                <div key={s} className="p-2 rounded-xl bg-[var(--bg-card)] text-center">
                  <div className="text-[10px] font-bold">{s}</div>
                  <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                    {e.ready ? `~${e.estimated}/${e.max}` : `${e.answered}/10 soal`}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button
          onClick={onContinue}
          className="w-full py-3 rounded-2xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] font-bold text-sm"
        >
          Lanjut Scroll
        </button>
      </div>
    </section>
  );
}
