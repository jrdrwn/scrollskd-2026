"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { Flame, ArrowRight } from "lucide-react";
import { STATIC_QUESTIONS } from "@/data/soal";
import { computeCurrentStreak, useAppStore } from "@/store/useAppStore";
import { getTodayKey, SUBTES_STYLE } from "@/lib/utils";

/**
 * Halaman preview aset Widget Home Screen untuk versi TWA/Native (Fitur 6):
 * - Widget "Soal Hari Ini" (berganti tiap hari)
 * - Widget Mini Streak (jumlah hari aktif berurutan, tanpa target harian)
 */
export default function WidgetPreviewPage() {
  const { dailyActivity } = useAppStore();
  const streak = useMemo(() => computeCurrentStreak(dailyActivity), [dailyActivity]);

  const soalHariIni = useMemo(() => {
    const key = getTodayKey();
    let hash = 0;
    for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
    return STATIC_QUESTIONS[hash % STATIC_QUESTIONS.length]!;
  }, []);

  return (
    <div className="p-4 space-y-5">
      <header className="space-y-1">
        <h1 className="text-xl font-black">Pratinjau Widget TWA</h1>
        <p className="text-xs text-[var(--text-muted)]">
          Siap dipakai saat ScrollSKD dibungkus ke Android TWA/native. Di versi PWA, gunakan App Shortcuts (tekan tahan ikon aplikasi di layar utama).
        </p>
      </header>

      {/* Widget Mini Streak */}
      <div className="p-4 rounded-3xl bg-[var(--bg-card)] border border-amber-500/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-400 flex items-center justify-center">
            <Flame className="w-6 h-6 fill-amber-400" />
          </div>
          <div>
            <div className="text-xs text-[var(--text-muted)]">Streak Hari Aktif</div>
            <div className="text-2xl font-black text-amber-400">{streak} Hari</div>
          </div>
        </div>
        <Link href="/" className="px-3 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-fg)] font-bold text-xs">
          Scroll Sekarang
        </Link>
      </div>

      {/* Widget Soal Hari Ini */}
      <div className="p-4 rounded-3xl bg-[var(--bg-card)] border border-[var(--border)] space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-[var(--accent)]">Soal Hari Ini ({getTodayKey()})</span>
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${SUBTES_STYLE[soalHariIni.subtes].badge}`}>
            {soalHariIni.subtes}
          </span>
        </div>
        <p className="text-sm font-medium leading-relaxed line-clamp-4">{soalHariIni.pertanyaan}</p>
        <Link
          href={`/?soal=${soalHariIni.id}`}
          className="w-full py-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-fg)] font-bold text-xs inline-flex items-center justify-center gap-1.5"
        >
          Jawab di Feed <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
