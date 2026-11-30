"use client";

import { topicLabel } from "@/types/syllabus";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  FileText,
  Highlighter,
  Lightbulb,
  Play,
  RotateCw,
  ShieldCheck,
  Type,
} from "lucide-react";
import { MATERIAL_BY_ID } from "@/data/materi";
import { QUESTION_BY_ID } from "@/data/soal";
import { useAppStore } from "@/store/useAppStore";
import { SUBTES_STYLE } from "@/lib/utils";
import { FiguralRenderer } from "@/components/figural/FiguralRenderer";
import { QuestionInteractions, type InteractionResult } from "@/components/feed/QuestionInteractions";
import { ExplanationSheet } from "@/components/feed/ExplanationSheet";
import { RichText } from "@/components/ui/RichText";
import type { Question } from "@/types/question";

export default function MaterialReaderPage() {
  const params = useParams();
  const slug = String(params.topik ?? "");
  const materi = MATERIAL_BY_ID[slug];

  const {
    completedMaterialIds,
    bookmarkedMaterialIds,
    highlights,
    settings,
    toggleMaterialCompleted,
    toggleMaterialBookmark,
    addHighlight,
    removeHighlight,
    updateSettings,
    recordAnswer,
  } = useAppStore();

  const [readPct, setReadPct] = useState(0);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [highlightedBab, setHighlightedBab] = useState<string | null>(null);
  const [flippedCard, setFlippedCard] = useState<Record<number, boolean>>({});
  const [miniResults, setMiniResults] = useState<Record<string, InteractionResult>>({});
  const [activeExpQuestion, setActiveExpQuestion] = useState<Question | null>(null);
  const [highlightDraftBab, setHighlightDraftBab] = useState<string | null>(null);
  const [highlightText, setHighlightText] = useState("");

  // Scroll progress bar + Focus reading auto-hide header on scroll down
  useEffect(() => {
    const mainEl = document.querySelector("main");
    let lastPos = 0;
    const onScroll = () => {
      let curPos = 0;
      if (mainEl && mainEl.scrollHeight > mainEl.clientHeight + 10) {
        curPos = mainEl.scrollTop;
        const h = mainEl.scrollHeight - mainEl.clientHeight;
        setReadPct(Math.min(100, Math.round((curPos / h) * 100)));
      } else {
        curPos = window.scrollY;
        const h = document.documentElement.scrollHeight - window.innerHeight;
        if (h > 0) setReadPct(Math.min(100, Math.round((curPos / h) * 100)));
      }
      if (curPos > 100 && curPos > lastPos + 8) {
        setHeaderHidden(true);
      } else if (curPos < lastPos - 8 || curPos <= 60) {
        setHeaderHidden(false);
      }
      lastPos = curPos;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    mainEl?.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      mainEl?.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Deep-link hash scroll & pulse highlight (#bab-<id>)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;
    const el = document.getElementById(hash);
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        setHighlightedBab(hash);
        setTimeout(() => setHighlightedBab(null), 2600);
      }, 150);
    }
  }, [slug]);

  const miniQuestions = useMemo(() => {
    if (!materi) return [];
    return materi.latihanMiniIds
      .map((id) => QUESTION_BY_ID[id])
      .filter((q): q is Question => Boolean(q));
  }, [materi]);

  if (!materi) {
    return (
      <div className="p-6 text-center space-y-3">
        <h1 className="text-lg font-bold">Materi tidak ditemukan</h1>
        <Link href="/belajar" className="text-sm text-[var(--accent)] underline">
          Kembali ke Daftar Materi
        </Link>
      </div>
    );
  }

  const isCompleted = completedMaterialIds.includes(materi.id);
  const isBookmarked = bookmarkedMaterialIds.includes(materi.id);
  const myHighlights = highlights.filter((h) => h.materiId === materi.id);
  const nextMateri = MATERIAL_BY_ID[materi.topikTerkaitBerikutnya];

  const proseSize =
    settings.fontSize === "sm"
      ? "text-sm leading-relaxed"
      : settings.fontSize === "lg"
        ? "text-[17px] leading-loose"
        : "text-[15px] leading-relaxed";

  return (
    <div className="pb-12">
      {/* Top sticky progress & actions (auto-hides on scroll down for focus reading) */}
      <div
        className={`sticky top-0 z-20 bg-[var(--bg)]/95 backdrop-blur-md border-b border-[var(--border)] transition-transform duration-200 ${
          headerHidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="h-1 bg-[var(--bg-subtle)]">
          <div className="h-full bg-[var(--accent)] transition-all" style={{ width: `${readPct}%` }} />
        </div>
        <div className="px-4 sm:px-6 max-w-3xl mx-auto py-2.5 flex items-center justify-between gap-2">
          <Link
            href="/belajar"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text)]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Materi</span>
          </Link>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => {
                const next =
                  settings.fontSize === "sm" ? "md" : settings.fontSize === "md" ? "lg" : "sm";
                updateSettings({ fontSize: next });
              }}
              aria-label="Ubah ukuran huruf"
              className="p-2 rounded-xl bg-[var(--bg-subtle)] text-[var(--text)]"
            >
              <Type className="w-4 h-4" />
            </button>
            <button
              onClick={() => toggleMaterialBookmark(materi.id)}
              aria-label="Simpan materi"
              className={`p-2 rounded-xl border ${
                isBookmarked
                  ? "bg-amber-500/15 border-amber-400 text-amber-400"
                  : "bg-[var(--bg-subtle)] border-transparent text-[var(--text)]"
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-amber-400" : ""}`} />
            </button>
            <button
              onClick={() => toggleMaterialCompleted(materi.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1 ${
                isCompleted
                  ? "bg-emerald-500 text-slate-950"
                  : "bg-[var(--bg-subtle)] text-[var(--text)] border border-[var(--border)]"
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isCompleted ? "Selesai" : "Tandai Selesai"}
            </button>
          </div>
        </div>
      </div>

      <article className="px-4 sm:px-6 pt-5 max-w-3xl mx-auto space-y-7">
        {/* Header */}
        <header className="space-y-2.5">
          <div className="flex items-center gap-2">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${SUBTES_STYLE[materi.subtes].badge}`}>
              {materi.subtes}
            </span>
            <span className="text-xs text-[var(--text-muted)]">
              {topicLabel(materi.topik)} • ~{materi.estimasiMenitBaca} menit baca
            </span>
          </div>
          <h1 className="text-2xl font-black leading-tight">{materi.judul}</h1>
          <div className="p-3.5 rounded-2xl bg-[var(--accent-soft)] border border-[var(--accent-border)]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent)] block mb-1">
              Tujuan Belajar
            </span>
            <p className="text-sm leading-relaxed text-[var(--text)]">{materi.tujuanBelajar}</p>
          </div>
        </header>

        {/* Jumpable Table of Contents */}
        <nav className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Daftar Isi Materi
          </span>
          <ol className="space-y-1.5 text-xs">
            {materi.isiBab.map((b, i) => (
              <li key={b.id}>
                <a href={`#bab-${b.id}`} className="text-[var(--accent)] hover:underline">
                  {i + 1}. {b.subjudul}
                </a>
              </li>
            ))}
            <li>
              <a href="#contoh-terpandu" className="text-[var(--accent)] hover:underline">
                {materi.isiBab.length + 1}. Contoh Soal Langkah demi Langkah ({materi.contohTerpandu.length})
              </a>
            </li>
            <li>
              <a href="#jebakan-umum" className="text-[var(--accent)] hover:underline">
                {materi.isiBab.length + 2}. Jebakan Umum &amp; Trik Cepat
              </a>
            </li>
            <li>
              <a href="#latihan-mini" className="text-[var(--accent)] hover:underline">
                {materi.isiBab.length + 3}. Latihan Mini ({miniQuestions.length} Soal)
              </a>
            </li>
            <li>
              <a href="#sumber-resmi" className="text-[var(--accent)] hover:underline">
                {materi.isiBab.length + 4}. Daftar Sumber Resmi ({materi.sumber.length})
              </a>
            </li>
          </ol>
        </nav>

        {/* CORE CHAPTERS (ISI BAB) */}
        <div className="space-y-8">
          {materi.isiBab.map((bab, idx) => {
            const anchorId = `bab-${bab.id}`;
            const isPulsing = highlightedBab === anchorId;
            return (
              <section
                key={bab.id}
                id={anchorId}
                className={`scroll-mt-20 space-y-3 p-1 transition-all ${
                  isPulsing ? "bab-target-highlight" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-lg font-bold leading-snug">
                    {idx + 1}. {bab.subjudul}
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      setHighlightDraftBab((cur) => (cur === bab.id ? null : bab.id))
                    }
                    title="Sorot/simpan kutipan penting dari bab ini"
                    className="p-1.5 rounded-lg bg-[var(--bg-subtle)] text-amber-400 shrink-0"
                  >
                    <Highlighter className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Save highlight box */}
                {highlightDraftBab === bab.id && (
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2">
                    <textarea
                      rows={2}
                      value={highlightText}
                      onChange={(e) => setHighlightText(e.target.value)}
                      placeholder="Tempel atau catat kalimat penting dari bab ini untuk disimpan..."
                      className="w-full p-2 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-sm"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setHighlightDraftBab(null)}
                        className="px-2.5 py-1 rounded-lg text-xs text-[var(--text-muted)]"
                      >
                        Batal
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          addHighlight(materi.id, bab.id, highlightText);
                          setHighlightText("");
                          setHighlightDraftBab(null);
                        }}
                        className="px-3 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs"
                      >
                        Simpan Sorotan
                      </button>
                    </div>
                  </div>
                )}

                <RichText
                  content={bab.kontenMarkdown}
                  className={`text-[var(--text)]/92 ${proseSize}`}
                />

                {bab.contohSvg && <FiguralRenderer spec={bab.contohSvg} />}

                {bab.rumusAtauPola && bab.rumusAtauPola.length > 0 && (
                  <div className="p-3.5 rounded-2xl bg-[var(--bg-card)] border border-purple-500/30 space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400">
                      Rumus / Pola Inti
                    </span>
                    <ul className="space-y-1 font-mono text-xs text-[var(--text)]">
                      {bab.rumusAtauPola.map((r, i) => (
                        <li key={i}>• {r}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {bab.tabelRingkasan && (
                  <div className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
                    {bab.tabelRingkasan.judul && (
                      <div className="px-3 py-2 text-xs font-bold border-b border-[var(--border)] bg-[var(--bg-subtle)]">
                        {bab.tabelRingkasan.judul}
                      </div>
                    )}
                    <table className="w-full text-xs text-left">
                      <thead className="bg-[var(--bg-subtle)] text-[var(--text-muted)]">
                        <tr>
                          {bab.tabelRingkasan.headers.map((h, i) => (
                            <th key={i} className="px-3 py-2 font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border)]">
                        {bab.tabelRingkasan.rows.map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => (
                              <td key={ci} className="px-3 py-2 align-top leading-snug">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {bab.sitasiBab && (
                  <p className="text-[11px] text-[var(--text-muted)] italic">
                    (Sumber: {bab.sitasiBab})
                  </p>
                )}
              </section>
            );
          })}
        </div>

        {/* Saved highlights in this material */}
        {myHighlights.length > 0 && (
          <section className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2">
            <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              Sorotan Tersimpan ({myHighlights.length})
            </h3>
            {myHighlights.map((h) => (
              <div key={h.id} className="flex items-start justify-between gap-2 text-xs">
                <p className="text-[var(--text)]">“{h.teks}”</p>
                <button
                  onClick={() => removeHighlight(h.id)}
                  className="text-rose-400 shrink-0 text-[11px]"
                >
                  Hapus
                </button>
              </div>
            ))}
          </section>
        )}

        {/* CONTOH TERPANDU */}
        <section id="contoh-terpandu" className="scroll-mt-20 space-y-3">
          <h2 className="text-lg font-bold">Contoh Soal Langkah demi Langkah</h2>
          <div className="space-y-3">
            {materi.contohTerpandu.map((ex, i) => (
              <div
                key={i}
                className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] space-y-2.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[var(--accent)]">Contoh {i + 1} (Simulasi)</span>
                  <span className="px-2 py-0.5 rounded-full bg-[var(--bg-subtle)] uppercase text-[10px] font-bold">
                    {ex.kesulitan}
                  </span>
                </div>
                <RichText
                  content={ex.soal}
                  className="text-sm font-medium text-[var(--text)]"
                />
                <div className="space-y-1.5 pt-1">
                  <span className="text-xs font-bold text-emerald-400">Langkah Pengerjaan:</span>
                  <ol className="space-y-1.5 text-xs text-[var(--text-muted)]">
                    {ex.langkahPengerjaan.map((st, si) => (
                      <li key={si} className="flex items-start gap-2 leading-relaxed">
                        <span className="font-mono font-bold text-emerald-400 shrink-0">{si + 1}.</span>
                        <RichText content={st} className="space-y-1 flex-1" />
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs leading-relaxed">
                  <strong className="text-emerald-400">Jawaban:</strong>{" "}
                  <span>{ex.jawaban}</span>
                </div>
                <div className="text-xs text-[var(--text-muted)] leading-relaxed">
                  <strong className="text-amber-400">Kenapa pengecoh salah:</strong>{" "}
                  {ex.alasanPengecohSalah}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* JEBAKAN UMUM & TRIK CEPAT */}
        <section id="jebakan-umum" className="scroll-mt-20 space-y-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            Kesalahan Umum &amp; Jebakan
          </h2>
          <div className="space-y-2.5">
            {materi.jebakanUmum.map((j, i) => (
              <div
                key={i}
                className="p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] space-y-1"
              >
                <h3 className="text-sm font-bold text-amber-300">
                  {i + 1}. {j.judul}
                </h3>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">{j.penjelasan}</p>
                <p className="text-xs text-emerald-400 pt-0.5">
                  <strong>Cara hindari:</strong> {j.caraMenghindari}
                </p>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-[var(--accent-soft)] border border-[var(--accent-border)] space-y-2">
            <h3 className="text-sm font-bold text-[var(--accent)] flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4" />
              Trik Cepat &amp; Kata Kunci
            </h3>
            <ul className="space-y-1.5 text-xs leading-relaxed">
              {materi.trikCepat.map((t, i) => (
                <li key={i}>• {t}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* RANGKUMAN 1 MENIT + KARTU INGAT (FLASHCARDS) */}
        <section className="space-y-3">
          <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] space-y-1.5">
            <h2 className="text-sm font-bold text-emerald-400">Rangkuman 1 Menit</h2>
            <p className="text-sm leading-relaxed text-[var(--text)]">
              {materi.rangkumanSatuMenit}
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold">Kartu Ingat (Ketuk untuk Membalik)</h3>
            <div className="grid grid-cols-1 gap-2">
              {materi.kartuIngat.map((k, i) => {
                const flipped = Boolean(flippedCard[i]);
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setFlippedCard((p) => ({ ...p, [i]: !p[i] }))}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      flipped
                        ? "bg-emerald-500/15 border-emerald-500/40"
                        : "bg-[var(--bg-card)] border-[var(--border)]"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                      <span>{flipped ? "Jawaban / Kunci" : `Kartu ${i + 1}`}</span>
                      <RotateCw className="w-3 h-3" />
                    </div>
                    <p className="text-sm font-medium leading-relaxed">
                      {flipped ? k.belakang : k.depan}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* LATIHAN MINI 5 SOAL */}
        <section id="latihan-mini" className="scroll-mt-20 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Latihan Mini ({miniQuestions.length} Soal)</h2>
            <span className="text-xs text-[var(--text-muted)]">Masuk ke Statistik</span>
          </div>
          <div className="space-y-4">
            {miniQuestions.map((q, idx) => {
              const res = miniResults[q.id] ?? null;
              return (
                <div
                  key={q.id}
                  className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] space-y-3"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[var(--accent)]">Soal Mini #{idx + 1}</span>
                    <span className="px-2 py-0.5 rounded-full bg-[var(--bg-subtle)] text-[10px] uppercase font-bold">
                      {q.kesulitan}
                    </span>
                  </div>
                  <p className="text-sm font-medium leading-relaxed whitespace-pre-line">
                    {q.pertanyaan}
                  </p>
                  {q.figuralSvg && <FiguralRenderer spec={q.figuralSvg} compact />}
                  <QuestionInteractions
                    question={q}
                    answered={res}
                    fontSizeClass="text-xs"
                    onComplete={(r) => {
                      setMiniResults((prev) => ({ ...prev, [q.id]: r }));
                      recordAnswer({
                        questionId: q.id,
                        subtes: q.subtes,
                        topik: q.topik,
                        score: r.score,
                        secondsSpent: q.estimasiDetik,
                      });
                    }}
                  />
                  {res && (
                    <button
                      type="button"
                      onClick={() => setActiveExpQuestion(q)}
                      className="w-full py-2 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] font-semibold text-xs"
                    >
                      Lihat Pembahasan
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* TAUTAN LANJUT */}
        <section className="space-y-2.5 pt-2">
          <Link
            href={`/?topik=${materi.id}`}
            className="w-full py-3.5 px-4 rounded-2xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] font-bold text-sm flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4 fill-current" />
            Latih topik ini di Feed
          </Link>
          {nextMateri && (
            <Link
              href={`/belajar/${nextMateri.id}`}
              className="w-full py-3 px-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] text-xs font-semibold flex items-center justify-between"
            >
              <span className="inline-flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[var(--accent)]" />
                Materi berikutnya: {topicLabel(nextMateri.topik)}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </section>

        {/* DAFTAR SUMBER RESMI */}
        <section
          id="sumber-resmi"
          className="scroll-mt-20 p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] space-y-3"
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <h2 className="text-sm font-bold">Daftar Sumber Resmi Materi Ini</h2>
          </div>
          <ul className="space-y-2.5 text-xs">
            {materi.sumber.map((s, i) => (
              <li key={i} className="p-2.5 rounded-xl bg-[var(--bg-subtle)] space-y-0.5">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <FileText className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                  <span className="font-bold text-[var(--text)]">{s.judul}</span>
                  {s.isPrimer && (
                    <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 text-[10px] font-bold">
                      Sumber Primer
                    </span>
                  )}
                </div>
                <p className="text-[var(--text-muted)]">
                  {s.lembagaPenerbit}
                  {s.nomorDanTahun ? ` • ${s.nomorDanTahun}` : ""}
                </p>
                {s.tautanResmi && (
                  <a
                    href={s.tautanResmi}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--accent)] underline break-all"
                  >
                    {s.tautanResmi}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>
      </article>

      {activeExpQuestion && (
        <ExplanationSheet
          open={Boolean(activeExpQuestion)}
          onClose={() => setActiveExpQuestion(null)}
          question={activeExpQuestion}
          isMaxScore={miniResults[activeExpQuestion.id]?.isMaxScore ?? false}
          earnedScore={miniResults[activeExpQuestion.id]?.score ?? 0}
          userAnswerSummary={miniResults[activeExpQuestion.id]?.summary}
        />
      )}
    </div>
  );
}
