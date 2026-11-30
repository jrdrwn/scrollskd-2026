"use client";

import { topicLabel } from "@/types/syllabus";
import React, { useState } from "react";
import {
  AlertTriangle,
  BookmarkPlus,
  Check,
  Pencil,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Star,
  Trash2,
  X,
} from "lucide-react";
import {
  useAppStore,
  type StatusFilter,
  type TopicMode,
} from "@/store/useAppStore";
import {
  ALL_TOPIK_2026,
  TOPIK_TKP_2026,
  TOPIK_TIU_2026,
  TOPIK_TWK_2026,
  type Subtes,
  type TopikResmi2026,
} from "@/types/syllabus";
import type { TingkatKesulitan, TipeInteraksi } from "@/types/question";
import { getTopicAccuracyMap } from "@/lib/feed-algorithm";

const BUILTIN_PRESETS = [
  { id: "campuran-ujian", nama: "Campuran Ujian", desc: "Proporsional 27/32/41, semua topik" },
  { id: "kejar-passing-grade", nama: "Kejar Passing Grade", desc: "Fokus topik di bawah PG 65/80/166" },
  { id: "fokus-terlemah", nama: "Fokus Terlemah", desc: "Hanya 3 topik akurasi terendah" },
  { id: "sprint-kilat", nama: "Sprint Kilat", desc: "Benar-salah cepat & isian ketik" },
  { id: "tantangan-hots", nama: "Tantangan HOTS", desc: "Khusus soal sulit & HOTS" },
  { id: "review-kesalahan", nama: "Review Kesalahan", desc: "Hanya soal salah / TKP < 4" },
];

const TYPE_LABELS: Record<TipeInteraksi, string> = {
  "pilihan-ganda": "Pilihan Ganda A–E",
  "drag-urutkan": "Drag Urutkan",
  "drag-pasangkan": "Drag Pasangkan",
  "drag-susun": "Drag Susun (Matriks/Kalimat)",
  "isian-ketik": "Isian Ketik",
  "benar-salah-cepat": "Benar-Salah Cepat (15 dtk)",
};

const DIFF_LABELS: Record<TingkatKesulitan, string> = {
  mudah: "Mudah",
  sedang: "Sedang",
  sulit: "Sulit",
  HOTS: "HOTS",
};

interface ContentControlPanelProps {
  isPoolLow?: boolean;
  onClose?: () => void;
  embedded?: boolean;
}

export function ContentControlPanel({
  isPoolLow = false,
  onClose,
  embedded = false,
}: ContentControlPanelProps) {
  const {
    contentConfig,
    customPresets,
    answersById,
    updateContentConfig,
    applyPreset,
    saveCustomPreset,
    renameCustomPreset,
    deleteCustomPreset,
    unmuteTopic,
    resetAlgorithm,
  } = useAppStore();

  const [presetName, setPresetName] = useState("");
  const [editingPresetId, setEditingPresetId] = useState<string | null>(null);
  const [editingPresetName, setEditingPresetName] = useState("");
  const [subtesWarning, setSubtesWarning] = useState<string | null>(null);
  const accMap = getTopicAccuracyMap(answersById);

  const toggleSubtes = (s: Subtes) => {
    const next = { ...contentConfig.enabledSubtes, [s]: !contentConfig.enabledSubtes[s] };
    if (!next.TWK && !next.TIU && !next.TKP) {
      setSubtesWarning("Minimal satu subtes harus menyala agar feed tetap bisa menampilkan soal.");
      return;
    }
    setSubtesWarning(null);
    updateContentConfig({ enabledSubtes: next });
  };

  const cycleTopicMode = (topik: TopikResmi2026) => {
    const current = contentConfig.topicModes[topik] ?? "on";
    const nextMode: TopicMode = current === "on" ? "focus" : current === "focus" ? "off" : "on";
    updateContentConfig({
      topicModes: { ...contentConfig.topicModes, [topik]: nextMode },
    });
  };

  const setAllTopicsOn = () => {
    const next = Object.fromEntries(ALL_TOPIK_2026.map((t) => [t, "on" as TopicMode])) as Record<
      TopikResmi2026,
      TopicMode
    >;
    updateContentConfig({ topicModes: next, mutedTopicsUntil: {} });
  };

  const setOnlyWeakTopics = () => {
    const next = { ...contentConfig.topicModes };
    let weakCount = 0;
    for (const t of ALL_TOPIK_2026) {
      const st = accMap.get(t);
      if (st && st.attempts > 0 && st.accuracy < 60) {
        next[t] = "focus";
        weakCount++;
      } else {
        next[t] = "off";
      }
    }
    if (weakCount === 0) {
      // Fallback: keep all on if user hasn't answered enough yet
      setAllTopicsOn();
      return;
    }
    updateContentConfig({ topicModes: next });
  };

  const handleMixChange = (subtes: Subtes, newVal: number) => {
    const clamped = Math.max(0, Math.min(100, newVal));
    const others = (["TWK", "TIU", "TKP"] as Subtes[]).filter((x) => x !== subtes);
    const remaining = 100 - clamped;
    const o1 = contentConfig.subtesMix[others[0]!];
    const o2 = contentConfig.subtesMix[others[1]!];
    const sumOthers = o1 + o2;
    let next1 = Math.round(remaining / 2);
    let next2 = remaining - next1;
    if (sumOthers > 0) {
      next1 = Math.round((o1 / sumOthers) * remaining);
      next2 = remaining - next1;
    }
    updateContentConfig({
      subtesMix: {
        ...contentConfig.subtesMix,
        [subtes]: clamped,
        [others[0]!]: next1,
        [others[1]!]: next2,
      },
    });
  };

  const isFarFromOfficialMix =
    Math.abs(contentConfig.subtesMix.TWK - 27) > 12 ||
    Math.abs(contentConfig.subtesMix.TIU - 32) > 12 ||
    Math.abs(contentConfig.subtesMix.TKP - 41) > 12;

  const handleLoosen = () => {
    setAllTopicsOn();
    updateContentConfig({
      enabledDifficulties: { mudah: true, sedang: true, sulit: true, HOTS: true },
      statusFilter: "semua",
    });
  };

  const now = Date.now();
  const mutedList = Object.entries(contentConfig.mutedTopicsUntil).filter(([, ts]) => ts > now);

  const renderTopicGroup = (title: string, topics: readonly TopikResmi2026[]) => (
    <div className="space-y-1.5">
      <h4 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">{title}</h4>
      <div className="flex flex-wrap gap-1.5">
        {topics.map((t) => {
          const mode = contentConfig.topicModes[t] ?? "on";
          const isMuted = (contentConfig.mutedTopicsUntil[t] ?? 0) > now;
          return (
            <button
              key={t}
              onClick={() => (isMuted ? unmuteTopic(t) : cycleTopicMode(t))}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-medium border transition-colors flex items-center gap-1 ${
                isMuted
                  ? "bg-rose-500/10 border-rose-500/30 text-rose-400 line-through"
                  : mode === "focus"
                    ? "bg-amber-500/20 border-amber-500/50 text-amber-300"
                    : mode === "on"
                      ? "bg-[var(--bg-subtle)] border-[var(--border)] text-[var(--text)]"
                      : "bg-transparent border-[var(--border)]/50 text-[var(--text-muted)] opacity-50"
              }`}
            >
              {mode === "focus" && !isMuted && <Star className="w-3 h-3 fill-amber-400 text-amber-400" />}
              <span>{topicLabel(t)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className={embedded ? "space-y-6" : "space-y-5 pb-6"}>
      {!embedded && (
        <div className="flex items-center justify-between sticky top-0 bg-[var(--bg-card)] pt-1 pb-3 border-b border-[var(--border)] z-10">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[var(--accent)]" />
            <h2 className="text-base font-bold">Atur Konten & Algoritma</h2>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-[var(--bg-subtle)] text-[var(--text-muted)]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      <p className="text-xs text-[var(--text-muted)] leading-relaxed">
        Pengaturan ini berlaku untuk <strong>Feed & Latihan</strong> saja. Mode <strong>Tryout CAT</strong> tetap mengikuti komposisi resmi 110 soal (30 TWK, 35 TIU, 45 TKP).
      </p>

      {isPoolLow && (
        <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start justify-between gap-3">
          <div className="flex items-start gap-2 text-xs text-amber-200">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>Pilihanmu menyisakan sedikit soal unik, feed akan lebih sering mengulang dan membuat varian.</span>
          </div>
          <button
            onClick={handleLoosen}
            className="shrink-0 px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-semibold text-xs"
          >
            Longgarkan
          </button>
        </div>
      )}

      {/* PRESET SIAP PAKAI */}
      <section className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Preset Siap Pakai</h3>
        <div className="grid grid-cols-2 gap-2">
          {BUILTIN_PRESETS.map((p) => {
            const active = contentConfig.activePresetId === p.id;
            return (
              <button
                key={p.id}
                onClick={() => applyPreset(p.id)}
                className={`p-2.5 rounded-xl border text-left transition-colors ${
                  active
                    ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--text)]"
                    : "bg-[var(--bg-subtle)] border-[var(--border)] text-[var(--text)]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold">{p.nama}</span>
                  {active && <Check className="w-3.5 h-3.5 text-[var(--accent)]" />}
                </div>
                <p className="text-[11px] text-[var(--text-muted)] mt-0.5">{p.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Custom presets */}
        {customPresets.length > 0 && (
          <div className="space-y-1.5 pt-1">
            <span className="text-[11px] text-[var(--text-muted)] font-medium">Preset Buatanmu:</span>
            <div className="flex flex-wrap gap-1.5">
              {customPresets.map((cp) => (
                <div
                  key={cp.id}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-xs ${
                    contentConfig.activePresetId === cp.id
                      ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                      : "bg-[var(--bg-subtle)] border-[var(--border)]"
                  }`}
                >
                  {editingPresetId === cp.id ? (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (editingPresetName.trim()) {
                          renameCustomPreset(cp.id, editingPresetName);
                        }
                        setEditingPresetId(null);
                      }}
                      className="inline-flex items-center gap-1"
                    >
                      <input
                        type="text"
                        value={editingPresetName}
                        onChange={(e) => setEditingPresetName(e.target.value)}
                        autoFocus
                        className="w-28 px-1.5 py-0.5 rounded bg-[var(--bg)] border border-[var(--border-strong)] text-xs text-[var(--text)]"
                      />
                      <button type="submit" aria-label="Simpan nama" className="text-emerald-400">
                        <Check className="w-3.5 h-3.5" />
                      </button>
                    </form>
                  ) : (
                    <>
                      <button onClick={() => applyPreset(cp.id)} className="font-medium">
                        {cp.nama}
                      </button>
                      <button
                        onClick={() => {
                          setEditingPresetId(cp.id);
                          setEditingPresetName(cp.nama);
                        }}
                        aria-label={`Ganti nama preset ${cp.nama}`}
                        className="text-[var(--text-muted)] hover:text-[var(--accent)]"
                      >
                        <Pencil className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => deleteCustomPreset(cp.id)}
                        aria-label={`Hapus preset ${cp.nama}`}
                        className="text-[var(--text-muted)] hover:text-rose-400"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-2 pt-1">
          <input
            type="text"
            value={presetName}
            onChange={(e) => setPresetName(e.target.value)}
            placeholder="Simpan pengaturan jadi preset..."
            className="flex-1 px-3 py-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] text-sm"
          />
          <button
            onClick={() => {
              if (!presetName.trim()) return;
              saveCustomPreset(presetName);
              setPresetName("");
            }}
            className="px-3 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-fg)] font-semibold text-xs inline-flex items-center gap-1"
          >
            <BookmarkPlus className="w-4 h-4" />
            Simpan
          </button>
        </div>
      </section>

      {/* SUBTES */}
      <section className="space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Subtes Aktif</h3>
        <div className="grid grid-cols-3 gap-2">
          {(["TWK", "TIU", "TKP"] as Subtes[]).map((s) => (
            <button
              key={s}
              onClick={() => toggleSubtes(s)}
              className={`py-2.5 rounded-xl font-bold text-sm border transition-colors ${
                contentConfig.enabledSubtes[s]
                  ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                  : "bg-[var(--bg-subtle)] border-[var(--border)] text-[var(--text-muted)] opacity-50"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        {subtesWarning && <p className="text-xs text-rose-400">{subtesWarning}</p>}
      </section>

      {/* CAMPURAN SUBTES */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Campuran Subtes (Total 100%)
          </h3>
          <span className="text-[11px] text-[var(--text-muted)]">Bawaan: 27 / 32 / 41</span>
        </div>
        {(["TWK", "TIU", "TKP"] as Subtes[]).map((s) => (
          <div key={s} className="flex items-center gap-3">
            <span className="w-10 text-xs font-bold">{s}</span>
            <input
              type="range"
              min={0}
              max={100}
              value={contentConfig.subtesMix[s]}
              onChange={(e) => handleMixChange(s, Number(e.target.value))}
              className="flex-1 accent-[var(--accent)]"
            />
            <span className="w-10 text-right text-xs font-mono">{contentConfig.subtesMix[s]}%</span>
          </div>
        ))}
        {isFarFromOfficialMix && (
          <p className="text-[11px] text-amber-400/90">
            Catatan: campuran ini untuk latihan fokus, bukan proporsi simulasi ujian asli (27/32/41).
          </p>
        )}
      </section>

      {/* TOPIK RESMI 2026 */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Topik Kisi-Kisi 2026 (Ketuk: Aktif → Fokus ★ → Mati)
          </h3>
        </div>
        <div className="flex gap-2">
          <button
            onClick={setAllTopicsOn}
            className="px-2.5 py-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border)] text-xs font-medium"
          >
            Semua topik
          </button>
          <button
            onClick={setOnlyWeakTopics}
            className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-medium"
          >
            Hanya yang lemah (&lt;60%)
          </button>
        </div>
        {mutedList.length > 0 && (
          <p className="text-[11px] text-rose-400">
            {mutedList.length} topik sedang disembunyikan 7 hari (ketuk topik dicoret untuk menyalakan lagi).
          </p>
        )}
        {renderTopicGroup("TWK (5 Materi)", TOPIK_TWK_2026)}
        {renderTopicGroup("TIU (10 Sub-kemampuan)", TOPIK_TIU_2026)}
        {renderTopicGroup("TKP (6 Materi)", TOPIK_TKP_2026)}
      </section>

      {/* TIPE INTERAKSI */}
      <section className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Tipe Interaksi</h3>
        <div className="grid grid-cols-2 gap-1.5">
          {(Object.keys(TYPE_LABELS) as TipeInteraksi[]).map((t) => {
            const on = contentConfig.enabledTypes[t];
            return (
              <button
                key={t}
                onClick={() => {
                  const next = { ...contentConfig.enabledTypes, [t]: !on };
                  if (!Object.values(next).some(Boolean)) return;
                  updateContentConfig({ enabledTypes: next });
                }}
                className={`px-2.5 py-2 rounded-xl text-xs font-medium border text-left ${
                  on
                    ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--text)]"
                    : "bg-[var(--bg-subtle)] border-[var(--border)] text-[var(--text-muted)] opacity-50"
                }`}
              >
                {TYPE_LABELS[t]}
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-3 pt-1">
          <span className="text-xs text-[var(--text-muted)]">Porsi non-PG</span>
          <input
            type="range"
            min={0}
            max={100}
            value={contentConfig.nonPgFrequency}
            onChange={(e) => updateContentConfig({ nonPgFrequency: Number(e.target.value) })}
            className="flex-1 accent-[var(--accent)]"
          />
          <span className="w-10 text-right text-xs font-mono">{contentConfig.nonPgFrequency}%</span>
        </div>
      </section>

      {/* TINGKAT KESULITAN & STATUS */}
      <section className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Tingkat Kesulitan</h3>
        <div className="grid grid-cols-4 gap-1.5">
          {(Object.keys(DIFF_LABELS) as TingkatKesulitan[]).map((d) => {
            const on = contentConfig.enabledDifficulties[d];
            return (
              <button
                key={d}
                onClick={() => {
                  const next = { ...contentConfig.enabledDifficulties, [d]: !on };
                  if (!Object.values(next).some(Boolean)) return;
                  updateContentConfig({ enabledDifficulties: next });
                }}
                className={`py-2 rounded-xl text-xs font-semibold border ${
                  on
                    ? "bg-purple-500/15 border-purple-500/50 text-purple-300"
                    : "bg-[var(--bg-subtle)] border-[var(--border)] text-[var(--text-muted)] opacity-50"
                }`}
              >
                {DIFF_LABELS[d]}
              </button>
            );
          })}
        </div>
        <label className="flex items-center justify-between p-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] cursor-pointer">
          <div className="flex items-center gap-2 text-xs">
            <Sparkles className="w-4 h-4 text-[var(--accent)]" />
            <span>Mode naik bertahap (mulai mudah, naik ikut akurasi)</span>
          </div>
          <input
            type="checkbox"
            checked={contentConfig.gradualDifficulty}
            onChange={(e) => updateContentConfig({ gradualDifficulty: e.target.checked })}
            className="w-4 h-4 accent-[var(--accent)]"
          />
        </label>
      </section>

      <section className="space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Status Soal</h3>
        <div className="grid grid-cols-2 gap-1.5">
          {(
            [
              ["semua", "Semua soal"],
              ["belum-dikerjakan", "Belum dikerjakan"],
              ["pernah-salah", "Pernah salah saja"],
              ["campuran", "Campur pengulangan"],
            ] as [StatusFilter, string][]
          ).map(([val, label]) => (
            <button
              key={val}
              onClick={() => updateContentConfig({ statusFilter: val })}
              className={`py-2 px-2.5 rounded-xl text-xs font-medium border ${
                contentConfig.statusFilter === val
                  ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                  : "bg-[var(--bg-subtle)] border-[var(--border)] text-[var(--text-muted)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* RESET ALGORITMA */}
      <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between gap-2">
        <button
          onClick={resetAlgorithm}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)]"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset algoritma (riwayat aman)
        </button>
        {onClose && (
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-fg)] font-semibold text-xs"
          >
            Terapkan
          </button>
        )}
      </div>
    </div>
  );
}
