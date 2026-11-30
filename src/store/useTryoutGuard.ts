"use client";

import { create } from "zustand";

/**
 * Penjaga navigasi saat tryout berjalan (tidak dipersist).
 * AppShell membaca ini untuk menampilkan dialog konfirmasi sebelum pindah halaman.
 */
interface TryoutGuardState {
  active: boolean;
  save: (() => void) | null;
  setGuard: (active: boolean, save: (() => void) | null) => void;
}

export const useTryoutGuard = create<TryoutGuardState>((set) => ({
  active: false,
  save: null,
  setGuard: (active, save) => set({ active, save }),
}));
