"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Bell,
  Download,
  Moon,
  Smartphone,
  Sun,
  Trash2,
  Upload,
  Vibrate,
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { triggerHaptic } from "@/lib/utils";
import {
  getDeferredInstallPrompt,
  subscribeInstallPrompt,
  triggerPwaInstall,
} from "@/lib/pwa-install";
import { ContentControlPanel } from "@/components/content/ContentControlPanel";

export default function PengaturanPage() {
  const {
    settings,
    updateSettings,
    exportProgressJson,
    importProgressJson,
    resetAllData,
  } = useAppStore();

  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [canInstall, setCanInstall] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setCanInstall(Boolean(getDeferredInstallPrompt()));
    return subscribeInstallPrompt(() => {
      setCanInstall(Boolean(getDeferredInstallPrompt()));
    });
  }, []);

  const handleInstallApp = async () => {
    const res = await triggerPwaInstall();
    if (res === "accepted") {
      setStatusMsg("ScrollSKD sedang dipasang ke layar utama perangkatmu!");
    } else if (res === "unavailable") {
      setStatusMsg(
        "Jika tombol install belum muncul, gunakan menu browser 'Tambahkan ke layar utama / Install app' (atau aplikasi sudah terpasang)."
      );
    }
  };

  const handleExport = () => {
    const json = exportProgressJson();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `scrollskd-progres-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg("Progres berhasil diekspor ke file JSON.");
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = importProgressJson(text);
    setStatusMsg(res.ok ? "Progres berhasil diimpor!" : res.error ?? "Gagal impor.");
    e.target.value = "";
  };

  const handleToggleNotif = async () => {
    if (settings.notificationsEnabled) {
      updateSettings({ notificationsEnabled: false });
      return;
    }
    if (typeof Notification === "undefined") {
      setStatusMsg("Browser ini belum mendukung Web Notifications.");
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm === "granted") {
      updateSettings({ notificationsEnabled: true });
      setStatusMsg("Notifikasi pengingat belajar diaktifkan.");
    } else {
      setStatusMsg("Izin notifikasi ditolak oleh browser.");
    }
  };

  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto space-y-6 pb-10">
      <header className="space-y-1">
        <h1 className="text-xl font-black">Pengaturan</h1>
        <p className="text-xs text-[var(--text-muted)]">
          Tampilan, getar, pengingat belajar, cadangan data, dan kontrol penuh algoritma feed.
        </p>
      </header>

      {statusMsg && (
        <div className="p-3 rounded-2xl bg-[var(--accent-soft)] border border-[var(--accent-border)] text-xs text-[var(--accent)]">
          {statusMsg}
        </div>
      )}

      {/* TAMPILAN & HAPTIK */}
      <section className="p-4 rounded-3xl bg-[var(--bg-card)] border border-[var(--border)] space-y-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
          Tampilan &amp; Kenyamanan
        </h2>

        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-medium">
            {settings.theme === "dark" ? (
              <Moon className="w-4 h-4 text-[var(--accent)]" />
            ) : (
              <Sun className="w-4 h-4 text-amber-500" />
            )}
            <span>Tema Nyaman Baca</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: "dark", nama: "Gelap Hangat", swatch: "#181817", dot: "#6ea383" },
                { id: "light", nama: "Kertas Hangat", swatch: "#f6f3ec", dot: "#3f7058" },
                { id: "sepia", nama: "Sepia Buku", swatch: "#f2e8d5", dot: "#546f50" },
              ] as const
            ).map((t) => {
              const active = settings.theme === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => updateSettings({ theme: t.id })}
                  className={`p-2.5 rounded-2xl border text-left transition-all ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                      : "border-[var(--border)] bg-[var(--bg-subtle)]"
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span
                      className="w-5 h-5 rounded-full border border-black/20"
                      style={{ backgroundColor: t.swatch }}
                    />
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: t.dot }}
                    />
                  </div>
                  <div className="text-xs font-bold">{t.nama}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm">Ukuran Huruf Soal &amp; Bacaan</span>
          <div className="flex gap-1 p-1 rounded-xl bg-[var(--bg-subtle)]">
            {(["sm", "md", "lg"] as const).map((sz) => (
              <button
                key={sz}
                onClick={() => updateSettings({ fontSize: sz })}
                className={`px-3 py-1 rounded-lg text-xs font-bold uppercase ${
                  settings.fontSize === sz ? "bg-[var(--accent)] text-[var(--accent-fg)]" : "text-[var(--text-muted)]"
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 text-sm">
            <Vibrate className="w-4 h-4 text-[var(--accent)]" />
            <span>Getar Haptik (Android)</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                triggerHaptic([20, 40, 20], true);
                setStatusMsg("Pola getar uji coba dikirim ke perangkat.");
              }}
              className="px-2.5 py-1 rounded-lg bg-[var(--bg-subtle)] text-xs font-medium"
            >
              Uji Getar
            </button>
            <input
              type="checkbox"
              checked={settings.hapticsEnabled}
              onChange={(e) => updateSettings({ hapticsEnabled: e.target.checked })}
              className="w-4 h-4 accent-[var(--accent)]"
            />
          </div>
        </div>
      </section>

      {/* NOTIFIKASI PENGINGAT (NO DAILY TARGET!) */}
      <section className="p-4 rounded-3xl bg-[var(--bg-card)] border border-[var(--border)] space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold">
            <Bell className="w-4 h-4 text-[var(--accent)]" />
            <span>Pengingat Belajar Harian</span>
          </div>
          <button
            onClick={handleToggleNotif}
            className={`px-3 py-1 rounded-xl text-xs font-bold ${
              settings.notificationsEnabled
                ? "bg-emerald-500 text-slate-950"
                : "bg-[var(--bg-subtle)] text-[var(--text-muted)]"
            }`}
          >
            {settings.notificationsEnabled ? "Aktif" : "Nonaktif"}
          </button>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-[var(--text-muted)]">Jam pengingat (maks 2×/hari)</span>
          <input
            type="time"
            value={settings.reminderTime}
            onChange={(e) => updateSettings({ reminderTime: e.target.value })}
            className="px-3 py-1.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] text-sm"
          />
        </div>

        <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
          Catatan jujur PWA: selama berjalan sebagai PWA murni di browser, penjadwalan notifikasi bersifat <em>best-effort</em> mengikuti kebijakan browser &amp; baterai perangkat. Penjadwalan yang dijamin tepat waktu baru tersedia saat dibungkus menjadi aplikasi Android (TWA/native) dengan notifikasi lokal. Pengingat hanya mengajak menjaga streak hari aktif — tanpa target jumlah soal harian.
        </p>
      </section>

      {/* INSTALL PWA */}
      <section className="p-4 rounded-3xl bg-[var(--bg-card)] border border-[var(--border)] flex items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <Smartphone className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-bold">Install Aplikasi (PWA Offline)</div>
            <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
              Pasang ScrollSKD ke layar utama HP agar bisa dipakai penuh tanpa internet.
            </p>
          </div>
        </div>
        <button
          onClick={handleInstallApp}
          className="shrink-0 px-3.5 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-fg)] font-bold text-xs"
        >
          {canInstall ? "Install Sekarang" : "Cara Install"}
        </button>
      </section>

      {/* EKSPOR / IMPOR / RESET */}
      <section className="p-4 rounded-3xl bg-[var(--bg-card)] border border-[var(--border)] space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
          Cadangan Data Lokal
        </h2>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={handleExport}
            className="py-2.5 px-3 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] text-xs font-semibold inline-flex items-center justify-center gap-1.5"
          >
            <Download className="w-4 h-4 text-[var(--accent)]" />
            Ekspor JSON
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="py-2.5 px-3 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] text-xs font-semibold inline-flex items-center justify-center gap-1.5"
          >
            <Upload className="w-4 h-4 text-emerald-400" />
            Impor JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImport}
            className="hidden"
          />
        </div>

        {!confirmReset ? (
          <button
            onClick={() => setConfirmReset(true)}
            className="w-full py-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-bold inline-flex items-center justify-center gap-1.5"
          >
            <Trash2 className="w-4 h-4" />
            Reset Semua Data Progres
          </button>
        ) : (
          <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 space-y-2">
            <p className="text-xs text-rose-200">
              Yakin menghapus seluruh riwayat jawaban, tryout, bookmark, sorotan, dan preset? Tindakan ini tidak bisa dibatalkan.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setConfirmReset(false)}
                className="flex-1 py-2 rounded-lg bg-[var(--bg-card)] text-xs font-semibold"
              >
                Batal
              </button>
              <button
                onClick={() => {
                  resetAllData();
                  setConfirmReset(false);
                  setStatusMsg("Semua data progres telah direset.");
                }}
                className="flex-1 py-2 rounded-lg bg-rose-500 text-white text-xs font-bold"
              >
                Ya, Hapus Semua
              </button>
            </div>
          </div>
        )}
      </section>

      {/* EMBEDDED FULL CONTENT & ALGORITHM CONTROLS (Fitur 9 — same component!) */}
      <section className="p-4 rounded-3xl bg-[var(--bg-card)] border border-[var(--border)] space-y-3">
        <h2 className="text-sm font-black">Pilihan Konten &amp; Algoritma Feed</h2>
        <ContentControlPanel embedded />
      </section>
    </div>
  );
}
