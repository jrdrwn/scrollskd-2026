"use client";

import { topicLabel } from "@/types/syllabus";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  Search,
  Sparkles,
} from "lucide-react";
import { MATERIAL_SUMMARIES } from "@/data/materi/summary";
import { TOPIK_BY_NAME, type Subtes } from "@/types/syllabus";
import { useAppStore } from "@/store/useAppStore";
import { getTopicAccuracyMap } from "@/lib/feed-algorithm";
import { SUBTES_STYLE } from "@/lib/utils";

export default function BelajarPage() {
  const { completedMaterialIds, bookmarkedMaterialIds, answersById } = useAppStore();
  const [query, setQuery] = useState("");
  const [subtesFilter, setSubtesFilter] = useState<Subtes | "SEMUA">("SEMUA");

  const completedSet = useMemo(() => new Set(completedMaterialIds), [completedMaterialIds]);
  const bookmarkedSet = useMemo(() => new Set(bookmarkedMaterialIds), [bookmarkedMaterialIds]);
  const accMap = useMemo(() => getTopicAccuracyMap(answersById), [answersById]);

  // Recommended order: weakest topics first (if attempted), then highest exam weight
  const recommended = useMemo(() => {
    return [...MATERIAL_SUMMARIES]
      .filter((m) => !completedSet.has(m.id))
      .sort((a, b) => {
        const statA = accMap.get(a.topik);
        const statB = accMap.get(b.topik);
        const weakA = statA && statA.attempts > 0 && statA.accuracy < 60 ? 0 : 1;
        const weakB = statB && statB.attempts > 0 && statB.accuracy < 60 ? 0 : 1;
        if (weakA !== weakB) return weakA - weakB;
        if (weakA === 0 && weakB === 0) return (statA?.accuracy ?? 100) - (statB?.accuracy ?? 100);
        const wA = TOPIK_BY_NAME[a.topik]?.bobotUjian ?? 0;
        const wB = TOPIK_BY_NAME[b.topik]?.bobotUjian ?? 0;
        return wB - wA;
      })
      .slice(0, 3);
  }, [accMap, completedSet]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MATERIAL_SUMMARIES.filter((m) => {
      if (subtesFilter !== "SEMUA" && m.subtes !== subtesFilter) return false;
      if (!q) return true;
      const inTitle =
        m.judul.toLowerCase().includes(q) ||
        m.topik.toLowerCase().includes(q) ||
        m.rangkumanSatuMenit.toLowerCase().includes(q);
      const inBab = m.babs.some((b) => b.subjudul.toLowerCase().includes(q));
      return inTitle || inBab;
    });
  }, [query, subtesFilter]);

  const progressBySubtes = (s: Subtes) => {
    const list = MATERIAL_SUMMARIES.filter((m) => m.subtes === s);
    const done = list.filter((m) => completedSet.has(m.id)).length;
    return { done, total: list.length };
  };

  // Saran materi bila pencarian kosong: topik yang paling sering dilatih, lalu bobot ujian tertinggi.
  const suggested = useMemo(() => {
    return [...MATERIAL_SUMMARIES]
      .sort((a, b) => {
        const attA = accMap.get(a.topik)?.attempts ?? 0;
        const attB = accMap.get(b.topik)?.attempts ?? 0;
        if (attA !== attB) return attB - attA;
        return (TOPIK_BY_NAME[b.topik]?.bobotUjian ?? 0) - (TOPIK_BY_NAME[a.topik]?.bobotUjian ?? 0);
      })
      .slice(0, 4);
  }, [accMap]);

  const trimmedQuery = query.trim();

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto space-y-6">
      <header className="space-y-1">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-black">Mode Belajar 2026</h1>
          <span className="px-2.5 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-bold">
            {completedMaterialIds.length}/{MATERIAL_SUMMARIES.length} Selesai
          </span>
        </div>
        <p className="text-xs text-[var(--text-muted)]">
          21 materi lengkap bersumber resmi (KepmenPANRB No. 674 Tahun 2026). Tersimpan penuh untuk dibaca offline.
        </p>
      </header>

      {/* Progress per subtes */}
      <div className="grid grid-cols-3 gap-2">
        {(["TWK", "TIU", "TKP"] as Subtes[]).map((s) => {
          const { done, total } = progressBySubtes(s);
          const pct = total > 0 ? Math.round((done / total) * 100) : 0;
          return (
            <button
              key={s}
              onClick={() => setSubtesFilter((cur) => (cur === s ? "SEMUA" : s))}
              className={`p-3 rounded-2xl border text-left transition-colors ${
                subtesFilter === s
                  ? "bg-[var(--accent-soft)] border-[var(--accent)]"
                  : "bg-[var(--bg-card)] border-[var(--border)]"
              }`}
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span className={SUBTES_STYLE[s].text}>{s}</span>
                <span>
                  {done}/{total}
                </span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                <div className={`h-full ${SUBTES_STYLE[s].bar}`} style={{ width: `${pct}%` }} />
              </div>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari topik, judul materi, atau subjudul bab..."
          className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] text-sm"
        />
      </div>

      {/* Recommended study order */}
      {!query && subtesFilter === "SEMUA" && recommended.length > 0 && (
        <section className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Urutan Belajar Disarankan</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {recommended.map((m) => {
              const st = accMap.get(m.topik);
              const isWeak = st && st.attempts > 0 && st.accuracy < 60;
              return (
                <Link
                  key={m.id}
                  href={`/belajar/${m.id}`}
                  className="block p-3.5 rounded-2xl bg-[var(--bg-card)] border border-amber-500/30 hover:border-amber-400 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${SUBTES_STYLE[m.subtes].badge}`}>
                      {m.subtes}
                    </span>
                    <span className="text-[11px] text-amber-400 font-medium">
                      {isWeak ? `Akurasi ${st.accuracy}% — prioritas` : "Bobot ujian tinggi"}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold mt-1.5">{topicLabel(m.topik)}</h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5 line-clamp-2">
                    {m.tujuanBelajar}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Full grouped list */}
      {(["TWK", "TIU", "TKP"] as Subtes[]).map((s) => {
        const items = filtered.filter((m) => m.subtes === s);
        if (items.length === 0) return null;
        return (
          <section key={s} className="space-y-2.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {s} — {SUBTES_STYLE[s].nama} ({items.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5">
              {items.map((m) => {
                const done = completedSet.has(m.id);
                const saved = bookmarkedSet.has(m.id);
                const st = accMap.get(m.topik);
                return (
                  <Link
                    key={m.id}
                    href={`/belajar/${m.id}`}
                    className="block p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--accent-border)] transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-sm font-bold">{topicLabel(m.topik)}</span>
                          {done && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                          {saved && <Bookmark className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />}
                        </div>
                        <p className="text-xs text-[var(--text-muted)] line-clamp-2">{m.judul}</p>
                        <div className="flex items-center gap-3 text-[11px] text-[var(--text-muted)] pt-1">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {m.estimasiMenitBaca} mnt baca
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <BookOpen className="w-3 h-3" /> {m.babCount} bab
                          </span>
                          {st && st.attempts > 0 && (
                            <span
                              className={
                                st.accuracy < 60 ? "text-rose-400 font-semibold" : "text-emerald-400"
                              }
                            >
                              Akurasi {st.accuracy}%
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}

      {/* Keadaan kosong: pencarian/filter tanpa hasil */}
      {filtered.length === 0 && (
        <section className="p-6 rounded-3xl bg-[var(--bg-card)] border border-[var(--border)] text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[var(--bg-subtle)] text-[var(--text-muted)] flex items-center justify-center mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-base font-bold">
              {trimmedQuery
                ? `Tidak ada materi untuk '${trimmedQuery}'`
                : "Tidak ada materi untuk filter ini"}
            </h2>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed max-w-sm mx-auto">
              Periksa ejaan atau coba kata yang lebih umum, misalnya nama topik seperti "silogisme" atau "pelayanan publik".
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSubtesFilter("SEMUA");
            }}
            className="px-5 py-2.5 rounded-2xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] font-bold text-xs"
          >
            Hapus pencarian
          </button>

          <div className="pt-3 border-t border-[var(--border)] text-left space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Materi yang disarankan
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {suggested.map((m) => (
                <Link
                  key={m.id}
                  href={`/belajar/${m.id}`}
                  className="block p-3 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] hover:border-[var(--accent-border)] transition-colors"
                >
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${SUBTES_STYLE[m.subtes].badge}`}
                  >
                    {m.subtes}
                  </span>
                  <div className="text-sm font-bold mt-1.5">{topicLabel(m.topik)}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
