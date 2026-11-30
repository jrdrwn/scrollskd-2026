"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Award,
  BarChart3,
  Bell,
  Bookmark,
  BookOpen,
  ClipboardCheck,
  Download,
  Flame,
  Home,
  Settings,
  WifiOff,
  X,
} from "lucide-react";
import { computeCurrentStreak, useAppStore } from "@/store/useAppStore";
import { getLevelFromXp } from "@/types/syllabus";
import { getTodayKey } from "@/lib/utils";
import {
  setDeferredInstallPrompt,
  triggerPwaInstall,
  type BeforeInstallPromptEvent,
} from "@/lib/pwa-install";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { useTryoutGuard } from "@/store/useTryoutGuard";

const NAV_ITEMS = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/belajar", label: "Belajar", icon: BookOpen },
  { href: "/tryout", label: "Tryout", icon: ClipboardCheck },
  { href: "/statistik", label: "Statistik", icon: BarChart3 },
  { href: "/tersimpan", label: "Tersimpan", icon: Bookmark },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const tryoutActive = useTryoutGuard((st) => st.active);
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  // Saat tryout berjalan, pindah halaman harus lewat dialog konfirmasi.
  const guardNav = (e: React.MouseEvent, href: string) => {
    if (useTryoutGuard.getState().active && !href.startsWith("/tryout")) {
      e.preventDefault();
      setPendingHref(href);
    }
  };

  const confirmLeaveTryout = () => {
    const { save, setGuard } = useTryoutGuard.getState();
    save?.();
    setGuard(false, null);
    const target = pendingHref;
    setPendingHref(null);
    if (target) router.push(target);
  };
  const { settings, totalAnswered, xp, dailyActivity, updateSettings, applyPreset } = useAppStore();

  const [mounted, setMounted] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [showNotifDialog, setShowNotifDialog] = useState(false);

  const streak = useMemo(
    () => (mounted ? computeCurrentStreak(dailyActivity) : 0),
    [dailyActivity, mounted]
  );
  const displayXp = mounted ? xp : 0;
  const { current: levelNow } = getLevelFromXp(displayXp);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Sync theme (dark / light / sepia)
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "sepia");
    if (settings.theme === "light") root.classList.add("light");
    else if (settings.theme === "sepia") root.classList.add("sepia");
  }, [settings.theme]);

  // Register Service Worker & online/offline listener
  useEffect(() => {
    setIsOffline(!navigator.onLine);
    const onOffline = () => setIsOffline(true);
    const onOnline = () => setIsOffline(false);
    window.addEventListener("offline", onOffline);
    window.addEventListener("online", onOnline);

    if ("serviceWorker" in navigator) {
      if (process.env.NODE_ENV === "production") {
        navigator.serviceWorker.register("/sw.js").catch(() => {});
      } else {
        // Unregister stale SW in development so hot-reloaded JS chunks never mismatch SSR HTML
        navigator.serviceWorker.getRegistrations().then((regs) => {
          regs.forEach((r) => r.unregister());
        });
        if ("caches" in window) {
          caches.keys().then((keys) => keys.forEach((k) => caches.delete(k)));
        }
      }
    }

    const onInstallPrompt = (e: Event) => {
      e.preventDefault();
      const ev = e as BeforeInstallPromptEvent;
      setDeferredPrompt(ev);
      setDeferredInstallPrompt(ev);
    };
    window.addEventListener("beforeinstallprompt", onInstallPrompt);

    return () => {
      window.removeEventListener("offline", onOffline);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("beforeinstallprompt", onInstallPrompt);
    };
  }, []);

  // Best-effort daily & 21:00 streak-saver notification (max 2/day, never mentions daily target)
  useEffect(() => {
    if (
      !settings.notificationsEnabled ||
      typeof Notification === "undefined" ||
      Notification.permission !== "granted"
    ) {
      return;
    }

    const checkReminder = () => {
      const today = getTodayKey();
      const act = dailyActivity[today];
      const studiedToday = (act?.soal ?? 0) > 0 || (act?.materi ?? 0) > 0;
      if (studiedToday) return;

      const sentKey = `scrollskd-notif-${today}`;
      let sent: string[] = [];
      try {
        sent = JSON.parse(localStorage.getItem(sentKey) ?? "[]");
      } catch {
        sent = [];
      }
      if (sent.length >= 2) return;

      const now = new Date();
      const curMin = now.getHours() * 60 + now.getMinutes();
      const [rh, rm] = settings.reminderTime.split(":").map(Number);
      const reminderMin = (rh ?? 19) * 60 + (rm ?? 30);

      const fire = (tag: string, body: string) => {
        if (sent.includes(tag)) return;
        sent.push(tag);
        localStorage.setItem(sentKey, JSON.stringify(sent));
        navigator.serviceWorker?.ready
          .then((reg) =>
            reg.showNotification("ScrollSKD 2026", {
              body,
              icon: "/icon-192.svg",
              tag,
            })
          )
          .catch(() => {
            try {
              new Notification("ScrollSKD 2026", { body, icon: "/icon-192.svg", tag });
            } catch {}
          });
      };

      if (curMin >= 21 * 60 && !sent.includes("streak-saver")) {
        fire(
          "streak-saver",
          streak > 0
            ? `Streak kamu ${streak} hari. Sempatkan scroll beberapa soal atau baca 1 materi hari ini yuk.`
            : "Belum sempat belajar hari ini? Yuk buka ScrollSKD sebentar sebelum istirahat."
        );
      } else if (curMin >= reminderMin && !sent.includes("daily")) {
        fire(
          "daily",
          streak > 0
            ? `Streak kamu ${streak} hari. Yuk lanjut scroll soal SKD 2026 hari ini.`
            : "Waktunya latihan ringan SKD 2026 di ScrollSKD."
        );
      }
    };

    checkReminder();
    const timer = setInterval(checkReminder, 5 * 60 * 1000);
    return () => clearInterval(timer);
  }, [settings.notificationsEnabled, settings.reminderTime, dailyActivity, streak]);

  // Polite notification prompt after first 5 answered questions
  useEffect(() => {
    if (
      totalAnswered >= 5 &&
      !settings.notificationPromptShown &&
      !settings.notificationsEnabled &&
      typeof Notification !== "undefined" &&
      Notification.permission === "default"
    ) {
      setShowNotifDialog(true);
    }
  }, [totalAnswered, settings.notificationPromptShown, settings.notificationsEnabled]);

  const handleInstall = async () => {
    const res = await triggerPwaInstall();
    if (res === "accepted") {
      setDeferredPrompt(null);
      updateSettings({ installBannerDismissed: true });
    }
  };

  const handleAllowNotifications = async () => {
    setShowNotifDialog(false);
    updateSettings({ notificationPromptShown: true });
    if (typeof Notification !== "undefined") {
      const perm = await Notification.requestPermission();
      updateSettings({ notificationsEnabled: perm === "granted" });
    }
  };

  const hideNav = pathname.startsWith("/tryout/mulai");
  const isFeedPage = pathname === "/";

  return (
    <div className="h-dvh w-full bg-[var(--bg)] text-[var(--text)] flex overflow-hidden">
      {/* DESKTOP LEFT SIDEBAR (lg+) */}
      {!hideNav && (
        <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 bg-[var(--bg-elevated)] border-r border-[var(--border)] p-4 justify-between">
          <div className="space-y-6">
            {/* Brand */}
            <Link href="/" onClick={(e) => guardNav(e, "/")} className="flex items-center gap-2.5 px-2 pt-1">
              <BrandLogo size={38} className="shrink-0 shadow-xs" />
              <div>
                <div className="text-base font-black tracking-tight leading-none">ScrollSKD</div>
                <div className="text-[11px] text-[var(--text-muted)] mt-0.5">CPNS 2026 • Kepmen 674</div>
              </div>
            </Link>

            {/* Primary Nav */}
            <nav aria-label="Navigasi desktop" className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={(e) => guardNav(e, item.href)}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-semibold transition-colors ${
                      active
                        ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-subtle)]"
                    }`}
                  >
                    <Icon className="w-5 h-5 shrink-0" strokeWidth={active ? 2.3 : 1.9} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              <Link
                href="/pengaturan"
                onClick={(e) => guardNav(e, "/pengaturan")}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-semibold transition-colors ${
                  pathname.startsWith("/pengaturan")
                    ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-subtle)]"
                }`}
              >
                <Settings className="w-5 h-5 shrink-0" />
                <span>Pengaturan</span>
              </Link>
            </nav>
          </div>

          {/* Sidebar Footer: Quick Theme Switch + Streak & Level */}
          <div className="space-y-2.5">
            <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)]">
              {(
                [
                  ["dark", "Gelap"],
                  ["light", "Kertas"],
                  ["sepia", "Sepia"],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  onClick={() => updateSettings({ theme: mode })}
                  className={`py-1.5 rounded-xl text-[11px] font-bold transition-colors ${
                    settings.theme === mode
                      ? "bg-[var(--accent)] text-[var(--accent-fg)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-bold text-amber-500">
                  <Flame className="w-4 h-4 fill-amber-500" />
                  {streak} Hari Aktif
                </span>
                <span className="font-mono font-bold text-[var(--accent)]">{displayXp} XP</span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                <Award className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                <span className="truncate">
                  Lv.{levelNow.level} {levelNow.nama}
                </span>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* MAIN COLUMN */}
      <div className="relative flex-1 min-w-0 h-dvh flex flex-col overflow-hidden">
        {/* Offline Banner */}
        {isOffline && (
          <div className="shrink-0 z-40 px-3 py-1.5 bg-amber-500/15 border-b border-amber-500/25 text-amber-300 text-xs font-medium flex items-center justify-center gap-1.5">
            <WifiOff className="w-3.5 h-3.5" />
            <span>Mode offline — progres tetap tersimpan</span>
          </div>
        )}

        {/* Custom Install Banner after 10 answered questions */}
        {deferredPrompt && totalAnswered >= 10 && !settings.installBannerDismissed && (
          <div className="shrink-0 mx-4 mt-2 max-w-2xl self-center w-full p-2.5 rounded-2xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-between gap-2 z-30">
            <div className="flex items-center gap-2 text-xs">
              <Download className="w-4 h-4 text-[var(--accent)] shrink-0" />
              <span>Install ScrollSKD agar lancar dipakai offline.</span>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={handleInstall}
                className="px-3 py-1 rounded-lg bg-[var(--accent)] text-[var(--accent-fg)] font-semibold text-xs"
              >
                Install
              </button>
              <button
                onClick={() => updateSettings({ installBannerDismissed: true })}
                aria-label="Tutup banner install"
                className="p-1 text-[var(--text-muted)]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <main
          className={`flex-1 min-h-0 ${
            (isFeedPage || tryoutActive) ? "overflow-hidden flex flex-col" : "overflow-y-auto"
          }`}
        >
          {children}
        </main>

        {/* MOBILE & TABLET BOTTOM NAVIGATION (< lg) */}
        {!hideNav && (
          <nav
            aria-label="Navigasi utama"
            className="lg:hidden shrink-0 h-[66px] px-2 bg-[var(--bg-elevated)]/95 backdrop-blur-xl border-t border-[var(--border)] grid grid-cols-5 items-center z-30"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                    onClick={(e) => guardNav(e, item.href)}
                  className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-2xl transition-all ${
                    active
                      ? "text-[var(--text)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  <span
                    className={`px-3 py-1 rounded-full transition-colors ${
                      active ? "bg-[var(--accent-soft)] text-[var(--accent)]" : ""
                    }`}
                  >
                    <Icon className="w-[19px] h-[19px]" strokeWidth={active ? 2.4 : 1.9} />
                  </span>
                  <span
                    className={`text-[10px] ${
                      active ? "font-bold text-[var(--accent)]" : "font-medium"
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>
        )}
      </div>

      {/* DIALOG KONFIRMASI KELUAR TRYOUT */}
      {pendingHref && (
        <div className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-xs flex items-center justify-center p-5">
          <div className="w-full max-w-sm rounded-3xl bg-[var(--bg-card)] border border-[var(--border-strong)] p-5 space-y-4 shadow-2xl">
            <div className="space-y-1.5">
              <h3 className="text-base font-bold">Keluar dari tryout?</h3>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                Progres tryout ini akan disimpan sebagai sesi belum selesai. Kamu bisa melanjutkannya dari halaman Tryout.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setPendingHref(null)}
                className="flex-1 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-fg)] text-xs font-bold"
              >
                Tetap di tryout
              </button>
              <button
                onClick={confirmLeaveTryout}
                className="flex-1 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] text-xs font-semibold"
              >
                Keluar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* POLITE NOTIFICATION DIALOG */}
      {showNotifDialog && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-5">
          <div className="w-full max-w-sm rounded-3xl bg-[var(--bg-card)] border border-[var(--border-strong)] p-5 space-y-4 shadow-2xl">
            <div className="w-11 h-11 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center">
              <Bell className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base font-bold">Aktifkan Pengingat Belajar?</h3>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                ScrollSKD hanya mengirim pengingat ringan di jam pilihanmu ({settings.reminderTime}) kalau hari itu kamu belum sempat belajar — maksimal 2 kali sehari, tanpa spam dan tanpa target harian.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setShowNotifDialog(false);
                  updateSettings({ notificationPromptShown: true });
                }}
                className="flex-1 py-2.5 rounded-xl bg-[var(--bg-subtle)] text-xs font-semibold"
              >
                Nanti saja
              </button>
              <button
                onClick={handleAllowNotifications}
                className="flex-1 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-fg)] text-xs font-bold"
              >
                Aktifkan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ONBOARDING 4 LAYAR */}
      {mounted && !settings.onboardingDone && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-5">
          <div className="w-full max-w-md rounded-3xl bg-[var(--bg-card)] border border-[var(--border-strong)] p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex gap-1.5">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={`h-1.5 rounded-full transition-all ${
                      i === onboardingStep ? "w-6 bg-indigo-400" : "w-2 bg-[var(--bg-subtle)]"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={() => updateSettings({ onboardingDone: true })}
                className="text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)]"
              >
                Lewati
              </button>
            </div>

            {onboardingStep === 0 && (
              <div className="space-y-2.5">
                <div className="w-12 h-12 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center">
                  <Flame className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-bold tracking-tight">Belajar SKD 2026 Model Scroll</h2>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  Satu layar, satu soal. Geser ke atas untuk soal berikutnya tanpa batas dan tanpa target harian. Seluruh materi &amp; soal mengikuti <strong className="text-[var(--text)]">KepmenPANRB No. 674 Tahun 2026</strong>.
                </p>
              </div>
            )}

            {onboardingStep === 1 && (
              <div className="space-y-2.5">
                <h2 className="text-lg font-bold tracking-tight">Pahami Skor TKP Bergradasi</h2>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  Untuk <strong className="text-[var(--text)]">TWK &amp; TIU</strong>, benar bernilai +5 dan salah 0. Khusus <strong className="text-[var(--text)]">TKP</strong>, tidak ada jawaban mutlak salah — setiap opsi bernilai <strong className="text-emerald-400">1 sampai 5 poin</strong>.
                </p>
              </div>
            )}

            {onboardingStep === 2 && (
              <div className="space-y-3">
                <h2 className="text-lg font-bold tracking-tight">Pilih Konten Awal Feed</h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Bisa diubah kapan saja lewat tombol Atur Konten.
                </p>
                <div className="space-y-2">
                  {[
                    { id: "campuran-ujian", t: "Campuran Ujian (Bawaan)", d: "27% TWK • 32% TIU • 41% TKP" },
                    { id: "tantangan-hots", t: "Langsung Tantangan HOTS", d: "Fokus soal sulit & analisis" },
                    { id: "sprint-kilat", t: "Sprint Kilat", d: "Benar-salah cepat & isian ketik" },
                  ].map((p) => (
                    <button
                      key={p.id}
                      onClick={() => applyPreset(p.id)}
                      className="w-full p-3 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] hover:border-[var(--accent)] text-left transition-colors"
                    >
                      <div className="text-sm font-semibold">{p.t}</div>
                      <div className="text-xs text-[var(--text-muted)]">{p.d}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {onboardingStep === 3 && (
              <div className="space-y-3">
                <h2 className="text-lg font-bold tracking-tight">Jam Pengingat Belajar</h2>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Pilih jam pengingat ringan harian untuk menjaga streak hari aktifmu.
                </p>
                <input
                  type="time"
                  value={settings.reminderTime}
                  onChange={(e) => updateSettings({ reminderTime: e.target.value })}
                  className="w-full p-3 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] text-base"
                />
              </div>
            )}

            <div className="flex gap-2 pt-1">
              {onboardingStep > 0 && (
                <button
                  onClick={() => setOnboardingStep((s) => s - 1)}
                  className="px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] text-xs font-semibold"
                >
                  Kembali
                </button>
              )}
              <button
                onClick={() => {
                  if (onboardingStep < 3) setOnboardingStep((s) => s + 1);
                  else updateSettings({ onboardingDone: true });
                }}
                className="flex-1 py-2.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] font-bold text-sm transition-colors"
              >
                {onboardingStep < 3 ? "Lanjut" : "Mulai Scroll!"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
