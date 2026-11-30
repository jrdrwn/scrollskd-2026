import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createCryptoSeed(): number {
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    return arr[0] ?? Date.now();
  }
  return Math.floor(Math.random() * 2 ** 32) ^ Date.now();
}

export function shuffleWithSeed<T>(items: readonly T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i]!;
    arr[i] = arr[j]!;
    arr[j] = tmp;
  }
  return arr;
}

export function levenshteinDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i]![0] = i;
  for (let j = 0; j <= n; j++) dp[0]![j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i]![j] = Math.min(
        dp[i - 1]![j]! + 1,
        dp[i]![j - 1]! + 1,
        dp[i - 1]![j - 1]! + cost
      );
    }
  }
  return dp[m]![n]!;
}

export function normalizeIsian(raw: string, isNumeric: boolean): string {
  let s = raw.trim().toLowerCase().replace(/\s+/g, " ");
  if (isNumeric) {
    s = s.replace(/\./g, "").replace(/,/g, ".");
  }
  return s;
}

export function triggerHaptic(pattern: number | number[], enabled: boolean) {
  if (!enabled) return;
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    try {
      navigator.vibrate(pattern);
    } catch {
      // ignore unsupported or blocked vibration
    }
  }
}

export const SUBTES_STYLE = {
  TWK: {
    badge: "bg-blue-500/15 text-blue-400 border-blue-500/30",
    bar: "bg-blue-500",
    text: "text-blue-400",
    ring: "ring-blue-500/40",
    nama: "Tes Wawasan Kebangsaan",
  },
  TIU: {
    badge: "bg-purple-500/15 text-purple-400 border-purple-500/30",
    bar: "bg-purple-500",
    text: "text-purple-400",
    ring: "ring-purple-500/40",
    nama: "Tes Intelegensia Umum",
  },
  TKP: {
    badge: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    bar: "bg-emerald-500",
    text: "text-emerald-400",
    ring: "ring-emerald-500/40",
    nama: "Tes Karakteristik Pribadi",
  },
} as const;
