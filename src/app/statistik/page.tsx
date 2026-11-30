"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  Info,
  Play,
  TrendingUp,
} from "lucide-react";
import {
  ATURAN_SKD_2026,
  getLevelFromXp,
  TOPIK_META_LIST,
  type Subtes,
} from "@/types/syllabus";
import { computeCurrentStreak, useAppStore } from "@/store/useAppStore";
import { SUBTES_STYLE } from "@/lib/utils";
import { computeProgressSummary, computeScoreEstimate } from "@/lib/estimate";

export default function StatistikPage() {
  const {
    xp,
    totalAnswered,
    answersById,
    dailyActivity,
    longestStreak,
    completedMaterialIds,
    tryoutHistory,
    weeklyTopicShown,
  } = useAppStore();

  const { current: levelNow, next: nextLevel } = getLevelFromXp(xp);
  const currentStreak = useMemo(() => computeCurrentStreak(dailyActivity), [dailyActivity]);
  const completedSet = useMemo(() => new Set(completedMaterialIds), [completedMaterialIds]);

  // Estimasi skor: hanya tampil bila datanya cukup (lihat src/lib/estimate.ts)
  const estimate = useMemo(() => computeScoreEstimate(answersById), [answersById]);
  const summary = useMemo(
    () => computeProgressSummary({ totalAnswered, xp, answersById }),
    [totalAnswered, xp, answersById]
  );
  const avgSecBySubtes = useMemo(() => {
    const acc: Record<Subtes, { secs: number; count: number }> = {
      TWK: { secs: 0, count: 0 },
      TIU: { secs: 0, count: 0 },
      TKP: { secs: 0, count: 0 },
    };
    for (const r of Object.values(answersById)) {
      acc[r.subtes].secs += r.totalSeconds;
      acc[r.subtes].count += r.attempts;
    }
    return {
      TWK: acc.TWK.count > 0 ? Math.round(acc.TWK.secs / acc.TWK.count) : 0,
      TIU: acc.TIU.count > 0 ? Math.round(acc.TIU.secs / acc.TIU.count) : 0,
      TKP: acc.TKP.count > 0 ? Math.round(acc.TKP.secs / acc.TKP.count) : 0,
    } as Record<Subtes, number>;
  }, [answersById]);

  // Topic stats across all 21 official 2026 topics
  const topicRows = useMemo(() => {
    return TOPIK_META_LIST.map((meta) => {
      let attempts = 0;
      let correct = 0;
      let secs = 0;
      for (const r of Object.values(answersById)) {
        if (r.topik === meta.topik) {
          attempts += r.attempts;
          correct += r.correctCount;
          secs += r.totalSeconds;
        }
      }
      const accuracy = attempts > 0 ? Math.round((correct / attempts) * 100) : null;
      const avgSec = attempts > 0 ? Math.round(secs / attempts) : 0;
      return {
        ...meta,
        attempts,
        accuracy,
        avgSec,
        hasRead: completedSet.has(meta.slug),
      };
    });
  }, [answersById, completedSet]);

  const weakest3 = useMemo(() => {
    const attempted = topicRows.filter((r) => r.accuracy !== null);
    if (attempted.length === 0) return topicRows.slice(0, 3);
    return [...attempted].sort((a, b) => (a.accuracy ?? 100) - (b.accuracy ?? 100)).slice(0, 3);
  }, [topicRows]);

  // Last 28 days activity heatmap
  const heatmapDays = useMemo(() => {
    const days: { key: string; total: number }[] = [];
    const now = new Date();
    for (let i = 27; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
        d.getDate()
      ).padStart(2, "0")}`;
      const act = dailyActivity[key];
      days.push({ key, total: (act?.soal ?? 0) + (act?.materi ?? 0) * 5 });
    }
    return days;
  }, [dailyActivity]);

  // Top 5 feed reasons this week ("Kenapa feed-ku seperti ini")
  const topWeeklyReasons = useMemo(() => {
    return Object.entries(weeklyTopicShown)
      .sort((a, b) => b[1].count - a[1].count)
      .slice(0, 5);
  }, [weeklyTopicShown]);

  const bestTryout = useMemo(
    () => tryoutHistory.reduce((best, item) => Math.max(best, item.scores.total), 0),
    [tryoutHistory]
  );

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto space-y-6">
      <header className="space-y-1">
        <h1 className="text-xl font-black">Statistik &amp; Passing Grade</h1>
        <p className="text-xs text-[var(--text-muted)]">
          Acuan resmi {ATURAN_SKD_2026.dasarHukum} (TWK 65 • TIU 80 • TKP 166).
        </p>
      </header>

      {/* Level & Personal Records (NO daily target!) */}
      <section className="p-4 rounded-3xl bg-[var(--bg-card)] border border-[var(--border)] space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-[var(--text-muted)]">Level {levelNow.level}</div>
              <div className="text-sm font-black">{levelNow.nama}</div>
            </div>
          </div>
          <span className="text-sm font-mono font-bold text-[var(--accent)]">{xp} XP</span>
        </div>
        {nextLevel && (
          <div className="space-y-1">
            <div className="h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
              <div
                className="h-full bg-[var(--accent)]"
                style={{
                  width: `${Math.min(
                    100,
                    ((xp - levelNow.minXp) / (nextLevel.minXp - levelNow.minXp)) * 100
                  )}%`,
                }}
              />
            </div>
            <p className="text-[11px] text-[var(--text-muted)]">
              {nextLevel.minXp - xp} XP lagi menuju {nextLevel.nama}
            </p>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
          <div className="p-2.5 rounded-2xl bg-[var(--bg-subtle)] text-center">
            <div className="text-[10px] text-[var(--text-muted)]">Rekor Tryout</div>
            <div className="text-base font-black text-emerald-400">{bestTryout || "—"}</div>
          </div>
          <div className="p-2.5 rounded-2xl bg-[var(--bg-subtle)] text-center">
            <div className="text-[10px] text-[var(--text-muted)]">Streak Terpanjang</div>
            <div className="text-base font-black text-amber-400 inline-flex items-center gap-1">
              <Flame className="w-3.5 h-3.5" /> {Math.max(longestStreak, currentStreak)} hr
            </div>
          </div>
          <div className="p-2.5 rounded-2xl bg-[var(--bg-subtle)] text-center">
            <div className="text-[10px] text-[var(--text-muted)]">Total Soal</div>
            <div className="text-base font-black">{totalAnswered}</div>
          </div>
          <div className="p-2.5 rounded-2xl bg-[var(--bg-subtle)] text-center">
            <div className="text-[10px] text-[var(--text-muted)]">Jawaban Tepat</div>
            <div className="text-base font-black text-emerald-400">{summary.correct}</div>
          </div>
        </div>
      </section>

      {/* Estimasi Menuju Passing Grade (hanya tampil bila data cukup) */}
      <section className="p-4 rounded-3xl bg-[var(--bg-card)] border border-[var(--border)] space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold">Estimasi Menuju Passing Grade</h2>
          <span className="px-2 py-0.5 rounded-full bg-[var(--bg-subtle)] text-[10px] text-[var(--text-muted)]">
            estimasi dari latihan
          </span>
        </div>

        {estimate.totalReady && estimate.totalEstimated !== null ? (
          <div className="p-3 rounded-2xl bg-[var(--bg-subtle)]">
            <div className="text-lg font-black text-[var(--accent)]">
              ~{estimate.totalEstimated}/{ATURAN_SKD_2026.skorMaksimalTotal}
              <span className="ml-1.5 text-xs font-medium text-[var(--text-muted)]">
                · dari {estimate.totalAnswered} soal terjawab
              </span>
            </div>
            <p className="text-[11px] text-[var(--text-muted)] mt-1">
              Perkiraan dari latihanmu, bukan jaminan skor ujian.
            </p>
          </div>
        ) : (
          <p className="p-3 rounded-2xl bg-[var(--bg-subtle)] text-xs text-[var(--text-muted)] leading-relaxed">
            {estimate.totalMessage}
          </p>
        )}

        <div className="space-y-3">
          {(["TWK", "TIU", "TKP"] as Subtes[]).map((s) => {
            const item = estimate.perSubtes[s];
            if (!item.ready || item.estimated === null) {
              return (
                <div key={s} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className={`font-bold ${SUBTES_STYLE[s].text}`}>{s}</span>
                    <span className="font-mono text-[var(--text-muted)]">
                      {item.answered}/10 soal
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)]">{item.message}</p>
                </div>
              );
            }
            const pct = Math.min(100, Math.round((item.estimated / item.max) * 100));
            const pgPct = Math.round((item.passingGrade / item.max) * 100);
            const abovePg = item.estimated >= item.passingGrade;
            return (
              <div key={s} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className={`font-bold ${SUBTES_STYLE[s].text}`}>
                    {s}{" "}
                    <span className="text-[var(--text-muted)] font-normal">
                      ({avgSecBySubtes[s]} dtk/soal • {item.answered} soal)
                    </span>
                  </span>
                  <span className="font-mono font-bold">
                    ~{item.estimated} / PG {item.passingGrade}{" "}
                    <span className={abovePg ? "text-emerald-400" : "text-amber-400"}>
                      (maks {item.max})
                    </span>
                  </span>
                </div>
                <div className="relative h-2.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                  <div
                    className={`h-full ${SUBTES_STYLE[s].bar} transition-all`}
                    style={{ width: `${pct}%` }}
                  />
                  <div
                    title={`Passing Grade ${item.passingGrade}`}
                    className="absolute top-0 bottom-0 w-0.5 bg-white/90"
                    style={{ left: `${pgPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tryout Trend Chart */}
      {tryoutHistory.length > 0 && (
        <section className="p-4 rounded-3xl bg-[var(--bg-card)] border border-[var(--border)] space-y-3">
          <h2 className="text-sm font-bold flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-[var(--accent)]" />
            Tren Skor Tryout
          </h2>
          <div className="flex items-end gap-2 h-28 pt-2">
            {[...tryoutHistory].reverse().slice(-8).map((h, i) => {
              const heightPct = Math.max(12, Math.round((h.scores.total / 550) * 100));
              return (
                <div key={h.id} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                  <span className="text-[10px] font-mono font-bold">{h.scores.total}</span>
                  <div
                    className={`w-full rounded-t-lg ${
                      h.lulusUmum ? "bg-emerald-500" : "bg-[var(--accent)]"
                    }`}
                    style={{ height: `${heightPct}%` }}
                  />
                  <span className="text-[10px] text-[var(--text-muted)]">TO{i + 1}</span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 3 Weakest Topics */}
      <section className="space-y-2.5">
        <h2 className="text-sm font-bold">3 Topik Prioritas Latihan</h2>
        <div className="space-y-2">
          {weakest3.map((t) => (
            <div
              key={t.slug}
              className="p-3.5 rounded-2xl bg-[var(--bg-card)] border border-amber-500/30 flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs">
                  <span className={`font-bold ${SUBTES_STYLE[t.subtes].text}`}>{t.subtes}</span>
                  <span className="font-bold truncate">{t.label}</span>
                </div>
                <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                  {t.accuracy !== null ? `Akurasi ${t.accuracy}% (${t.attempts} soal)` : "Belum dikerjakan"} •{" "}
                  {t.hasRead ? "Materi sudah dibaca" : "Materi belum dibaca"}
                </p>
              </div>
              <div className="flex gap-1.5 shrink-0">
                <Link
                  href={`/belajar/${t.slug}`}
                  className="p-2 rounded-xl bg-[var(--bg-subtle)] text-[var(--accent)]"
                  title="Baca materi"
                >
                  <BookOpen className="w-4 h-4" />
                </Link>
                <Link
                  href={`/?topik=${t.slug}`}
                  className="px-3 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-fg)] font-bold text-xs inline-flex items-center gap-1"
                >
                  <Play className="w-3 h-3 fill-current" />
                  Latih
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 28-Day Consistency Heatmap */}
      <section className="p-4 rounded-3xl bg-[var(--bg-card)] border border-[var(--border)] space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold">Kalender Aktivitas (28 Hari Terakhir)</h2>
          <span className="text-xs text-amber-400 font-bold">Streak: {currentStreak} hari</span>
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {heatmapDays.map((d) => {
            const level =
              d.total === 0
                ? "bg-[var(--bg-subtle)]"
                : d.total < 5
                  ? "bg-emerald-500/30"
                  : d.total < 15
                    ? "bg-emerald-500/60"
                    : "bg-emerald-400";
            return (
              <div
                key={d.key}
                title={`${d.key}: ${d.total} aktivitas`}
                className={`aspect-square rounded-md ${level}`}
              />
            );
          })}
        </div>
      </section>

      {/* Kenapa feed-ku seperti ini (Fitur 9) */}
      <section className="p-4 rounded-3xl bg-[var(--bg-card)] border border-[var(--border)] space-y-2.5">
        <h2 className="text-sm font-bold flex items-center gap-1.5">
          <Info className="w-4 h-4 text-[var(--accent)]" />
          Kenapa Feed-ku Seperti Ini? (Minggu Ini)
        </h2>
        {topWeeklyReasons.length === 0 ? (
          <p className="text-xs text-[var(--text-muted)]">
            Kerjakan beberapa soal di Beranda untuk melihat ringkasan topik yang paling sering disajikan algoritma minggu ini.
          </p>
        ) : (
          <div className="space-y-2">
            {topWeeklyReasons.map(([topik, info]) => (
              <div
                key={topik}
                className="p-2.5 rounded-xl bg-[var(--bg-subtle)] flex items-center justify-between gap-2 text-xs"
              >
                <div className="min-w-0">
                  <div className="font-bold truncate">{topik}</div>
                  <div className="text-[11px] text-[var(--text-muted)] truncate">{info.reason}</div>
                </div>
                <span className="font-mono font-bold text-[var(--accent)] shrink-0">{info.count}×</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* All 21 Official 2026 Topics Table + Mode Belajar Read Status */}
      <section className="space-y-2.5">
        <h2 className="text-sm font-bold">Akurasi &amp; Status Baca 21 Topik Resmi 2026</h2>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden">
          <table className="w-full text-xs text-left">
            <thead className="bg-[var(--bg-subtle)] text-[var(--text-muted)]">
              <tr>
                <th className="px-3 py-2">Topik</th>
                <th className="px-2 py-2 text-right">Akurasi</th>
                <th className="px-2 py-2 text-center">Materi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {topicRows.map((r) => (
                <tr key={r.slug}>
                  <td className="px-3 py-2">
                    <span className={`text-[10px] font-bold mr-1.5 ${SUBTES_STYLE[r.subtes].text}`}>
                      {r.subtes}
                    </span>
                    <span className="font-medium">{r.label}</span>
                    {r.attempts > 0 && (
                      <span className="block text-[10px] text-[var(--text-muted)]">
                        {r.attempts} soal • ~{r.avgSec} dtk
                      </span>
                    )}
                  </td>
                  <td className="px-2 py-2 text-right font-mono font-bold">
                    {r.accuracy !== null ? (
                      <span className={r.accuracy < 60 ? "text-rose-400" : "text-emerald-400"}>
                        {r.accuracy}%
                      </span>
                    ) : (
                      <span className="text-[var(--text-muted)]">—</span>
                    )}
                  </td>
                  <td className="px-2 py-2 text-center">
                    <Link
                      href={`/belajar/${r.slug}`}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        r.hasRead
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-[var(--bg-subtle)] text-[var(--text-muted)]"
                      }`}
                    >
                      {r.hasRead ? (
                        <>
                          <CheckCircle2 className="w-3 h-3" /> Sudah
                        </>
                      ) : (
                        "Belum"
                      )}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
