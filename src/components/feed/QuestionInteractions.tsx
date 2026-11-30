"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  ArrowDown,
  ArrowUp,
  Check,
  GripVertical,
  RotateCcw,
  Timer,
  X,
} from "lucide-react";
import type {
  BenarSalahCepatQuestion,
  DragPasangkanQuestion,
  DragSusunQuestion,
  DragUrutkanQuestion,
  IsianKetikQuestion,
  OpsiHuruf,
  PilihanGandaQuestion,
  Question,
} from "@/types/question";
import { FiguralCellSvg } from "@/components/figural/FiguralRenderer";
import { levenshteinDistance, normalizeIsian } from "@/lib/utils";

export interface InteractionResult {
  score: number; // 0 or 5 for TWK/TIU; 1..5 for TKP
  isMaxScore: boolean;
  summary: string;
}

interface InteractionProps {
  question: Question;
  answered: InteractionResult | null;
  onComplete: (res: InteractionResult) => void;
  fontSizeClass: string;
}

const LETTERS: OpsiHuruf[] = ["A", "B", "C", "D", "E"];

/* 1. PILIHAN GANDA (A-E + long-press eliminasi + TKP 1-5 ranking) */
function PilihanGandaView({
  question,
  answered,
  onComplete,
  fontSizeClass,
}: {
  question: PilihanGandaQuestion;
  answered: InteractionResult | null;
  onComplete: (res: InteractionResult) => void;
  fontSizeClass: string;
}) {
  const [chosen, setChosen] = useState<OpsiHuruf | null>(null);
  const [eliminated, setEliminated] = useState<Set<OpsiHuruf>>(new Set());
  const pressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const longPressedRef = useRef(false);

  const isTkp = question.subtes === "TKP";

  const handleSelect = (letter: OpsiHuruf) => {
    if (answered || longPressedRef.current) {
      longPressedRef.current = false;
      return;
    }
    setChosen(letter);
    if (isTkp && question.skorOpsi) {
      const idx = LETTERS.indexOf(letter);
      const poin = question.skorOpsi[idx] ?? 1;
      onComplete({
        score: poin,
        isMaxScore: poin === 5,
        summary: `${letter} (${poin} poin)`,
      });
    } else {
      const isRight = letter === question.kunciJawaban;
      onComplete({
        score: isRight ? 5 : 0,
        isMaxScore: isRight,
        summary: `${letter} — ${question.opsi[letter].slice(0, 50)}`,
      });
    }
  };

  const startLongPress = (letter: OpsiHuruf) => {
    if (answered) return;
    longPressedRef.current = false;
    pressTimer.current = setTimeout(() => {
      longPressedRef.current = true;
      setEliminated((prev) => {
        const next = new Set(prev);
        if (next.has(letter)) next.delete(letter);
        else next.add(letter);
        return next;
      });
    }, 450);
  };

  const cancelLongPress = () => {
    if (pressTimer.current) {
      clearTimeout(pressTimer.current);
      pressTimer.current = null;
    }
  };

  // For TKP after answering, sort options from highest score (5) to lowest (1)
  const displayOrder = React.useMemo(() => {
    if (!answered || !isTkp || !question.skorOpsi) return LETTERS;
    return [...LETTERS].sort((a, b) => {
      const sa = question.skorOpsi![LETTERS.indexOf(a)]!;
      const sb = question.skorOpsi![LETTERS.indexOf(b)]!;
      return sb - sa;
    });
  }, [answered, isTkp, question.skorOpsi]);

  const hasSvgOptions = Boolean(question.figuralSvg?.optionCells);

  return (
    <div className="space-y-2">
      {answered && isTkp && (
        <p className="text-[11px] text-emerald-400 font-semibold px-0.5">
          Urutan poin TKP dari tertinggi (5) ke terendah (1):
        </p>
      )}

      <div className={hasSvgOptions ? "grid grid-cols-2 gap-2.5" : "space-y-2"}>
        {displayOrder.map((letter) => {
          const isElim = eliminated.has(letter) && !answered;
          const isSelected = chosen === letter;
          const tkpScore = isTkp && question.skorOpsi ? question.skorOpsi[LETTERS.indexOf(letter)] : null;
          const isCorrectPg = !isTkp && letter === question.kunciJawaban;

          let style =
            "bg-[var(--bg-card)] border-[var(--border-strong)] text-[var(--text)] hover:border-[var(--accent-border)] hover:bg-[var(--bg-subtle)]";
          if (answered) {
            if (isTkp && tkpScore !== null) {
              if (tkpScore === 5) {
                style = "bg-emerald-500/15 border-emerald-500 text-[var(--text)]";
              } else if (isSelected) {
                style = "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--text)]";
              } else {
                style = "bg-[var(--bg-card)]/50 border-[var(--border)] text-[var(--text-muted)]";
              }
            } else {
              if (isCorrectPg) {
                style = "bg-emerald-500/15 border-emerald-500 text-[var(--text)]";
              } else if (isSelected && !isCorrectPg) {
                style = "bg-rose-500/15 border-rose-500 text-[var(--text)]";
              } else {
                style = "bg-[var(--bg-card)]/40 border-[var(--border)] text-[var(--text-muted)]";
              }
            }
          } else if (isElim) {
            style = "bg-[var(--bg-card)]/30 border-[var(--border)] text-[var(--text-muted)] opacity-45 line-through";
          }

          return (
            <button
              key={letter}
              type="button"
              onClick={() => handleSelect(letter)}
              onPointerDown={() => startLongPress(letter)}
              onPointerUp={cancelLongPress}
              onPointerLeave={cancelLongPress}
              onContextMenu={(e) => e.preventDefault()}
              className={`tactile-option w-full min-h-[52px] px-3.5 py-3 rounded-2xl border text-left flex items-center gap-3 ${style}`}
            >
              <span
                className={`w-7 h-7 rounded-xl shrink-0 flex items-center justify-center text-xs font-extrabold ${
                  answered && (isCorrectPg || tkpScore === 5)
                    ? "bg-emerald-500 text-slate-950"
                    : answered && isSelected && !isTkp && !isCorrectPg
                      ? "bg-rose-500 text-white"
                      : "bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--text)]"
                }`}
              >
                {letter}
              </span>

              {hasSvgOptions && question.figuralSvg?.optionCells?.[letter] ? (
                <div className="flex items-center gap-2">
                  <FiguralCellSvg cell={question.figuralSvg.optionCells[letter]} size={52} />
                </div>
              ) : (
                <span className={`flex-1 leading-snug ${fontSizeClass}`}>
                  {question.opsi[letter]}
                </span>
              )}

              {answered && isTkp && tkpScore !== null && (
                <span
                  className={`shrink-0 px-2 py-0.5 rounded-lg text-xs font-bold ${
                    tkpScore === 5
                      ? "bg-emerald-500 text-slate-950"
                      : tkpScore === 4
                        ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "bg-[var(--bg-card)] text-[var(--text-muted)]"
                  }`}
                >
                  +{tkpScore}
                </span>
              )}
              {answered && !isTkp && isCorrectPg && (
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
              )}
              {answered && !isTkp && isSelected && !isCorrectPg && (
                <X className="w-4 h-4 text-rose-400 shrink-0" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* 2. DRAG-URUTKAN (dnd-kit + tap up/down fallback) */
function SortableRow({
  id,
  teks,
  index,
  total,
  disabled,
  onMove,
}: {
  id: string;
  teks: string;
  index: number;
  total: number;
  disabled: boolean;
  onMove: (from: number, to: number) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id,
    disabled,
  });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="min-h-[48px] px-3 py-2.5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] flex items-center gap-2"
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        disabled={disabled}
        aria-label="Seret untuk mengurutkan"
        className="p-1 text-[var(--text-muted)] touch-none cursor-grab"
      >
        <GripVertical className="w-4 h-4" />
      </button>
      <span className="w-5 h-5 rounded-md bg-[var(--bg-card)] text-xs font-bold flex items-center justify-center shrink-0">
        {index + 1}
      </span>
      <span className="flex-1 text-sm leading-snug">{teks}</span>
      {!disabled && (
        <div className="flex gap-1 shrink-0">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => onMove(index, index - 1)}
            aria-label="Pindah ke atas"
            className="w-7 h-7 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] flex items-center justify-center disabled:opacity-30"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={index === total - 1}
            onClick={() => onMove(index, index + 1)}
            aria-label="Pindah ke bawah"
            className="w-7 h-7 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] flex items-center justify-center disabled:opacity-30"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

function DragUrutkanView({
  question,
  answered,
  onComplete,
}: {
  question: DragUrutkanQuestion;
  answered: InteractionResult | null;
  onComplete: (res: InteractionResult) => void;
}) {
  const [items, setItems] = useState(() => question.potongan);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 120, tolerance: 5 } })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setItems((prev) => {
        const oldIdx = prev.findIndex((x) => x.id === active.id);
        const newIdx = prev.findIndex((x) => x.id === over.id);
        return arrayMove(prev, oldIdx, newIdx);
      });
    }
  };

  const moveItem = (from: number, to: number) => {
    setItems((prev) => arrayMove(prev, from, to));
  };

  const handleCheck = () => {
    let exactMatches = 0;
    for (let i = 0; i < question.urutanBenar.length; i++) {
      if (items[i]?.id === question.urutanBenar[i]) exactMatches++;
    }
    const ratio = exactMatches / question.urutanBenar.length;
    const isTkp = question.subtes === "TKP";
    const score = isTkp
      ? Math.max(1, Math.min(5, Math.round(1 + ratio * 4)))
      : exactMatches === question.urutanBenar.length
        ? 5
        : 0;
    onComplete({
      score,
      isMaxScore: exactMatches === question.urutanBenar.length,
      summary: `${exactMatches} dari ${question.urutanBenar.length} posisi tepat`,
    });
  };

  const teksMap = Object.fromEntries(question.potongan.map((p) => [p.id, p.teks]));

  return (
    <div className="space-y-2.5">
      <p className="text-[11px] text-[var(--text-muted)]">
        Seret pegangan atau ketuk panah atas/bawah untuk mengurutkan dari 1 ke {items.length}.
      </p>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={items.map((i) => i.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-1.5">
            {items.map((item, idx) => (
              <SortableRow
                key={item.id}
                id={item.id}
                teks={item.teks}
                index={idx}
                total={items.length}
                disabled={Boolean(answered)}
                onMove={moveItem}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {!answered ? (
        <button
          type="button"
          onClick={handleCheck}
          className="w-full py-3 rounded-2xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] font-bold text-sm"
        >
          Periksa Urutan
        </button>
      ) : (
        <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-1">
          <p className="text-xs font-bold text-emerald-400">Urutan yang Tepat:</p>
          {question.urutanBenar.map((id, i) => (
            <p key={id} className="text-xs text-[var(--text)]">
              {i + 1}. {teksMap[id]}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

/* 3. DRAG-PASANGKAN (tap-left then tap-right fallback, fully thumb-friendly) */
function DragPasangkanView({
  question,
  answered,
  onComplete,
}: {
  question: DragPasangkanQuestion;
  answered: InteractionResult | null;
  onComplete: (res: InteractionResult) => void;
}) {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(question.pasangan[0]?.id ?? null);
  const [pairs, setPairs] = useState<Record<string, string>>({}); // leftId -> rightText
  const rightChoices = React.useMemo(() => {
    // Stable deterministic shuffle based on question id
    const arr = question.pasangan.map((p) => p.kanan);
    return arr.sort((a, b) => a.localeCompare(b));
  }, [question.pasangan]);

  const handleSelectRight = (rightText: string) => {
    if (answered || !selectedLeft) return;
    setPairs((prev) => {
      const next = { ...prev };
      // Remove rightText from any other leftId
      for (const [k, v] of Object.entries(next)) {
        if (v === rightText) delete next[k];
      }
      next[selectedLeft] = rightText;
      return next;
    });
    // Auto advance to next unpaired left item
    const nextUnpaired = question.pasangan.find((p) => p.id !== selectedLeft && !pairs[p.id]);
    if (nextUnpaired) setSelectedLeft(nextUnpaired.id);
  };

  const handleCheck = () => {
    let correct = 0;
    for (const p of question.pasangan) {
      if (pairs[p.id] === p.kanan) correct++;
    }
    const allRight = correct === question.pasangan.length;
    onComplete({
      score: allRight ? 5 : 0,
      isMaxScore: allRight,
      summary: `${correct} dari ${question.pasangan.length} pasangan tepat`,
    });
  };

  const allPaired = Object.keys(pairs).length === question.pasangan.length;

  return (
    <div className="space-y-3">
      <p className="text-[11px] text-[var(--text-muted)]">
        Ketuk item di kiri, lalu ketuk pasangannya di kanan.
      </p>
      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-1.5">
          {question.pasangan.map((p, idx) => {
            const active = selectedLeft === p.id && !answered;
            const paired = pairs[p.id];
            const isRight = answered && paired === p.kanan;
            return (
              <button
                key={p.id}
                type="button"
                disabled={Boolean(answered)}
                onClick={() => setSelectedLeft(p.id)}
                className={`w-full min-h-[48px] p-2 rounded-xl border text-left text-xs transition-all ${
                  answered
                    ? isRight
                      ? "bg-emerald-500/15 border-emerald-500"
                      : "bg-rose-500/15 border-rose-500"
                    : active
                      ? "bg-[var(--accent-soft)] border-[var(--accent)]"
                      : paired
                        ? "bg-[var(--bg-subtle)] border-[var(--accent-border)]"
                        : "bg-[var(--bg-subtle)] border-[var(--border)]"
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-[var(--accent)]">{idx + 1}.</span>
                  {p.kiriSvg ? <FiguralCellSvg cell={p.kiriSvg} size={42} /> : <span>{p.kiri}</span>}
                </div>
                {paired && (
                  <div className="mt-1 pt-1 border-t border-[var(--border)] text-[10px] text-[var(--accent)] truncate">
                    → {paired}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="space-y-1.5">
          {rightChoices.map((rc) => {
            const usedByIdx = question.pasangan.findIndex((p) => pairs[p.id] === rc);
            return (
              <button
                key={rc}
                type="button"
                disabled={Boolean(answered)}
                onClick={() => handleSelectRight(rc)}
                className={`w-full min-h-[48px] p-2 rounded-xl border text-left text-xs transition-all ${
                  usedByIdx >= 0
                    ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--text)]"
                    : "bg-[var(--bg-subtle)] border-[var(--border)] text-[var(--text)]"
                }`}
              >
                {usedByIdx >= 0 && (
                  <span className="inline-block mr-1 px-1.5 py-0.5 rounded bg-[var(--accent)] text-[var(--accent-fg)] text-[10px] font-bold">
                    {usedByIdx + 1}
                  </span>
                )}
                {rc}
              </button>
            );
          })}
        </div>
      </div>

      {!answered ? (
        <button
          type="button"
          disabled={!allPaired}
          onClick={handleCheck}
          className="w-full py-3 rounded-2xl bg-[var(--accent)] disabled:opacity-40 text-[var(--accent-fg)] font-bold text-sm"
        >
          Periksa Pasangan ({Object.keys(pairs).length}/{question.pasangan.length})
        </button>
      ) : (
        <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-1">
          <p className="text-xs font-bold text-emerald-400">Pasangan yang Tepat:</p>
          {question.pasangan.map((p, i) => (
            <p key={p.id} className="text-xs text-[var(--text)]">
              {i + 1}. {p.kiri} → <strong>{p.kanan}</strong>
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

/* 4. DRAG-SUSUN (Matriks/Serial SVG slot OR Kalimat efektif word tiles) */
function DragSusunView({
  question,
  answered,
  onComplete,
}: {
  question: DragSusunQuestion;
  answered: InteractionResult | null;
  onComplete: (res: InteractionResult) => void;
}) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const isSingleTarget = question.modeSusun !== "kalimat";

  const togglePiece = (id: string) => {
    if (answered) return;
    if (isSingleTarget) {
      setSelectedIds([id]);
      return;
    }
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleCheck = () => {
    const isExact =
      selectedIds.length === question.susunanBenar.length &&
      selectedIds.every((id, i) => id === question.susunanBenar[i]);
    onComplete({
      score: isExact ? 5 : 0,
      isMaxScore: isExact,
      summary: isExact ? "Susunan tepat" : "Susunan belum tepat",
    });
  };

  const pieceMap = Object.fromEntries(question.potonganSusun.map((p) => [p.id, p]));

  return (
    <div className="space-y-3">
      {!isSingleTarget && (
        <div className="min-h-[54px] p-2.5 rounded-2xl bg-[var(--bg-elevated)] border border-dashed border-[var(--accent-border)] flex flex-wrap gap-1.5 items-center">
          {selectedIds.length === 0 ? (
            <span className="text-xs text-[var(--text-muted)]">
              Ketuk potongan di bawah sesuai urutan kalimat efektif...
            </span>
          ) : (
            selectedIds.map((id) => (
              <button
                key={id}
                type="button"
                disabled={Boolean(answered)}
                onClick={() => togglePiece(id)}
                className="px-2.5 py-1.5 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent)] text-xs font-medium"
              >
                {pieceMap[id]?.teks}
              </button>
            ))
          )}
        </div>
      )}

      <div className={isSingleTarget ? "grid grid-cols-2 gap-2" : "flex flex-wrap gap-2"}>
        {question.potonganSusun.map((p) => {
          const picked = selectedIds.includes(p.id);
          const isCorrectPiece = question.susunanBenar.includes(p.id);
          return (
            <button
              key={p.id}
              type="button"
              disabled={Boolean(answered)}
              onClick={() => togglePiece(p.id)}
              className={`min-h-[48px] p-2.5 rounded-2xl border flex items-center justify-center gap-2 transition-all ${
                answered
                  ? isCorrectPiece
                    ? "bg-emerald-500/15 border-emerald-500"
                    : picked
                      ? "bg-rose-500/15 border-rose-500"
                      : "bg-[var(--bg-subtle)]/40 border-[var(--border)] opacity-50"
                  : picked
                    ? "bg-[var(--accent-soft)] border-[var(--accent)]"
                    : "bg-[var(--bg-subtle)] border-[var(--border)]"
              }`}
            >
              {p.svg ? (
                <FiguralCellSvg cell={p.svg} size={56} />
              ) : (
                <span className="text-xs font-medium">{p.teks}</span>
              )}
            </button>
          );
        })}
      </div>

      {!answered ? (
        <div className="flex gap-2">
          {!isSingleTarget && selectedIds.length > 0 && (
            <button
              type="button"
              onClick={() => setSelectedIds([])}
              className="px-3 py-3 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] text-xs"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            disabled={selectedIds.length === 0}
            onClick={handleCheck}
            className="flex-1 py-3 rounded-2xl bg-[var(--accent)] disabled:opacity-40 text-[var(--accent-fg)] font-bold text-sm"
          >
            Periksa Susunan
          </button>
        </div>
      ) : (
        !isSingleTarget && (
          <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30">
            <p className="text-xs font-bold text-emerald-400 mb-1">Susunan Kalimat Efektif:</p>
            <p className="text-xs text-[var(--text)]">
              {question.susunanBenar.map((id) => pieceMap[id]?.teks).join(" ")}
            </p>
          </div>
        )
      )}
    </div>
  );
}

/* 5. ISIAN-KETIK (numerik / teks / simbol > < = + 1x "hampir" retry) */
function IsianKetikView({
  question,
  answered,
  onComplete,
}: {
  question: IsianKetikQuestion;
  answered: InteractionResult | null;
  onComplete: (res: InteractionResult) => void;
}) {
  const [value, setValue] = useState("");
  const [almostHint, setAlmostHint] = useState(false);
  const [usedRetry, setUsedRetry] = useState(false);

  const checkAnswer = (rawInput: string) => {
    if (answered) return;
    const isNum = question.jenisKeyboard === "numerik";
    const norm = normalizeIsian(rawInput, isNum);
    if (!norm) return;

    const accepted = question.jawabanDiterima.map((a) => normalizeIsian(a, isNum));
    if (accepted.includes(norm)) {
      setAlmostHint(false);
      onComplete({ score: 5, isMaxScore: true, summary: rawInput });
      return;
    }

    // One retry if edit distance === 1 (e.g. typo of 1 character)
    if (!usedRetry && question.jenisKeyboard !== "simbol") {
      const near = accepted.some((a) => levenshteinDistance(norm, a) === 1);
      if (near) {
        setAlmostHint(true);
        setUsedRetry(true);
        return;
      }
    }

    setAlmostHint(false);
    onComplete({ score: 0, isMaxScore: false, summary: rawInput });
  };

  if (question.jenisKeyboard === "simbol") {
    return (
      <div className="space-y-3">
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { sym: ">", label: "Lebih besar (>)" },
            { sym: "=", label: "Sama dengan (=)" },
            { sym: "<", label: "Lebih kecil (<)" },
          ].map((item) => {
            const isCorrectSym = question.jawabanDiterima.includes(item.sym);
            const isChosen = value === item.sym;
            return (
              <button
                key={item.sym}
                type="button"
                disabled={Boolean(answered)}
                onClick={() => {
                  setValue(item.sym);
                  checkAnswer(item.sym);
                }}
                className={`min-h-[64px] rounded-2xl border flex flex-col items-center justify-center gap-0.5 transition-all ${
                  answered
                    ? isCorrectSym
                      ? "bg-emerald-500/15 border-emerald-500 text-emerald-300"
                      : isChosen
                        ? "bg-rose-500/15 border-rose-500 text-rose-300"
                        : "bg-[var(--bg-subtle)]/40 border-[var(--border)] opacity-50"
                    : "bg-[var(--bg-subtle)] border-[var(--border)] hover:border-[var(--accent)]"
                }`}
              >
                <span className="text-2xl font-black">{item.sym}</span>
                <span className="text-[10px] text-[var(--text-muted)]">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        checkAnswer(value);
      }}
      className="space-y-2.5"
    >
      <div className="flex items-center gap-2">
        <input
          type="text"
          inputMode={question.jenisKeyboard === "numerik" ? "decimal" : "text"}
          value={value}
          disabled={Boolean(answered)}
          onChange={(e) => setValue(e.target.value)}
          placeholder={question.placeholder ?? "Ketik jawabanmu di sini..."}
          className="flex-1 min-h-[48px] px-4 py-2.5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] text-base text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
        />
        {question.satuan && (
          <span className="text-xs font-medium text-[var(--text-muted)] shrink-0">
            {question.satuan}
          </span>
        )}
      </div>

      {almostHint && !answered && (
        <p className="text-xs text-amber-400 font-medium">
          Hampir — cek lagi ejaan atau angkanya (1 kesempatan mengulang)!
        </p>
      )}

      {!answered ? (
        <button
          type="submit"
          disabled={!value.trim()}
          className="w-full py-3 rounded-2xl bg-[var(--accent)] disabled:opacity-40 text-[var(--accent-fg)] font-bold text-sm"
        >
          Periksa Jawaban
        </button>
      ) : (
        <div
          className={`p-3 rounded-2xl border text-xs ${
            answered.isMaxScore
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
              : "bg-rose-500/10 border-rose-500/30 text-rose-200"
          }`}
        >
          Jawaban diterima: <strong>{question.jawabanDiterima[0]}</strong>
          {question.satuan ? ` ${question.satuan}` : ""}
        </div>
      )}
    </form>
  );
}

/* 6. BENAR-SALAH-CEPAT (15s timer + swipe right/left or big buttons) */
function BenarSalahCepatView({
  question,
  answered,
  onComplete,
}: {
  question: BenarSalahCepatQuestion;
  answered: InteractionResult | null;
  onComplete: (res: InteractionResult) => void;
}) {
  const [timeLeft, setTimeLeft] = useState(15);
  const [chosen, setChosen] = useState<boolean | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (answered) return;
    if (timeLeft <= 0) {
      onComplete({ score: 0, isMaxScore: false, summary: "Waktu habis (15 dtk)" });
      return;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, answered, onComplete]);

  const submit = (val: boolean) => {
    if (answered) return;
    setChosen(val);
    const ok = val === question.nilaiBenar;
    onComplete({
      score: ok ? 5 : 0,
      isMaxScore: ok,
      summary: val ? "Benar" : "Salah",
    });
  };

  return (
    <div
      className="space-y-3"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (answered || touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const dx = endX - touchStartX.current;
        if (dx > 60) submit(true);
        else if (dx < -60) submit(false);
        touchStartX.current = null;
      }}
    >
      <div className="p-4 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border)] space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[var(--text-muted)]">Geser kiri = Salah • Geser kanan = Benar</span>
          <span
            className={`inline-flex items-center gap-1 font-mono font-bold ${
              timeLeft <= 5 ? "text-rose-400" : "text-[var(--accent)]"
            }`}
          >
            <Timer className="w-3.5 h-3.5" />
            {timeLeft}s
          </span>
        </div>
        <p className="text-sm font-medium leading-relaxed text-[var(--text)]">
          “{question.pernyataan}”
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          disabled={Boolean(answered)}
          onClick={() => submit(false)}
          className={`min-h-[52px] rounded-2xl border font-bold text-sm flex items-center justify-center gap-2 ${
            answered
              ? !question.nilaiBenar
                ? "bg-emerald-500/20 border-emerald-500 text-emerald-300"
                : chosen === false
                  ? "bg-rose-500/20 border-rose-500 text-rose-300"
                  : "bg-[var(--bg-subtle)]/40 border-[var(--border)] opacity-50"
              : "bg-rose-500/10 border-rose-500/40 text-rose-300 hover:bg-rose-500/20"
          }`}
        >
          <X className="w-4 h-4" />
          Salah
        </button>
        <button
          type="button"
          disabled={Boolean(answered)}
          onClick={() => submit(true)}
          className={`min-h-[52px] rounded-2xl border font-bold text-sm flex items-center justify-center gap-2 ${
            answered
              ? question.nilaiBenar
                ? "bg-emerald-500/20 border-emerald-500 text-emerald-300"
                : chosen === true
                  ? "bg-rose-500/20 border-rose-500 text-rose-300"
                  : "bg-[var(--bg-subtle)]/40 border-[var(--border)] opacity-50"
              : "bg-emerald-500/10 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/20"
          }`}
        >
          <Check className="w-4 h-4" />
          Benar
        </button>
      </div>
    </div>
  );
}

export function QuestionInteractions(props: InteractionProps) {
  const { question } = props;
  switch (question.tipeInteraksi) {
    case "pilihan-ganda":
      return <PilihanGandaView {...props} question={question} />;
    case "drag-urutkan":
      return <DragUrutkanView {...props} question={question} />;
    case "drag-pasangkan":
      return <DragPasangkanView {...props} question={question} />;
    case "drag-susun":
      return <DragSusunView {...props} question={question} />;
    case "isian-ketik":
      return <IsianKetikView {...props} question={question} />;
    case "benar-salah-cepat":
      return <BenarSalahCepatView {...props} question={question} />;
  }
}
