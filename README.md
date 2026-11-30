# ScrollSKD — Aplikasi Belajar SKD CPNS 2026 Model Scroll

Aplikasi web (PWA) belajar Seleksi Kompetensi Dasar (SKD) CPNS 2026 berbasis **KepmenPANRB Nomor 674 Tahun 2026** dengan pengalaman scroll vertikal layar penuh, Mode Belajar lengkap bersumber resmi, 6 tipe interaksi latihan, kontrol algoritma feed transparan, dan Mode Tryout CAT acak 110 soal.

## Ringkasan Konten Saat Ini

- **Mode Belajar (21 Materi Resmi 2026)**: 5 TWK + 10 TIU (3 Verbal, 4 Numerik, 3 Figural dengan SVG) + 6 TKP. Setiap materi memuat 4 bab inti (> 1.000 kata), tabel ringkasan/rumus, 3 contoh terpandu, 4 jebakan umum, trik cepat, rangkuman 1 menit, 4 kartu ingat, latihan mini 5 soal, dan daftar sumber resmi primer (UUD NRI 1945, UU 20/2023 ASN, UU 25/2009, UU 3/2002, PUEBI/KBBI, KepmenPANRB 674/2026).
- **Bank Soal Awal**: **216 soal statis orisinal** (50 TWK, 30 TIU Verbal, 40 TIU Numerik, 30 TIU Figural SVG, 66 TKP) + **generator prosedural** (TIU Deret Angka, Soal Cerita Persen Bertingkat, dan Penalaran Matriks 3×3 SVG) sehingga feed latihan bersifat *unlimited* dan tidak pernah habis.
  - Pilihan ganda statis: **154 soal** (35 TWK, 65 TIU, 54 TKP) — cukup untuk menyusun tryout acak 110 soal (30 TWK / 35 TIU / 45 TKP) dengan variasi antar sesi.
  - Variasi interaksi: 6 tipe (`pilihan-ganda`, `drag-urutkan`, `drag-pasangkan`, `drag-susun`, `isian-ketik`, `benar-salah-cepat`) dengan porsi non-PG > 28% dan proporsi Sulit + HOTS > 55%.
- **Tanpa Target Harian**: tidak ada target jumlah soal per hari atau progress ring target. Streak hanya menghitung hari berurutan pengguna aktif belajar.

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run validate:data   # Memvalidasi seluruh 21 materi & 216 soal terhadap kisi-kisi 2026
npm run typecheck       # Pemeriksaan TypeScript strict
npm run dev             # Jalankan dev server di http://localhost:3000
```

Untuk build produksi:

```bash
npm run build
npm start
```

## Membungkus Menjadi Aplikasi Android (TWA) ke Play Store

Struktur manifest (`public/manifest.json`), service worker (`public/sw.js`), dan pratinjau widget (`/widget`) sudah disiapkan agar dapat dibungkus menjadi **Trusted Web Activity (TWA)** menggunakan Bubblewrap tanpa menulis ulang aplikasi:

1. Deploy aplikasi ke domain HTTPS publik (misalnya Vercel atau Cloudflare Pages).
2. Pasang Bubblewrap CLI:
   ```bash
   npm install -g @bubblewrap/cli
   ```
3. Inisialisasi proyek Android TWA dari manifest produksi:
   ```bash
   bubblewrap init --manifest="https://domain-kamu.id/manifest.json"
   ```
4. Buat berkas Digital Asset Links di `public/.well-known/assetlinks.json` memakai SHA-256 fingerprint dari keystore yang dibuat Bubblewrap agar address bar Chrome hilang sepenuhnya.
5. Bangun berkas `.aab` untuk Google Play Console:
   ```bash
   bubblewrap build
   ```
6. Unggah `app-release-bundle.aab` ke Google Play Console. Untuk notifikasi pengingat lokal terjadwal yang dijamin tepat waktu dan widget home screen Android asli, tambahkan modul WorkManager & AppWidgetProvider pada proyek Android hasil generate Bubblewrap.
