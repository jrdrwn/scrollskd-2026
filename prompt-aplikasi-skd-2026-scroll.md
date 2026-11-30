# Prompt Aplikasi SKD 2026 Scroll — Belajar SKD Model Scroll Vertikal

Aplikasi belajar Seleksi Kompetensi Dasar (SKD) CPNS yang cara pakainya meniru scroll Instagram, TikTok, dan Threads: satu layar satu soal, geser ke atas untuk soal berikutnya, dan susah berhenti. Bedanya, yang di-scroll bukan hiburan, tapi soal Tes Wawasan Kebangsaan (TWK), Tes Intelegensia Umum (TIU), dan Tes Karakteristik Pribadi (TKP) sesuai kisi-kisi terbaru.

Dokumen ini isinya satu prompt utuh yang siap ditempel ke AI builder atau coding assistant (v0, Lovable, Cursor, Claude Code, atau sejenisnya) untuk membangun aplikasinya dengan Next.js. Di bawah prompt ada checklist untuk memeriksa hasil generate sebelum dipakai belajar.

Di dalam prompt, pengguna juga bisa memilih sendiri konten yang tampil di feed-nya — subtes, topik, tipe interaksi, dan tingkat kesulitan — lewat preset dan panel Atur Konten, sementara algoritma hanya menyusun urutan dari pilihan itu. Tryout sengaja tidak ikut pilihan tersebut dan tetap mengikuti komposisi resmi ujian.

Tiga hal ditegaskan di versi ini: bank soalnya harus **banyak, macam-macam, dan sulit** — bukan puluhan soal mudah yang cepat habis — dan selain mode latihan scroll, ada **Mode Belajar untuk membaca materi yang lengkap** untuk semua topik resmi 2026, jadi pengguna bisa membaca dulu teorinya sebelum atau sesudah mengerjakan soal. Feed scroll-nya **tanpa target dan tanpa akhir** — namanya juga scroll, harus bisa terus jalan unlimited seperti media sosial; angka tetap dan komposisi resmi hanya berlaku di Tryout. Setiap Tryout juga harus **acak** — soal, urutan, dan posisi pilihan diacak ulang tiap sesi, jadi dua tryout tidak pernah sama persis.

Satu penegasan lagi yang mengikat semuanya: soalnya harus **menarik dan soal HOTS-nya tidak membosankan** — HOTS berarti kasus, data, dan dilema yang menuntut analisis, bukan hafalan yang cuma dibuat sulit atau kalimat yang dibuat panjang. Kalau pengguna menjawab salah (atau TKP-nya belum dapat poin maksimal), **pembahasannya wajib muncul dan langsung menunjuk materi mana yang harus dibaca** — bukan sekadar "jawaban yang benar adalah B", tapi tautan yang membuka bab persisnya di Mode Belajar. Dan materinya **tidak boleh ecek-ecek dan harus bersumber**: setiap materi mencantumkan sumber resminya, dan klaim kunci di dalamnya bisa dilacak ke sumber itu.

Dua perbaikan terakhir yang sudah diterapkan di versi ini: **tidak ada target harian sama sekali** — pilihan jumlah soal per hari, bonus XP target, progress ring target, dan notifikasi "kurang sekian soal lagi" sudah dihapus dari Fitur 5, 6, dan 8; streak sekarang hanya menghitung hari berurutan pengguna aktif belajar. Dan **aturan pembahasan sudah ditegaskan tidak bentrok**: batas maksimal 5 kalimat hanya untuk pembahasan jawaban benar, sedangkan pembahasan jawaban salah adalah versi detail terstruktur 4 bagian yang tidak dibatasi 5 kalimat.

## Acuan resmi yang dikunci di prompt ini

Seluruh materi, jumlah soal, dan skor di dalam prompt mengikuti **Keputusan Menteri PANRB Nomor 674 Tahun 2026**, bukan kisi-kisi 2024 (KepmenPANRB Nomor 321 Tahun 2024).

| Subtes | Jumlah soal | Skor maksimal | Passing grade umum |
| --- | ---: | ---: | ---: |
| TWK | 30 | 150 | 65 |
| TIU | 35 | 175 | 80 |
| TKP | 45 | 225 | 166 |
| **Total** | **110** | **550** | — |

- Durasi ujian asli: 100 menit untuk 110 soal. Peserta disabilitas sensorik netra pada kebutuhan khusus disabilitas mendapat 130 menit.
- Skor TWK dan TIU: jawaban benar 5 poin, salah atau kosong 0 poin. Jadi passing grade TWK setara minimal 13 jawaban benar, TIU minimal 16 jawaban benar.
- Skor TKP berbeda: setiap pilihan jawaban punya bobot 1 sampai 5 poin, tidak ada jawaban yang mutlak salah. Kosong tetap 0 poin.
- Kebutuhan khusus: lulusan cum laude dan diaspora wajib kumulatif minimal 311 dengan TIU minimal 85. Penyandang disabilitas dan putra/putri Papua wajib kumulatif minimal 286 dengan TIU minimal 60.

### Yang berubah dari kisi-kisi 2024 ke 2026

Ini bagian yang paling sering kecampur, jadi prompt di bawah menegaskannya berulang kali:

| Materi | Penyebutan 2024 | Penyebutan 2026 |
| --- | --- | --- |
| TWK | Pilar negara | Empat konsensus kebangsaan |
| TWK | Bahasa negara | Bahasa Indonesia |
| TIU verbal | Analogi kata | Penalaran induktif |
| TIU figural | Ketidaksamaan gambar | Penalaran matriks |
| TKP | Teknologi informasi dan komunikasi | Adaptasi terhadap perkembangan teknologi informasi dan komunikasi |

Analogi kata dan ketidaksamaan gambar tidak lagi disebut secara eksplisit di kisi-kisi 2026. Materi yang baru ditegaskan adalah penalaran induktif (verbal) dan penalaran matriks (figural).

## Cara pakai

1. Buat project Next.js kosong, atau buka AI builder pilihanmu.
2. Salin seluruh prompt di blok di bawah ini, dari baris pertama sampai baris terakhir, lalu tempel sebagai satu instruksi.
3. Setelah generate selesai, jangan langsung percaya hasilnya bagus. Periksa pakai checklist di akhir dokumen ini, terutama tiga hal: skor TKP harus bergradasi 1–5 (bukan benar/salah), soal TIU figural harus ada tipe penalaran matriks, dan mode tryout harus persis 110 soal dalam 100 menit.
4. Kalau ada bagian yang meleset, minta perbaikan per bagian dengan mengutip nomor fiturnya dari prompt (misalnya "perbaiki Fitur 6"), jangan minta bangun ulang dari nol.

## Prompt utama — salin semua isi blok ini

```text
Buatkan aplikasi web belajar SKD CPNS 2026 bernama "ScrollSKD" dengan Next.js.

KONSEP INTI
Orang bisa scroll Instagram, TikTok, dan Threads sampai lupa waktu. Aplikasi ini
memakai kebiasaan itu untuk belajar: halaman utama adalah feed vertikal layar
penuh, satu soal per layar, geser ke atas untuk soal berikutnya, geser ke bawah
untuk kembali. Rasanya seperti scroll media sosial, isinya soal SKD. Semua soal
wajib mengikuti kisi-kisi KepmenPANRB Nomor 674 Tahun 2026. JANGAN memakai
kisi-kisi CPNS 2024 (KepmenPANRB Nomor 321 Tahun 2024) — ada materi yang sudah
diganti, dirinci di bagian KISI-KISI di bawah.

STACK WAJIB
- Next.js versi terbaru, App Router, TypeScript strict.
- Tailwind CSS + shadcn/ui untuk komponen.
- Zustand untuk state global (sesi, jawaban, statistik), persist ke localStorage.
- Framer Motion hanya untuk animasi kecil (feedback jawaban, transisi angka skor).
  Scroll feed memakai CSS scroll-snap, bukan library carousel.
- Data soal berupa file JSON/TypeScript lokal di folder data/. Tanpa backend,
  tanpa database, tanpa login di versi ini.
- Progressive Web App (PWA): bisa di-install di HP, jalan offline untuk soal
  yang sudah dimuat.
- Bahasa antarmuka: Bahasa Indonesia sepenuhnya.

TAMPILAN UMUM
- Mobile-first. Di HP tampil layar penuh. Di desktop, feed dibatasi lebar
  maksimal 430px di tengah layar dengan latar di sekelilingnya, seperti
  memegang HP raksasa.
- Mode gelap sebagai tampilan default, mode terang tersedia di pengaturan.
- Navigasi bawah (bottom navigation) 5 menu: Beranda (feed), Belajar
  (materi baca), Tryout, Statistik, Tersimpan.
- Tipografi besar dan lega untuk teks soal — soal harus nyaman dibaca sambil
  rebahan, bukan seperti membaca dokumen PDF.

FITUR 1 — FEED SCROLL SOAL (HALAMAN UTAMA)
- Feed vertikal dengan scroll-snap: setiap kartu berhenti pas satu layar.
- Satu kartu = satu soal. Di dalam kartu, dari atas ke bawah:
  1. Baris atas: badge subtes (TWK / TIU / TKP) dengan warna berbeda per subtes,
     label topik, label tingkat kesulitan, dan nomor urut sesi.
  2. Teks soal. Untuk soal figural TIU, gambar dibuat sebagai komponen SVG
     (pola kotak, rotasi, jumlah elemen), bukan file gambar eksternal.
  3. Lima pilihan jawaban A–E dalam tombol besar yang mudah ditekan jempol.
  4. Baris aksi di sisi kanan seperti media sosial: tombol simpan (bookmark),
     tombol acak ulang urutan soal, dan tombol laporkan soal.
- Begitu pengguna memilih jawaban, kunci scroll sesaat (sekitar 600ms) lalu
  tampilkan feedback di kartu yang sama:
  - TWK dan TIU: tandai jawaban benar dengan warna hijau dan jawaban pengguna
    yang salah dengan warna merah, tampilkan skor +5 atau +0.
  - TKP: TIDAK ada benar/salah. Tampilkan poin yang didapat dari pilihan itu
    (1–5) dan urutan poin semua pilihan, dari tertinggi ke terendah, supaya
    pengguna belajar pola pikir jawaban terbaik.
  - Tombol "Lihat pembahasan" membuka panel geser dari bawah (bottom sheet).
    Isinya DIBEDAKAN TEGAS menurut hasil jawaban — jangan dicampur:
    * Jika jawaban BENAR (TWK/TIU benar, atau TKP berpoin 5): tampilkan
      pembahasan SINGKAT maksimal 5 kalimat, plus satu baris "trik" atau
      kata kunci untuk mengingatnya. Batas 5 kalimat HANYA berlaku untuk
      kasus benar ini.
    * Jika jawaban SALAH / BELUM MAKSIMAL: tampilkan pembahasan DETAIL
      terstruktur 4 bagian pada bullet berikutnya. Pembahasan detail itu
      TIDAK dibatasi 5 kalimat — boleh lebih panjang seperlunya supaya
      benar-benar menjelaskan.
  - PEMBAHASAN SAAT SALAH — WAJIB, BUKAN SEKEDAR KUNCI JAWABAN: setiap
    jawaban TWK/TIU yang salah, isian/drag yang belum tepat, dan jawaban
    TKP yang poinnya di bawah 5 WAJIB punya pembahasan DETAIL terstruktur berisi:
    (1) kenapa jawaban pengguna salah / belum maksimal — sebut kesalahan
    berpikirnya secara spesifik, jangan cuma "kurang tepat"; (2) kenapa
    jawaban benar / bernilai 5 yang paling tepat, langkah demi langkah
    untuk soal hitung dan pola; (3) kenapa pengecoh terdekat menggoda tapi
    tetap salah; dan (4) trik/kata kunci untuk mengingatnya. Untuk TKP tampilkan
    juga perbandingan poin 5 vs pilihan pengguna: apa beda tindakannya.
  - DARI PEMBAHASAN LANGSUNG KE MATERI: di bagian bawah bottom sheet
    pembahasan WAJIB ada blok "Baca di materi" berisi nama materi + nama
    bab/subjudul persisnya (bukan cuma nama topik umum) dan tombol
    "Baca bagian ini" yang membuka Mode Belajar (Fitur 10) TEPAT di bab
    itu — deep link berbentuk /belajar/[topik]#bab-[id-bab], posisi scroll
    di bab tujuan, dengan bab itu disorot sebentar. Satu ketuk dari soal
    yang salah harus sampai ke bacaan yang menjelaskan konsepnya. Blok
    yang sama juga muncul di pembahasan hasil Tryout dan di Mode Review.
    Soal yang dijawab benar pun tetap boleh membuka pembahasan dan
    tautan materinya, hanya saja tidak dipaksa tampil.
- Setelah menjawab, pengguna bisa langsung scroll ke soal berikutnya tanpa
  menekan tombol apa pun.
- Feed ini UNLIMITED dan TANPA TARGET: tidak ada jumlah soal yang harus
  "diselesaikan", tidak ada layar "feed habis / kamu sudah selesai", dan
  tidak ada batas soal per sesi. Selama pengguna terus scroll, aplikasi
  terus menyajikan soal berikutnya — dari bank soal, dari generator
  soal numerik/figural, dan dari pengulangan terjadwal soal yang pernah
  salah. Kalau stok soal baru menipis, sajikan varian dan pengulangan
  dengan jarak yang wajar, JANGAN menghentikan feed. TIDAK ADA target
  harian di aplikasi ini — tidak ada jumlah soal per hari yang harus
  dicapai, tidak ada progress ring target, dan tidak ada bonus atau
  notifikasi berbasis sisa target. Streak di Fitur 5 hanya menghitung
  hari berurutan pengguna aktif belajar, tanpa angka target apa pun.
- Sediakan filter cepat di atas feed: Semua, TWK saja, TIU saja, TKP saja, dan
  "Soal yang pernah salah" saja. Di sebelahnya ada tombol "Atur Konten" yang
  membuka pengaturan lengkap pilihan konten dan algoritma (Fitur 9) — filter
  cepat ini hanyalah jalan pintas dari pengaturan itu, bukan sistem terpisah.
- Sisipkan kartu non-soal setiap 10 soal: kartu rekap mini (skor sesi ini,
  akurasi, perkiraan posisi terhadap passing grade) dan kartu materi 60 detik
  (penjelasan satu topik dalam teks pendek, dengan tombol "Baca lengkap"
  yang membuka materi itu di Mode Belajar — Fitur 10). Jangan sisipkan iklan.

FITUR 2 — ALGORITMA URUTAN SOAL
- Algoritma ini bekerja DI DALAM batas yang dipilih pengguna di Fitur 9:
  subtes, topik, tipe interaksi, atau tingkat kesulitan yang dimatikan
  pengguna tidak boleh muncul sama sekali, berapa pun skor rekomendasinya.
  Pilihan pengguna adalah aturan keras; penimbangan di bawah ini hanya
  mengatur urutan di antara konten yang lolos pilihan itu.
- Urutan awal campuran proporsional mengikuti komposisi ujian asli:
  kira-kira 27% TWK, 32% TIU, 41% TKP. Ini hanya campuran bawaan — pengguna
  bisa menggantinya dengan campuran pilihannya sendiri di Fitur 9.
- Soal yang dijawab salah atau berpoin rendah (TKP di bawah 4) masuk antrean
  pengulangan dan muncul lagi setelah 8–15 soal berikutnya (spaced repetition
  sederhana).
- Soal yang sudah dijawab benar dua kali berturut-turut tidak muncul lagi di
  feed bebas, kecuali di mode review.
- Jika akurasi pengguna pada satu topik di bawah 60% dari minimal 5 soal,
  perbanyak soal topik itu pada 20 soal berikutnya.
- Urutan soal dalam satu sesi tidak boleh mengulang soal yang sama dua kali
  berurutan dan tidak boleh menampilkan tiga soal subtes yang sama berturut-turut
  lebih dari dua kali.


FITUR 3 — MODE TRYOUT (SIMULASI CAT)
- Inilah SATU-SATUNYA mode yang memakai angka tetap / target komposisi:
  feed scroll tidak punya target, tryout yang punya. Simulasi persis
  ujian asli: 110 soal (30 TWK, 35 TIU, 45 TKP), timer 100 menit hitung
  mundur yang selalu terlihat, tanpa pembahasan di tengah.
- SOAL TRYOUT WAJIB ACAK TIAP SESI: setiap kali tryout baru dimulai,
  pilih soal secara acak dari bank soal (memakai seed acak baru, misalnya
  crypto.getRandomValues / Math.random yang di-seed per sesi), acak
  urutan soalnya, dan acak posisi pilihan jawaban A–E-nya (untuk TKP,
  bobot poin ikut pindah bersama teks pilihannya). Dua tryout berturutan
  TIDAK BOLEH menyajikan set dan urutan soal yang sama. Di dalam satu
  tryout tidak boleh ada soal yang sama muncul dua kali. Utamakan soal
  yang belum pernah keluar di tryout pengguna sebelumnya; kalau bank
  tidak cukup untuk itu, maksimalkan perbedaan dari tryout terakhir
  dan tetap jaga komposisi resmi per subtes dan per topik. Simpan seed
  dan daftar id soal tiap tryout di riwayat, supaya hasil bisa diaudit
  dan pembahasan bisa dibuka lagi persis seperti yang dikerjakan.
- Tampilan tryout meniru CAT: satu soal per layar, daftar nomor soal di
  samping/bawah dengan warna status (belum dijawab, sudah dijawab, ragu-ragu),
  tombol tandai ragu-ragu, dan tombol selesai dengan konfirmasi.
- Sediakan juga mode durasi 130 menit sebagai opsi aksesibilitas, mengikuti
  ketentuan untuk disabilitas sensorik netra.
- Jika bank soal belum mencapai 110 soal unik, tryout mengambil dari bank yang
  ada secara proporsional dan WAJIB menampilkan catatan jujur di layar awal
  tryout: "Tryout latihan dari bank soal yang tersedia, bukan 110 soal unik."
  Jangan pernah diam-diam mengulang soal yang sama di dalam satu tryout.
- Hasil tryout: skor per subtes, status lulus/tidak terhadap passing grade
  kebutuhan umum (TWK 65, TIU 80, TKP 166), total skor dari 550, waktu
  rata-rata per soal, dan daftar soal yang bisa dibuka pembahasannya satu-satu.
  Pembahasan di hasil tryout memakai aturan yang sama seperti di feed:
  ada penjelasan kenapa salah dan tombol "Baca bagian ini" yang membuka
  bab materi persisnya (Fitur 1 dan Fitur 10).
- Simpan riwayat semua tryout di localStorage dan tampilkan grafik tren skor
  dari tryout ke tryout di halaman Statistik.

FITUR 4 — STATISTIK DAN TARGET PASSING GRADE
- Tiga progress bar skor per subtes, masing-masing dibandingkan ke passing
  grade-nya: TWK menuju 65, TIU menuju 80, TKP menuju 166. Estimasi skor
  dihitung dari akurasi latihan terakhir, dan labelnya harus jelas tertulis
  "estimasi dari latihan", bukan nilai resmi.
- Tabel akurasi per topik (semua topik di bagian KISI-KISI), jumlah soal
  dikerjakan, dan rata-rata waktu per soal per subtes.
- Tiga topik terlemah ditandai dan ada tombol "Latih topik ini" yang langsung
  membuka feed dengan filter topik tersebut.
- Kalender aktivitas belajar per hari (heatmap sederhana) untuk melihat
  konsistensi, bukan cuma total skor.
- Progress Mode Belajar berdampingan dengan akurasi: per topik tampilkan
  status sudah baca / belum baca materi lengkapnya (Fitur 10), supaya
  topik lemah yang belum pernah dibaca materinya terlihat jelas.

FITUR 5 — GAMIFIKASI RINGAN
- XP: +10 untuk jawaban TWK/TIU benar, +poin TKP yang didapat x2 untuk soal
  TKP. TIDAK ADA bonus XP berbasis target harian, karena aplikasi ini
  memang tidak memakai target harian.
- TIDAK ADA TARGET HARIAN: jangan buat pilihan jumlah soal per hari
  (misalnya 10 / 20 / 30 / 50 soal), jangan tampilkan progress ring
  target di atas feed, dan jangan beri peringatan "sudah cukup" atau
  "target selesai". Pengguna boleh mengerjakan 1 soal atau 500 soal
  dalam sehari — keduanya sah, feed tetap unlimited.
- Streak: hitung hari berurutan pengguna AKTIF belajar — satu hari
  dihitung aktif bila pengguna mengerjakan minimal 1 soal atau membaca
  1 materi pada hari itu, tanpa jumlah target apa pun. Streak tampil di
  header feed dengan ikon api dan angka hari.
- Level naik setiap 500 XP dengan nama level bertema ASN (misalnya Calon
  Pengabdi, Pengabdi Muda, dan seterusnya). Cukup 5 level di versi ini.
- Tidak ada leaderboard global di versi ini (belum ada backend). Sebagai
  gantinya tampilkan "rekor pribadi": skor tryout tertinggi, streak
  terpanjang, dan total soal dikerjakan.
- Pengingat jeda yang sehat: setelah 30 menit scroll tanpa henti, tampilkan
  kartu jeda yang menyarankan istirahat mata 5 menit. Kartu ini bisa dilewati,
  tidak mengunci aplikasi.

FITUR 6 — RASA APLIKASI ANDROID NATIVE (BUKAN SEKEDAR WEB)
Aplikasi ini dibuka hampir selalu dari HP Android, jadi manfaatkan interaksi
dan kemampuan khas Android sejauh yang bisa dicapai web/PWA. Jika satu
kemampuan butuh izin atau tidak didukung browser, tampilkan fallback yang
rapi — jangan sampai fitur mati diam-diam.

Gesture di feed dan kartu soal:
- Swipe atas/bawah: pindah soal (scroll-snap), dengan animasi mengikuti jari
  dan snap yang tegas seperti TikTok, bukan scroll halaman biasa.
- Double-tap pada kartu soal: simpan soal ke Tersimpan (bookmark), tampilkan
  animasi hati/bookmark besar di tengah kartu seperti double-tap like di
  Instagram. Double-tap sekali lagi membatalkan simpanan.
- Long-press (tekan tahan) pada kartu soal: buka menu aksi cepat — lihat
  pembahasan, simpan, bagikan soal, laporkan soal, dan "jangan tampilkan
  topik ini dulu".
- Long-press pada pilihan jawaban: tandai pilihan itu sebagai "eliminasi"
  (coret redup) untuk melatih teknik eliminasi, tanpa mengunci jawaban.
- Swipe kanan pada kartu yang sudah dijawab: lompat ke soal salah berikutnya
  yang harus diulang. Swipe kiri: tandai soal sebagai "sudah paham, jangan
  muncul lagi".
- Pull-to-refresh di posisi soal pertama: acak ulang dan muat susunan soal
  baru, dengan indikator putar khas Android dan getar pendek saat selesai.
- Pinch atau tombol ukuran teks pada soal: perbesar/perkecil huruf soal,
  tersimpan sebagai preferensi.

Haptic feedback (getar):
- Pakai Vibration API (navigator.vibrate) dengan pola berbeda: getar pendek
  halus (sekitar 15ms) saat jawaban TWK/TIU benar, getar ganda pendek saat
  salah, getar sedang saat poin TKP 5, dan getar perayaan singkat saat
  naik level atau streak bertambah.
- Semua getar WAJIB bisa dimatikan di Pengaturan, dan otomatis nonaktif jika
  perangkat/browser tidak mendukung — tanpa error, tanpa pesan mengganggu.

Notifikasi pengingat belajar:
- Minta izin notifikasi secara sopan: hanya setelah pengguna menyelesaikan
  sesi pertamanya, lewat dialog buatan sendiri yang menjelaskan gunanya,
  bukan prompt izin browser yang muncul tiba-tiba saat aplikasi dibuka.
- Pengingat harian di jam yang dipilih pengguna (default 19.30 waktu
  perangkat), isinya ajakan melanjutkan belajar tanpa menyebut sisa
  target atau jumlah soal yang "kurang" — tidak ada target harian di
  aplikasi ini. Contoh: "Streak kamu 6 hari. Yuk lanjut scroll soal
  hari ini." Jika pengguna sudah aktif belajar hari itu, pengingat ini
  tidak perlu dikirim.
- Pengingat penyelamat streak: jika sampai jam 21.00 pengguna belum
  aktif belajar sama sekali hari itu, kirim satu pengingat terakhir.
  Maksimal 2 notifikasi per hari, tidak boleh lebih — aplikasi belajar
  tidak boleh jadi spam.
- Notifikasi memakai service worker PWA. Jelaskan di kode dan di halaman
  Pengaturan dengan jujur: selama masih PWA murni, notifikasi terjadwal
  bersifat best-effort mengikuti izin dan kebijakan browser; penjadwalan
  yang dijamin tepat waktu baru tersedia jika nanti dibungkus TWA/native
  dengan notifikasi lokal. Jangan mengklaim sebaliknya di antarmuka.

Widget, share, dan jalan pintas:
- Sediakan halaman dan aset untuk widget home screen versi TWA/native
  (dibangun penuh nanti, disiapkan sekarang): widget "Soal Hari Ini" yang
  menampilkan satu soal berganti tiap hari dan widget mini streak
  (jumlah hari aktif berurutan, tanpa sisa target apa pun). Di versi PWA,
  sediakan dulu padanannya berupa app shortcut (long-press ikon aplikasi
  di home screen): "Latihan Cepat", "Lanjut Tryout", dan "Soal Tersimpan".
- Tombol bagikan di setiap kartu memakai Web Share API (navigator.share)
  agar membuka share sheet asli Android; isinya teks soal singkat + hasil
  skor pengguna + tautan aplikasi. Jika Web Share tidak tersedia, fallback
  menyalin teks ke clipboard.
- Deep link per soal: setiap soal punya tautan yang membuka aplikasi tepat
  di soal itu, supaya soal yang dibagikan teman bisa langsung dikerjakan.

Offline, install, dan perilaku seperti aplikasi native:
- Install ke home screen (PWA): manifest lengkap (nama ScrollSKD, nama
  pendek, ikon maskable beberapa ukuran, warna tema, tampilan standalone),
  tombol/banner "Install Aplikasi" buatan sendiri yang muncul setelah
  pengguna menyelesaikan 10 soal pertama — bukan banner bawaan yang
  mengganggu di detik pertama.
- Offline penuh untuk belajar: service worker meng-cache aplikasi dan
  SELURUH bank soal lokal, jadi feed, tryout, statistik, dan soal tersimpan
  tetap jalan tanpa internet (di pesawat, di daerah sinyal jelek). Tampilkan
  indikator kecil "Mode offline — progres tetap tersimpan" saat tidak ada
  koneksi. Semua progres memang hanya di localStorage, jadi tidak ada data
  yang hilang karena offline.
- Siapkan jalur TWA (Trusted Web Activity): struktur dan manifest dibuat
  agar aplikasi bisa dibungkus menjadi aplikasi Android (misalnya dengan
  Bubblewrap) dan diunggah ke Play Store tanpa menulis ulang. Tulis langkah
  singkatnya di README project.
- Perilaku native lain: splash screen mengikuti warna tema, status bar
  menyatu dengan tema aplikasi, tombol Back Android kembali ke layar
  sebelumnya di dalam aplikasi (bukan langsung keluar) selama masih ada
  riwayat navigasi, tidak ada overscroll putih yang merusak tampilan gelap,
  dan tidak ada zoom mendadak saat mengetik di kolom jawaban (ukuran huruf
  input minimal 16px).

FITUR 7 — VARIASI BENTUK INTERAKSI PER TIPE SOAL
Pilihan ganda A–E memang format ujian aslinya, tapi untuk LATIHAN jangan
semua soal diperlakukan sama. Variasikan bentuk interaksi mengikuti karakter
materinya, supaya tangan ikut belajar, bukan cuma menebak huruf. Aturan
kerasnya: variasi ini HANYA berlaku di feed dan mode latihan. Mode Tryout
(Fitur 3) tetap pilihan ganda murni persis CAT asli, tanpa kecuali.

Setiap soal di data punya kolom "tipeInteraksi". Jenis yang wajib didukung:
1. "pilihan-ganda" — format baku A–E, untuk mayoritas soal semua subtes.
2. "drag-urutkan" — seret potongan untuk mengurutkan dari atas ke bawah,
   lalu tombol Periksa. Contoh pemakaian:
   - TWK: mengurutkan sila-sila Pancasila, mengurutkan peristiwa sejarah
     kebangsaan secara kronologis.
   - TIU analitis: mengurutkan jadwal/prioritas dari syarat-syarat yang
     diberikan.
   - TKP: mengurutkan langkah tindakan dari yang paling tepat dilakukan
     pertama kali dalam sebuah skenario pelayanan.
3. "drag-pasangkan" — seret item di kolom kanan ke pasangannya di kolom
   kiri (di HP boleh fallback ketuk item kiri lalu ketuk pasangannya).
   Contoh pemakaian:
   - TWK: memasangkan pasal UUD NRI Tahun 1945 dengan isinya, memasangkan
     lambang sila dengan bunyi silanya.
   - TIU verbal: memasangkan premis dengan kesimpulan silogisme yang sah.
   - TIU figural: memasangkan gambar dengan pola transformasinya (rotasi,
     cermin, tambah elemen).
4. "drag-susun" — seret potongan menyusun satu jawaban utuh. Contoh:
   - TIU figural penalaran matriks: seret potongan gambar yang hilang ke
     sel kosong pada matriks 3x3.
   - TIU figural serial: seret gambar berikutnya ke ujung rangkaian pola.
   - TWK Bahasa Indonesia: menyusun kata acak menjadi kalimat efektif.
5. "isian-ketik" — pengguna MENGETIK jawaban singkat, bukan memilih.
   Contoh pemakaian:
   - TIU numerik berhitung dan deret angka: ketik angka hasil hitung atau
     angka berikutnya; keyboard yang muncul harus keyboard numerik.
   - TIU perbandingan kuantitatif: ketik simbol >, <, atau = lewat tiga
     tombol besar, bukan keyboard bebas.
   - TWK Bahasa Indonesia: ketik bentuk baku dari kata tidak baku yang
     ditampilkan.
   Pemeriksaan isian: toleransi spasi dan huruf besar/kecil, untuk angka
   terima format dengan atau tanpa titik pemisah ribuan. Jika jawaban
   hampir benar (beda satu karakter), tampilkan petunjuk "hampir — cek
   lagi" dan beri satu kesempatan mengulang sebelum jawaban dibuka.
6. "benar-salah-cepat" — kartu pernyataan melintas satu per satu, swipe
   kanan untuk Benar dan swipe kiri untuk Salah (atau tombol besar
   Benar/Salah). Untuk kilat TWK (pernyataan seputar empat konsensus
   kebangsaan) dan kilat TIU (kesimpulan silogisme sah atau tidak).
   Mode ini dihitung per 10 pernyataan dengan timer per pernyataan
   15 detik.

Aturan main variasi interaksi:
- Semua interaksi drag WAJIB punya fallback ketuk-untuk-memilih lalu
  ketuk tujuan, karena drag murni susah dipakai sebagian pengguna HP dan
  tidak aksesibel. Keduanya menghasilkan jawaban yang sama.
- Gunakan pointer events / library drag yang mendukung sentuh (misalnya
  dnd-kit), uji di layar HP sempit. Potongan yang diseret harus cukup besar
  untuk jempol (minimal 44px tinggi).
- Penilaian: drag-urutkan dan drag-pasangkan dinilai per posisi/item yang
  tepat (skor parsial ditampilkan, misalnya 3 dari 5 pasangan benar) lalu
  dikonversi ke skala 5 poin yang sama dengan sistem skor subtesnya. TKP
  tetap bergradasi — untuk drag-urutkan TKP, semakin dekat urutan pengguna
  dengan urutan terbaik, semakin tinggi poinnya (1–5).
- Setelah diperiksa, tampilkan susunan/jawaban yang benar berdampingan
  dengan jawaban pengguna, bukan cuma tulisan "salah", lalu pembahasan
  seperti biasa.
- Di feed, campur tipe interaksi secara wajar: dari setiap 10 soal, 6–7
  pilihan ganda, sisanya tersebar di tipe lain sesuai ketersediaan soal.
  Jangan memaksakan tipe drag/isian untuk materi yang tidak cocok.
- Soal isian dan drag tetap masuk statistik, antrean pengulangan soal
  salah, dan XP dengan aturan yang sama seperti soal pilihan ganda.

FITUR 8 — TERSIMPAN, REVIEW, DAN PENGATURAN
- Halaman Tersimpan: semua soal bookmark (termasuk dari double-tap), bisa
  dikerjakan ulang dalam feed khusus, bisa dihapus massal. Di tab
  terpisah tampilkan materi belajar yang di-bookmark / di-highlight
  dari Mode Belajar (Fitur 10).
- Mode Review: putar ulang hanya soal yang pernah salah / berpoin TKP
  di bawah 4, diurutkan dari yang paling sering salah.
- Halaman Pengaturan: jam pengingat notifikasi, nyala/mati
  getar, mode terang/gelap, ukuran huruf soal, pilihan konten dan algoritma
  (Fitur 9), tombol install aplikasi, tombol ekspor progres (unduh JSON),
  tombol impor progres, dan tombol reset semua data dengan konfirmasi.
  TIDAK ADA pengaturan target harian di halaman ini.
- Onboarding singkat 4 layar saat pertama dibuka: cara scroll, arti skor
  TKP yang bergradasi, memilih konten awal yang mau ditampilkan (Fitur 9),
  dan memilih jam pengingat belajar. Bisa dilewati — kalau dilewati, konten memakai
  campuran bawaan proporsional ujian asli.

FITUR 9 — PILIH KONTEN SENDIRI DAN ATUR ALGORITMA FEED
Prinsipnya meniru yang membuat orang betah di media sosial — feed terasa
"kok tahu banget maunya apa" — tapi kendalinya di tangan pengguna, bukan
kotak hitam. Pengguna memilih konten apa saja yang boleh tampil, dan
algoritma Fitur 2 hanya boleh menyusun urutan dari pilihan itu. Semua
pengaturan di fitur ini berlaku untuk feed dan mode latihan SAJA. Mode
Tryout (Fitur 3) tidak ikut berubah: tryout selalu 110 soal dengan
komposisi resmi, supaya simulasinya tetap jujur.

Panel "Atur Konten" (dari tombol di atas feed dan dari Pengaturan):
- Subtes: saklar nyala/mati untuk TWK, TIU, dan TKP. Minimal satu subtes
  harus menyala; kalau pengguna mematikan semuanya, tampilkan penjelasan
  dan jangan kosongkan feed diam-diam.
- Topik: daftar centang per subtes yang isinya PERSIS materi resmi 2026
  di bagian KISI-KISI (5 materi TWK, 10 sub-kemampuan TIU, 6 materi TKP).
  Setiap topik bisa dimatikan, dinyalakan, atau ditandai "fokus" —
  topik fokus muncul jauh lebih sering, topik mati tidak muncul sama
  sekali. Ada tombol "Semua topik" dan "Hanya yang lemah" (otomatis
  memilih topik dengan akurasi di bawah 60%).
- Tipe interaksi: saklar untuk tiap tipe di Fitur 7 (pilihan ganda,
  drag-urutkan, drag-pasangkan, drag-susun, isian ketik, benar-salah
  cepat), plus penggeser seberapa sering tipe non-pilihan-ganda muncul.
- Tingkat kesulitan: centang mudah / sedang / sulit / HOTS, plus mode
  "naik bertahap" yang memulai dari yang mudah dan naik mengikuti
  akurasi pengguna.
- Status soal: tampilkan semua, hanya yang belum pernah dikerjakan,
  hanya yang pernah salah, atau campuran dengan soal lama sebagai
  pengulangan.
- Campuran subtes: tiga penggeser persentase TWK / TIU / TKP yang
  totalnya selalu 100%. Jika campuran menjauh dari komposisi ujian asli
  (27/32/41), tampilkan pengingat halus satu baris bahwa ini latihan
  fokus, bukan simulasi — pengingat saja, jangan melarang.

Preset siap pakai (satu ketuk, langsung berlaku ke feed):
- "Campuran Ujian" — bawaan, proporsional komposisi asli, semua topik.
- "Kejar Passing Grade" — memperbanyak subtes/topik yang estimasinya
  masih di bawah passing grade 65/80/166.
- "Fokus Terlemah" — hanya tiga topik akurasi terendah pengguna.
- "Sprint Kilat" — hanya benar-salah-cepat dan isian ketik, kesulitan
  mudah–sedang, untuk sesi pendek.
- "Tantangan HOTS" — hanya soal sulit dan HOTS dari semua subtes.
- "Review Kesalahan" — hanya soal yang pernah salah / berpoin TKP
  di bawah 4.
- Pengguna bisa menyimpan pengaturannya sendiri sebagai preset bernama
  bebas (misalnya "Fokus TIU Numerik"), mengganti nama, dan menghapusnya.
  Preset tersimpan di localStorage bersama progres lain.

Kontrol langsung dari kartu soal (menyetir algoritma sambil scroll):
- Menu long-press (Fitur 6) ditambah tiga aksi: "Perbanyak seperti ini"
  (naikkan bobot topik + tipe interaksi soal ini), "Kurangi seperti ini"
  (turunkan bobotnya), dan "Jangan tampilkan topik ini dulu" (matikan
  topik ini 7 hari, bisa dibatalkan kapan saja di panel Atur Konten).
- Swipe kiri "sudah paham" di Fitur 6 ikut menurunkan bobot topik soal
  itu, bukan cuma menyembunyikan satu soal.
- Setiap perubahan dari kartu langsung terasa: susunan soal SETELAH kartu
  saat ini disusun ulang, tanpa mengulang dari awal dan tanpa melompat
  posisi scroll pengguna.

Kejujuran algoritma:
- Setiap kartu punya label alasan kecil yang bisa diketuk, contoh:
  "Muncul karena akurasi Deret Angka kamu 42%" atau "Pengulangan — soal
  ini pernah salah 2 hari lalu" atau "Topik fokus pilihanmu". Ketukan
  membukanya jadi penjelasan satu kalimat plus tombol cepat "Kurangi"
  dan "Matikan topik ini".
- Halaman Statistik menampilkan ringkasan "Kenapa feed-ku seperti ini":
  lima topik yang paling sering muncul minggu ini beserta alasannya.
- Tombol "Reset algoritma" di panel Atur Konten menghapus semua bobot
  hasil belajar dan pilihan per kartu, kembali ke campuran bawaan.
  Riwayat jawaban dan statistik TIDAK ikut terhapus.
- Jika pilihan pengguna membuat soal unik yang cocok tinggal sedikit,
  tampilkan peringatan jujur di panel dan di atas feed — "Pilihanmu
  menyisakan sedikit soal unik, feed akan lebih sering mengulang dan
  membuat varian" — dan tawarkan tombol "Longgarkan" yang menyalakan
  lagi topik terdekat. Feed tetap TIDAK BOLEH berhenti: lanjutkan
  dengan varian generator dan pengulangan berjarak dari pilihan yang
  masih menyala. Jangan pernah diam-diam menampilkan konten yang
  sudah dimatikan pengguna hanya karena stok menipis.

FITUR 10 — MODE BELAJAR: VERSI BACA MATERI YANG LENGKAP
Selain scroll soal, aplikasi WAJIB punya mode belajar untuk MEMBACA.
Banyak pengguna tidak bisa langsung mengerjakan soal sulit tanpa membaca
teorinya dulu, dan setelah salah mereka butuh penjelasan yang lebih panjang
dari pembahasan singkat untuk jawaban benar (maksimal 5 kalimat). Mode Belajar adalah perpustakaan materi di
dalam aplikasi — bukan tautan keluar, bukan ringkasan 60 detik, dan bukan
satu paragraf per topik. Semua materi tersimpan lokal sebagai file
Markdown/TypeScript di folder data/materi/ dan ikut ter-cache offline.

Struktur Mode Belajar:
- Halaman /belajar: daftar semua materi dikelompokkan per subtes (TWK,
  TIU, TKP), dengan status sudah dibaca / belum, estimasi menit baca,
  progress baca per subtes, dan kolom pencarian materi.
- Setiap topik resmi 2026 WAJIB punya satu materi baca tersendiri —
  total minimal 21 materi: 5 TWK + 10 sub-kemampuan TIU (verbal 3,
  numerik 4, figural 3) + 6 TKP. Tidak boleh ada topik yang hanya
  berupa judul tanpa isi, dan tidak boleh menggabungkan dua topik
  resmi menjadi satu materi supaya terlihat lengkap.
- Urutan belajar yang disarankan tampil di atas daftar: mulai dari
  topik terlemah pengguna (dari Statistik), lalu topik dengan bobot
  soal terbanyak. Pengguna tetap bebas memilih urutan sendiri.
- Di halaman Beranda dan Statistik, tombol "Belajar dulu" / "Baca
  materi ini" membuka topik terkait di Mode Belajar.

Isi WAJIB setiap materi baca (template yang sama untuk semua 21 materi):
1. Tujuan belajar: 2–3 kalimat — apa yang harus bisa dilakukan pengguna
   setelah membaca materi ini di ujian nanti.
2. Penjelasan inti yang LENGKAP: konsep, definisi, dan konteksnya
   ditulis sebagai bacaan utuh (target 800–1.500 kata per materi),
   dengan subjudul, bukan poin-poin lepas saja. Bahasa santai tapi
   akurat, contohnya dekat dengan kehidupan ASN dan warga sehari-hari.
3. Peta konsep / tabel ringkasan: satu tabel atau daftar terstruktur
   yang merangkum inti materi dalam sekali lihat (misalnya tabel sila
   dan lambangnya, tabel rumus, atau tabel pola jawaban TKP).
4. Rumus, pola, atau kerangka berpikir bila relevan: semua rumus TIU
   numerik, langkah silogisme, dan pola figural ditulis eksplisit,
   dengan contoh gambar SVG untuk pola figural.
5. Contoh soal yang dikerjakan langkah demi langkah: minimal 3 contoh
   per materi, dari mudah ke sulit/HOTS, masing-masing dengan jawaban,
   langkah pengerjaan, dan alasan kenapa pengecohnya salah.
6. Kesalahan umum dan jebakan: minimal 4 jebakan yang paling sering
   membuat peserta salah pada topik ini, plus cara menghindarinya.
7. Trik cepat dan kata kunci: cara menjawab lebih cepat tanpa
   mengorbankan ketelitian, dan kata kunci untuk mengingat polanya.
8. Latihan mini di akhir materi: 5 soal latihan khusus topik itu
   (memakai tipe interaksi Fitur 7 yang cocok), langsung bisa dikerjakan
   di halaman materi, dengan pembahasan — hasilnya masuk Statistik.
9. Rangkuman 1 menit + kartu ingat: penutup berupa rangkuman sangat
   pendek dan 3–5 kartu hafalan (flashcard bolak-balik) per materi
   untuk diulang cepat sebelum tryout.
10. Tautan lanjut: tombol "Latih topik ini di Feed" (membuka feed
    dengan filter topik itu) dan tautan ke materi terkait berikutnya.
11. Daftar sumber materi ini: lihat bagian SUMBER MATERI di bawah —
    wajib ada, ditampilkan di akhir materi, dan menjadi rujukan
    sitasi per bab.

SUMBER MATERI — MATERI TIDAK BOLEH ECEK-ECEK DAN HARUS BERSUMBER:
- Materi yang "lengkap" di sini bukan cuma panjang. Setiap materi
  WAJIB disusun dari sumber resmi/primer yang bisa dilacak, BUKAN
  parafrase dari blog bimbel, rangkuman anonim, atau ingatan model.
  Blog, video, dan rangkuman bimbel hanya boleh jadi inspirasi urutan
  penyajian — TIDAK BOLEH jadi sumber isi, dan tidak boleh dicantumkan
  sebagai sumber utama.
- Sumber acuan per kelompok materi (pakai dokumen aslinya, sebutkan
  nomor/tahunnya secara persis di daftar sumber):
  * Semua subtes: KepmenPANRB Nomor 674 Tahun 2026 untuk cakupan dan
    istilah materi — materi tidak boleh mengajarkan topik di luar itu.
  * TWK Empat Konsensus & Nasionalisme/Bela Negara: naskah UUD NRI
    Tahun 1945 (teks resmi), Pancasila dan lambang negara, UU Nomor
    3 Tahun 2002 tentang Pertahanan Negara untuk bela negara, dan
    bahan resmi BPIP / Kemhan bila dipakai.
  * TWK Integritas & TKP: UU Nomor 20 Tahun 2023 tentang ASN (nilai
    dasar, kode etik dan kode perilaku ASN BerAKHLAK), UU Nomor 25
    Tahun 2009 tentang Pelayanan Publik untuk pelayanan publik, dan
    peraturan KPK tentang gratifikasi untuk bagian gratifikasi.
  * TWK Bahasa Indonesia: PUEBI (Pedoman Umum Ejaan Bahasa Indonesia,
    Badan Pengembangan dan Pembinaan Bahasa) dan KBBI — setiap klaim
    kata baku / ejaan WAJIB cocok dengan PUEBI dan KBBI, bukan kebiasaan.
  * TIU: kaidah logika, matematika, dan pola figural ditulis dari
    prinsipnya (premis-kesimpulan, rumus, aturan transformasi) dan
    setiap rumus/contoh WAJIB diverifikasi dengan mengerjakannya —
    tidak ada rumus atau kunci contoh yang "kira-kira".
- Cara mencantumkan: setiap materi punya daftar sumber di akhirnya
  (judul dokumen/buku, lembaga penerbit, nomor dan tahun bila itu
  peraturan, dan tautan resmi bila ada — JANGAN mengarang tautan;
  kalau tidak yakin tautannya, tulis judul + lembaganya saja). Bab
  yang memuat klaim kunci (bunyi pasal, definisi resmi, rumus, daftar
  kata baku) memberi sitasi kecil di akhir bab itu, misalnya
  "(Sumber: UUD NRI 1945, Pasal 28E)" atau "(Sumber: PUEBI, Bab II)".
- Kejujuran sumber: jika satu bagian materi adalah penyederhanaan
  atau contoh karangan sendiri (studi kasus, skenario TKP, contoh
  soal), tandai sebagai contoh/simulasi — jangan menyajikannya
  seolah kutipan resmi. Tidak boleh ada pasal, angka, atau definisi
  "resmi" yang tidak ada di sumber yang dicantumkan.

Kelengkapan isi per subtes — tidak boleh dikurangi:
- TWK Nasionalisme & Bela Negara: sejarah dan makna, nilai dasar,
  contoh sikap ASN, perbedaan keduanya, studi kasus dilema di tempat
  kerja dan pelayanan publik.
- TWK Integritas: nilai anti-korupsi, gratifikasi, konflik kepentingan,
  kode etik ASN, contoh keputusan berintegritas vs pelanggaran.
- TWK Empat Konsensus Kebangsaan: Pancasila sila per sila + butir dan
  lambang, UUD NRI 1945 pasal-pasal yang sering keluar (hak warga,
  lembaga negara, pemerintahan daerah), NKRI dan otonomi, Bhinneka
  Tunggal Ika dan keberagaman — lengkap dengan tabel pasal.
- TWK Bahasa Indonesia: ejaan dan kata baku (PUEBI/EYD), kalimat
  efektif, paragraf dan ide pokok, sinonim dalam konteks bacaan,
  perbaikan kalimat — dengan daftar kata baku yang sering diujikan.
- TIU Verbal: silogisme (premis mayor/minor, kesimpulan sah/tidak),
  penalaran induktif (pola hubungan kata dan konsep dari contoh),
  analitis (syarat, urutan, jadwal, kemungkinan) — dengan langkah
  menggambar/menuliskan premis, bukan cuma hafalan.
- TIU Numerik: berhitung cepat (persen, pecahan, perbandingan, rata-
  rata, kecepatan-jarak-waktu, untung-rugi, diskon, bunga sederhana),
  deret angka (semua pola: tambah tetap, kali, dua lapis, selang-seling,
  kuadrat, gabungan), perbandingan kuantitatif, soal cerita multi-
  langkah — SEMUA rumus ditulis, diberi contoh hitung, dan trik
  estimasi untuk menghemat waktu.
- TIU Figural: serial (urutan pola), analogi gambar, penalaran matriks
  3x3 — dijelaskan per jenis transformasi: rotasi, refleksi/cermin,
  tambah/kurang elemen, perubahan warna/arsir, pergeseran posisi,
  gabungan dua aturan sekaligus. Wajib ada gambar SVG contoh.
- TKP (keenam materi): untuk setiap materi jelaskan pola pikir jawaban
  bernilai 5 vs 1 — prinsip pelayanan prima, kerja tim dan jejaring,
  toleransi sosial budaya, adaptasi teknologi, profesionalisme dan
  tanggung jawab, serta penolakan radikalisme — dengan perbandingan
  contoh jawaban satu skenario yang sama di semua tingkat poinnya.
  TKP tidak diajarkan sebagai hafalan, tapi sebagai kerangka memilih
  tindakan paling proaktif, solutif, dan sesuai aturan.

Pengalaman membaca:
- Tipografi khusus baca panjang: huruf nyaman, lebar baris terbatas,
  jarak baris lega, daftar isi materi yang bisa dilompat, indikator
  progress baca saat scroll, dan tombol ukuran huruf (sama seperti
  preferensi soal).
- Mode fokus baca: sembunyikan navigasi saat membaca, tampilkan lagi
  saat scroll ke atas. Ada tombol tandai selesai, simpan/bookmark
  materi, dan sorot (highlight) kalimat penting yang tersimpan lokal.
- Setelah materi ditandai selesai, buka rekomendasi latihan topik itu;
  progress baca tampil di Statistik berdampingan dengan akurasi soal,
  supaya terlihat hubungan "sudah baca tapi masih lemah" vs "belum baca".
- Jika pengguna salah pada satu topik 3 kali, feed dan hasil tryout
  WAJIB menyarankan membaca materi topik itu dulu (tautan langsung ke
  bagian materi yang relevan), bukan hanya menyuruh mengulang soal.
- Semua materi bisa dibaca offline penuh dan bisa dicari dari
  pencarian di /belajar (judul, subjudul, dan kata kunci).

KISI-KISI RESMI 2026 — SATU-SATUNYA ACUAN MATERI
Dasar: KepmenPANRB Nomor 674 Tahun 2026. Komposisi ujian: 110 soal,
100 menit, skor maksimal total 550.

TWK — 30 soal, maksimal 150, passing grade 65. Benar 5, salah/kosong 0.
Materi HANYA lima ini:
1. Nasionalisme
2. Integritas
3. Bela negara
4. Empat konsensus kebangsaan: Pancasila, UUD NRI Tahun 1945, NKRI,
   Bhinneka Tunggal Ika
5. Bahasa Indonesia: pengetahuan kebahasaan, penggunaan bahasa Indonesia
   yang tepat, pemahaman informasi tertulis
CATATAN: istilahnya "empat konsensus kebangsaan", BUKAN "pilar negara",
dan "Bahasa Indonesia", BUKAN "bahasa negara" — keduanya istilah 2024.

TIU — 35 soal, maksimal 175, passing grade 80. Benar 5, salah/kosong 0.
- Verbal: silogisme, penalaran induktif, analitis
- Numerik: berhitung, deret angka, perbandingan kuantitatif, soal cerita
- Figural: serial, analogi, penalaran matriks
CATATAN: penalaran induktif menggantikan penyebutan analogi kata, dan
penalaran matriks menggantikan ketidaksamaan gambar dari kisi-kisi 2024.
Jangan membuat topik bernama "analogi kata" atau "ketidaksamaan gambar".

TKP — 45 soal, maksimal 225, passing grade 166. Setiap pilihan bergradasi
1–5 poin, kosong 0. Materi HANYA enam ini:
1. Pelayanan publik
2. Jejaring kerja
3. Sosial budaya
4. Adaptasi terhadap perkembangan teknologi informasi dan komunikasi
5. Profesionalisme
6. Anti radikalisme
CATATAN: materi ke-4 istilahnya "adaptasi terhadap perkembangan teknologi
informasi dan komunikasi", bukan sekadar "teknologi informasi dan
komunikasi" seperti 2024.

MODEL DATA SOAL
Satu tipe TypeScript "Question" dengan kolom minimal:
- id (string unik), subtes ("TWK" | "TIU" | "TKP"), topik (harus persis
  salah satu materi resmi 2026 di atas), subtopik (string bebas)
- tipeInteraksi: "pilihan-ganda" | "drag-urutkan" | "drag-pasangkan" |
  "drag-susun" | "isian-ketik" | "benar-salah-cepat"
- kesulitan: "mudah" | "sedang" | "sulit" | "HOTS"
- pertanyaan (string; untuk figural sertakan juga deskripsi komponen SVG
  yang harus digambar)
- Untuk pilihan ganda: opsi A–E. Untuk TWK/TIU: kunciJawaban (satu huruf).
  Untuk TKP: skorOpsi berupa array 5 angka berisi permutasi 1–5 sesuai
  urutan opsi A–E (bukan selalu urutan menurun — acak posisinya).
- Untuk drag-urutkan: potongan-potongan + urutanBenar. Untuk
  drag-pasangkan: pasangan kiri-kanan. Untuk drag-susun: potongan +
  susunanBenar (+ selTarget untuk matriks figural). Untuk isian-ketik:
  jawabanDiterima (array string/angka yang dianggap benar) + jenisKeyboard
  ("numerik" | "teks" | "simbol"). Untuk benar-salah-cepat: pernyataan +
  nilaiBenar (boolean).
- pembahasan (HANYA untuk jawaban benar / TKP berpoin 5: maksimal
  5 kalimat, bahasa santai tapi akurat), trik (satu baris kata kunci),
  dan estimasiDetik (perkiraan waktu pengerjaan ideal soal ini).
- pembahasanSalah (wajib untuk semua soal): { kenapaBisaSalah:
  penjelasan kesalahan berpikir yang paling umum pada soal ini,
  kenapaJawabanBenarTepat, kenapaPengecohTerdekatSalah, trik } —
  pembahasan DETAIL terstruktur 4 bagian, TIDAK dibatasi 5 kalimat,
  dipakai bottom sheet saat pengguna salah / berpoin TKP di bawah 5.
- materiId dan babMateriId (WAJIB, tidak boleh kosong): id materi
  Mode Belajar dan id bab di dalam materi itu yang menjelaskan konsep
  soal ini — inilah target tombol "Baca bagian ini" di pembahasan.
  Satu soal menunjuk SATU bab utama; bila konsepnya lintas bab, bab
  kedua boleh dicantumkan sebagai babMateriIdKedua.
Validasi data saat build: script/test sederhana yang gagal jika ada soal
dengan topik di luar daftar resmi 2026, soal TKP yang skorOpsi-nya bukan
permutasi 1–5, soal pilihan ganda tanpa tepat satu kunci jawaban, soal
tanpa pembahasanSalah, atau soal yang materiId / babMateriId-nya tidak
menunjuk materi dan bab yang benar-benar ada di data materi.

MODEL DATA MATERI BELAJAR
Satu tipe TypeScript "LearningMaterial" dengan kolom minimal:
- id, subtes, topik (persis materi resmi 2026), judul, estimasiMenitBaca
- tujuanBelajar (string), isiBab: array bab { id (unik, stabil, jadi
  jangkar tautan /belajar/[topik]#bab-[id] dari pembahasan soal),
  subjudul, kontenMarkdown, tabelRingkasan?, rumusAtauPola?, contohSvg?,
  sitasiBab? }
- contohTerpandu: minimal 3 contoh { soal, langkahPengerjaan, jawaban,
  alasanPengecohSalah }
- jebakanUmum (minimal 4), trikCepat (array string), rangkumanSatuMenit
- kartuIngat: 3–5 kartu { depan, belakang }
- latihanMiniIds: id 5 soal latihan topik itu dari bank soal
- topikTerkaitBerikutnya (id materi lanjutan yang disarankan)
- sumber (WAJIB, minimal 2 entri, minimal 1 di antaranya sumber primer/
  resmi): array { judul, lembagaPenerbit, nomorDanTahun (bila peraturan),
  tautanResmi (opsional — kosongkan bila tidak yakin, JANGAN mengarang
  tautan), dipakaiDiBab (array id bab yang mengacu ke sumber ini) }.
  Setiap bab di isiBab boleh punya kolom sitasiBab (string pendek,
  misalnya "UUD NRI 1945, Pasal 28E") yang dirender kecil di akhir bab.
Validasi materi saat build: gagal jika jumlah materi kurang dari 21,
ada topik resmi tanpa materi, ada materi tanpa contoh terpandu /
jebakan / latihan mini, estimasi isi inti di bawah 800 kata, materi
tanpa kolom sumber, sumber kurang dari 2 entri, atau tidak ada satu pun
sumber primer/resmi di daftar sumber materi itu.

BANK SOAL — BANYAK, MACAM-MACAM, DAN SULIT (WAJIB)
Soal adalah isi utama aplikasi ini. TIDAK ADA TARGET JUMLAH untuk
feed: feed scroll bersifat UNLIMITED, jadi bank soal jangan dirancang
sebagai tumpukan tetap yang "selesai" setelah sekian soal. Rancang
sebagai persediaan yang terus berputar dan bertambah:
- Sediakan bank awal yang besar sebagai modal — ratusan soal ORIGINAL
  karangan sendiri yang tersebar proporsional mengikuti komposisi
  ujian (kira-kira 27% TWK, 32% TIU, 41% TKP) — lalu buat feed tidak
  pernah kehabisan lewat tiga cara: (1) generator soal prosedural untuk
  yang memang bisa digenerate (TIU numerik: deret, berhitung, soal
  cerita dengan angka dan konteks yang divariasikan secara logis;
  TIU figural: pola SVG dari aturan transformasi), (2) varian soal
  TWK/TKP dari templat skenario yang berbeda konteks, tokoh, dan
  dilemanya — bukan sekadar ganti nama, dan (3) pengulangan terjadwal
  soal yang pernah salah atau berpoin rendah. Pengguna yang scroll
  50 soal maupun 500 soal dalam sehari sama-sama harus tetap dapat
  soal berikutnya.
- Angka tetap HANYA berlaku untuk Tryout (Fitur 3): 110 soal per
  tryout, diambil ACAK dari bank ini tiap sesi. Karena itu bank awal
  harus cukup dalam supaya beberapa tryout berturutan tidak terasa
  mengulang set yang sama — semakin besar banknya semakin baik, tapi
  jangan menuliskan atau menampilkan angka bank sebagai "target yang
  harus diselesaikan pengguna". Di README cukup tulis jujur berapa
  soal yang sudah jadi saat ini.
- Setiap materi resmi wajib terwakili secara proporsional dan dalam:
  tiap materi TWK, tiap sub-kemampuan TIU (verbal 3 jenis, numerik
  4 jenis, figural 3 jenis), dan tiap materi TKP punya jatah soal
  yang layak dan terus bisa ditambah. Di dalam satu materi, sebar
  lagi ke subtopik berbeda — jangan soal-soal yang isinya sama hanya
  diganti angka atau nama.
- Dari total soal, minimal 25% memakai tipe interaksi selain pilihan
  ganda, tersebar mengikuti contoh pemetaan di Fitur 7 (drag untuk
  urutan/pasangan/figural matriks, isian ketik untuk numerik dan kata
  baku, benar-salah-cepat untuk pernyataan kilat). Pilihan ganda tetap
  mayoritas karena itulah format ujian aslinya.
- Komposisi kesulitan per subtes WAJIB condong sulit: kira-kira
  15% mudah, 30% sedang, 35% sulit, 20% HOTS. Soal mudah hanya untuk
  pemanasan dan membangun kepercayaan diri di awal sesi — mayoritas
  latihan harus terasa menantang, setara atau di atas tingkat kesulitan
  ujian asli, supaya pengguna tidak kaget saat CAT sesungguhnya.
- Apa arti MACAM-MACAM (variasi wajib, bukan sekadar ganti topik):
  * TWK: hafalan pasal/fakta, pemahaman konsep, studi kasus sikap ASN,
    analisis pernyataan, bacaan pendek lalu simpulan, urutan sejarah,
    dan dilema integritas/bela negara di tempat kerja.
  * TIU verbal: silogisme 2 dan 3 premis, silogisme dengan negasi,
    penalaran induktif dari pola kata/konsep, analitis penempatan
    jadwal-orang-tempat dengan 4–6 syarat sekaligus.
  * TIU numerik: hitung langsung, deret satu lapis dan dua lapis,
    deret selang-seling dan gabungan operasi, perbandingan kuantitatif
    yang jawabannya bisa "tidak dapat ditentukan", soal cerita
    multi-langkah (gabung persen + perbandingan + kecepatan, dll).
  * TIU figural: serial, analogi, dan matriks 3x3 — dengan transformasi
    tunggal maupun dua aturan berjalan bersamaan (misal rotasi +
    tambah elemen), termasuk pengecoh yang hanya beda satu elemen.
  * TKP: skenario loket/pelayanan, warga marah atau difabel, konflik
    dan rekan pasif, atasan memberi perintah bermasalah, sistem/TIK
    error saat pelayanan ramai, perbedaan budaya, godaan gratifikasi,
    dan konten radikal di grup kerja — panjang dan pendek, sebagai
    pelayan, rekan, maupun atasan.
  * Panjang bacaan bervariasi: soal kilat satu kalimat sampai wacana
    150–250 kata untuk Bahasa Indonesia dan analitis.
- Apa arti SULIT (kriteria soal sulit dan HOTS — terapkan, jangan
  hanya memberi label "sulit" pada soal mudah):
  * Butuh 2–4 langkah berpikir, bukan satu langkah ingat/hitung.
  * Pengecoh sangat mirip jawaban benar (beda satu kata, satu angka
    hasil langkah tengah, atau satu elemen gambar) — pengecoh diambil
    dari kesalahan yang memang sering dilakukan peserta.
  * Menggabungkan dua konsep/subtopik dalam satu soal, atau memberi
    informasi berlebih yang harus disaring dulu.
  * Untuk TIU: angka dan syarat tidak dibuat "cantik" — hasil antara
    tidak bulat, deret tidak monoton, kesimpulan tidak selalu sah.
  * Untuk TWK: bukan hanya "apa bunyi sila ke-3", tapi penerapan nilai
    pada kasus, membedakan pasal yang mirip, dan pernyataan majemuk
    benar/salah.
  * Untuk TKP: kelima pilihan terlihat baik sekilas; perbedaan nilai
    5 vs 4 vs 3 terletak pada tingkat proaktif, kepatuhan aturan, dan
    dampak ke warga — bukan pilihan jahat yang jelas salah.
  * Estimasi waktu soal sulit/HOTS 60–120 detik; soal mudah 20–40 detik.
    Isi kolom estimasiDetik sesuai tingkat kesulitannya.
- Apa arti MENARIK dan HOTS YANG TIDAK MEMBOSANKAN (wajib — soal sulit
  yang membosankan sama buruknya dengan soal mudah):
  * HOTS = menuntut ANALISIS, evaluasi, dan penarikan kesimpulan dari
    bahan yang baru dilihat pengguna (kasus, tabel/data pendek, kutipan,
    rangkaian gambar, dilema dua nilai yang sama-sama baik). HOTS BUKAN
    hafalan yang dibuat rumit, BUKAN soal hitung yang angkanya dibuat
    besar, dan BUKAN kalimat soal yang dibuat panjang berbelit-belit.
    Jika pengguna bisa menjawab hanya dengan mengingat satu fakta atau
    satu rumus tanpa mengolah stimulusnya, soal itu BUKAN HOTS — jangan
    beri label HOTS.
  * Setiap soal sulit/HOTS membuka dengan stimulus yang terasa hidup:
    situasi kerja ASN yang konkret (nama unit, warga, kendala nyata),
    data yang harus dibaca, pernyataan yang harus ditimbang, atau kasus
    yang ujungnya belum jelas. Variasikan pembuka dan konteksnya —
    pelayanan kelurahan/desa, sekolah, puskesmas, kantor pajak, proyek
    desa, layanan daring, sampai urusan warga sehari-hari — jangan
    20 soal berturut-turut membuka dengan pola kalimat yang sama.
  * Larangan template monoton: dalam satu topik, tidak boleh lebih dari
    3 soal memakai kerangka kalimat/stimulus yang sama hanya diganti
    nama, angka, atau tempat. Periksa ini saat menyusun bank soal.
  * Beri "hook" yang jujur di soal cerita: konflik, tenggat, pilihan
    yang sama-sama berat, atau akibat yang terasa — tanpa clickbait,
    tanpa cerita bertele-tele yang tidak dipakai untuk menjawab. Semua
    detail di stimulus harus berguna atau sengaja jadi informasi
    berlebih yang harus disaring (dan itu bagian dari kesulitannya).
  * Bahasa soal santai-jelas untuk stimulus, tetap baku untuk istilah
    resmi. Humor hanya boleh tipis di konteks cerita, tidak pernah di
    kunci jawaban, pembahasan, atau materi resmi.
- Setiap soal lengkap dengan pembahasan dan trik. Soal TKP berbentuk
  skenario kerja ASN yang konkret (pelayanan di loket, konflik tim,
  warga marah, sistem error, dan sejenisnya), bukan pertanyaan hafalan.
- DILARANG menyalin soal ujian tahun sebelumnya, soal bocoran, atau soal
  dari buku/bimbel yang beredar. Semua soal harus parafrase dan karangan
  baru yang hanya mengikuti kisi-kisi materinya.
- Untuk figural, hasilkan soal dari pola yang bisa digambar SVG secara
  programatis (rotasi, refleksi, penambahan elemen, pergantian isi sel
  matriks) supaya jawabannya pasti benar secara logika pola.

STRUKTUR HALAMAN
- / — feed scroll soal (Fitur 1, 2, 6, 7, 9)
- /belajar — daftar materi baca lengkap per subtes/topik (Fitur 10)
- /belajar/[topik] — baca satu materi lengkap + latihan mini (Fitur 10)
- /tryout — daftar & jalannya tryout + hasil (Fitur 3)
- /statistik — statistik dan target passing grade (Fitur 4, 9, 10)
- /tersimpan — bookmark soal + bookmark materi + mode review (Fitur 8, 10)
- /pengaturan — pengaturan, notifikasi, install, ekspor/impor (Fitur 6, 8)
- Panel "Atur Konten" (Fitur 9) berupa bottom sheet dari feed dan
  halaman penuh dari Pengaturan — satu komponen yang sama, bukan dua
  versi yang bisa berbeda isi.
- Bottom navigation tampil di semua halaman kecuali saat tryout berjalan.

KRITERIA SELESAI — aplikasi dianggap jadi hanya jika semua ini lolos:
1. Feed bisa di-scroll snap satu soal per layar di HP Android (Chrome)
   dan di desktop, tanpa scroll ganda yang bentrok.
2. Menjawab TWK/TIU menampilkan benar/salah dan +5/+0; menjawab TKP
   menampilkan poin 1–5 dan urutan poin semua opsi, tanpa kata "salah".
3. Double-tap menyimpan soal, long-press membuka menu aksi, pull-to-refresh
   mengacak soal baru, dan getar jalan sesuai pola — semuanya bisa
   dimatikan/diverifikasi di Pengaturan.
4. Sedikitnya satu soal dari tiap tipe interaksi di Fitur 7 bisa dikerjakan
   end-to-end di HP, termasuk fallback ketuk untuk semua drag.
5. Tryout berjalan 110 soal (atau mode bank terbatas dengan catatan jujur),
   timer 100 menit, dan hasil membandingkan skor ke passing grade 65/80/166.
6. Statistik per topik hanya memakai nama materi resmi 2026; tidak ada
   topik "pilar negara", "analogi kata", atau "ketidaksamaan gambar"
   di mana pun di aplikasi.
7. Aplikasi bisa di-install ke home screen, dibuka kembali dalam keadaan
   offline penuh, dan seluruh progres terakhir masih utuh.
8. Share soal membuka share sheet / menyalin teks, dan deep link soal
   membuka aplikasi tepat di soal yang dibagikan.
9. Tidak ada error TypeScript, tidak ada error console saat alur utama
   dijalankan, dan README berisi cara menjalankan project + langkah
   membungkusnya menjadi TWA.
10. Pilihan konten benar-benar dipatuhi: mematikan satu subtes, satu
   topik, atau satu tipe interaksi membuat konten itu tidak muncul lagi
   di feed berikutnya; preset bawaan dan preset buatan pengguna bisa
   disimpan dan dipakai ulang; label alasan tampil di kartu; dan mode
   Tryout tetap 110 soal berkomposisi resmi apa pun pilihan feed-nya.
11. Feed benar-benar unlimited dan tanpa target harian: scroll panjang
   (uji minimal 100 soal dalam satu sesi) tidak pernah mentok, tidak
   menampilkan layar "habis/selesai", dan tidak ada target harian,
   progress ring target, atau bonus berbasis jumlah soal per hari
   di mana pun di aplikasi. Streak hanya menghitung hari aktif belajar.
   Bank soal bisa diverifikasi dari file data per subtes, per topik,
   per tipe interaksi, dan per tingkat kesulitan (bukan hanya tertulis
   di README); distribusi kesulitan condong sulit (sulit + HOTS
   minimal 50%), dan tidak ada dua soal yang isinya sama hanya diganti
   nama/angka secara sepele dalam satu topik.
12. Tryout benar-benar acak: dua tryout yang dimulai berturutan
   menyajikan set soal, urutan soal, dan posisi pilihan yang berbeda,
   tetap tepat 110 soal berkomposisi resmi (30/35/45), tanpa soal
   ganda di dalam satu tryout, dan seed/id soalnya tersimpan di
   riwayat.
13. Mode Belajar lengkap: ada 21 materi baca (5 TWK + 10 TIU + 6 TKP),
   setiap materi memuat tujuan, penjelasan inti lengkap, tabel/rumus/
   pola, minimal 3 contoh terpandu, minimal 4 jebakan, trik, rangkuman,
   kartu ingat, dan latihan mini 5 soal; semua bisa dibaca offline,
   ditandai selesai, dan tombol "Latih topik ini" dari materi membuka
   feed dengan filter topik yang benar.
14. Pembahasan salah benar-benar menolong dan menaut ke materi: jawab
   salah satu soal TWK/TIU dan satu soal TKP di bawah poin 5 — bottom
   sheet harus menjelaskan kenapa jawaban itu salah/belum maksimal,
   kenapa jawaban terbaik yang tepat, dan menampilkan blok "Baca di
   materi" berisi nama materi + babnya. Ketuk "Baca bagian ini":
   aplikasi harus membuka Mode Belajar tepat di bab itu (bukan halaman
   daftar materi, bukan bagian atas materi), dan bab yang dituju memang
   menjelaskan konsep soal tersebut. Berlaku juga dari pembahasan
   hasil Tryout dan Mode Review. Tidak ada soal di bank yang
   materiId / babMateriId-nya kosong atau menunjuk bab yang tidak ada.
15. Materi bersumber dan bisa dilacak: setiap dari 21 materi menampilkan
   daftar sumber di akhirnya dengan minimal 2 sumber dan minimal 1
   sumber primer/resmi (peraturan, naskah UUD, PUEBI/KBBI, atau dokumen
   lembaga resmi), bab-bab berklaim kunci punya sitasi, dan tidak ada
   materi yang sumber utamanya blog/video/rangkuman bimbel. Klaim pasal,
   definisi resmi, dan kata baku yang dicek acak harus cocok dengan
   sumber yang dicantumkan.
16. Soal menarik dan HOTS-nya hidup: kerjakan 20 soal acak bertanda
   sulit/HOTS — mayoritas harus menuntut pengolahan stimulus (kasus,
   data, pola, dilema), bukan hafalan rumit atau hitungan besar saja;
   dalam satu topik tidak ada lebih dari 3 soal berkerangka kalimat
   sama, dan konteks ceritanya bervariasi. Jika kebanyakan terasa
   template dan membosankan, bank soalnya belum lolos.

Mulai dari struktur data, materi belajar, dan bank soal, lalu feed,
lalu fitur lainnya.
Di setiap tahap, jalankan dan periksa sendiri sebelum lanjut.
```

## Checklist setelah generate — periksa sebelum dipakai belajar

Hasil generate AI hampir selalu meleset di detail kecil. Periksa daftar ini satu per satu di HP, bukan cuma di preview desktop:

- Feed berhenti pas satu soal per layar, tidak ada soal yang terpotong di tengah saat scroll berhenti.
- Skor TKP tampil sebagai poin 1–5. Kalau ada kata "jawaban salah" di soal TKP, itu salah bangun — minta perbaiki.
- Nama topik di filter dan statistik persis memakai istilah 2026: "empat konsensus kebangsaan", "penalaran induktif", "penalaran matriks", "adaptasi terhadap perkembangan teknologi informasi dan komunikasi". Kalau muncul "pilar negara", "analogi kata", atau "ketidaksamaan gambar", berarti yang dipakai masih kisi-kisi 2024.
- Tryout berisi 110 soal dengan timer 100 menit, dan hasil akhirnya membandingkan skor ke 65 / 80 / 166. Mulai dua tryout berturutan — set soal, urutannya, dan posisi pilihan jawabannya harus berbeda; kalau sama persis, pengacakannya belum jalan.
- Scroll feed jauh-jauh (100 soal lebih dalam satu sesi). Feed tidak boleh mentok, tidak boleh muncul layar "habis" atau "target selesai", dan tidak boleh ada target harian, pilihan 10/20/30/50 soal per hari, atau progress ring target di mana pun.
- Double-tap menyimpan soal, tekan tahan membuka menu aksi, tarik ke bawah di soal pertama mengacak susunan baru, dan HP bergetar pendek saat menjawab — semua bisa dimatikan dari Pengaturan.
- Minimal satu soal drag-urutkan, satu drag-pasangkan, satu drag-susun figural, dan satu isian ketik angka bisa diselesaikan dengan jempol. Coba juga cara ketuk-ketuknya, bukan cuma drag.
- Matikan internet, tutup aplikasi, buka lagi dari ikon di home screen. Feed dan progres terakhir harus tetap ada. Itu bukti offline dan install PWA-nya benar-benar jalan.
- Bagikan satu soal ke WhatsApp. Tautan di pesan itu, saat dibuka, harus mendarat tepat di soal yang sama.
- Notifikasi pengingat muncul di jam yang dipilih, isinya tidak menyebut sisa target atau jumlah soal yang "kurang", dan tidak dikirim lagi kalau kamu sudah aktif belajar hari itu. Kalau sehari muncul lebih dari dua kali, minta dibetulkan.
- Buka panel Atur Konten, matikan satu topik, lalu scroll 20 soal. Topik itu tidak boleh muncul satu kali pun. Nyalakan lagi dan tandai sebagai fokus — dalam 20 soal berikutnya dia harus terasa jauh lebih sering muncul.
- Simpan preset buatan sendiri, tutup aplikasi, buka lagi. Preset dan pilihan konten harus masih persis seperti terakhir diatur.
- Ketuk label alasan di satu kartu. Penjelasannya harus masuk akal dan menyebut data nyata (akurasi topik itu, riwayat salah, atau topik fokus pilihanmu), bukan kalimat umum.
- Setelah mengatur feed jadi satu subtes saja, buka Tryout. Tryout harus tetap menawarkan simulasi berkomposisi resmi 110 soal — pilihan feed tidak boleh mengotori simulasi.
- Hitung bank soalnya, jangan percaya klaim di README. Buka file data soal: bank awal harus besar (ratusan soal), tiap topik resmi terwakili dalam, dan soal sulit + HOTS harus terasa mayoritas. Tidak ada angka target yang harus "diselesaikan" di feed — yang diperiksa adalah feed-nya tidak kehabisan soal, bukan totalnya pas di satu angka. Kerjakan 20 soal acak bertanda sulit/HOTS — kalau kebanyakan bisa dijawab dalam satu langkah ingat/hitung atau pengecohnya jelas-jelas salah, label sulitnya bohong, minta dibuat ulang.
- Cek variasinya dengan scroll 30 soal: harus ketemu lebih dari sekadar pilihan ganda hafalan — ada deret dua lapis, silogisme 3 premis, matriks dengan dua aturan, soal cerita multi-langkah, TKP dengan semua pilihan terlihat baik, plus tipe drag/isian/benar-salah. Kalau 30 soal terasa satu pola berulang, bank soalnya belum macam-macam.
- Buka menu Belajar dan hitung materinya: harus ada 21 materi (5 TWK, 10 TIU, 6 TKP). Buka tiga secara acak — satu TWK, satu TIU numerik/figural, satu TKP. Masing-masing harus punya penjelasan panjang yang bisa dibaca, tabel/rumus/pola, contoh yang dikerjakan langkah demi langkah, bagian jebakan, rangkuman, kartu ingat, dan latihan mini 5 soal di akhir. Kalau satu materi cuma sehalaman ringkas atau cuma poin-poin, itu belum lengkap — minta dilengkapi per template Fitur 10.
- Dari satu materi, ketuk "Latih topik ini di Feed" — feed harus terbuka dengan filter topik itu saja. Sebaliknya, salah 3 kali di satu topik di feed harus memunculkan saran baca materi topik tersebut.
- Baca satu materi sampai selesai dalam mode offline (matikan internet dulu), tandai selesai, tutup dan buka lagi aplikasi. Progress baca dan highlight harus masih ada, dan progress itu harus terlihat di Statistik.
- Sengaja jawab salah satu soal TWK/TIU dan pilih jawaban TKP yang bukan poin 5. Pembahasannya harus menjelaskan kenapa jawabanmu salah / belum maksimal dan kenapa jawaban terbaik yang tepat — kalau isinya cuma "jawaban yang benar adalah X", itu belum jadi. Di bawah pembahasan harus ada blok "Baca di materi" yang menyebut nama materi dan babnya; ketuk "Baca bagian ini" dan pastikan kamu mendarat tepat di bab itu di Mode Belajar, bukan di daftar materi atau di bagian paling atas materi.
- Cek sumber materinya, jangan cuma baca isinya. Buka tiga materi acak dan scroll ke paling bawah: harus ada daftar sumber dengan judul dan lembaganya (peraturan, UUD, PUEBI/KBBI, dokumen resmi). Ambil satu klaim kunci dari tengah materi — bunyi pasal, definisi, atau kata baku — dan cocokkan dengan sumber yang dicantumkan. Kalau materinya tidak mencantumkan sumber, atau sumbernya cuma blog bimbel, minta disusun ulang dari sumber resminya.
- Uji kebosanan soal HOTS-nya: kerjakan 20 soal bertanda sulit/HOTS. Kalau kebanyakan cuma hafalan yang dibuat rumit, hitungan dengan angka besar, atau kalimat panjang yang isinya itu-itu saja — dan konteks ceritanya terasa template yang sama berulang-ulang — label HOTS-nya belum jujur, minta dibuat ulang dengan kasus, data, atau dilema yang benar-benar harus dianalisis.

## Kalau mau lanjut ke versi 2

Prompt di atas sengaja berhenti di versi lokal tanpa akun. Pengembangan yang paling masuk akal setelah versi pertama dipakai beberapa minggu:

- Akun dan sinkronisasi progres antarperangkat, supaya ganti HP tidak mengulang dari nol.
- Leaderboard dan tantangan teman, yang memang butuh backend.
- Bungkus TWA resmi ke Play Store, termasuk widget home screen "Soal Hari Ini" dan notifikasi lokal terjadwal yang tepat waktu.
- Bank soal yang bisa ditambah dari file spreadsheet tanpa menyentuh kode, plus halaman admin sederhana untuk memeriksa soal.
- Paket tryout berkala yang tetap diacak tiap peserta dan tiap percobaan, dengan laporan kesetaraan tingkat kesulitan antarpercobaan supaya hasil tetap bisa dibandingkan dengan adil tanpa menyajikan soal yang sama.

## Sumber acuan kisi-kisi

- [Kisi-Kisi SKD CPNS 2026 Resmi, Lengkap dengan Materi TWK, TIU dan TKP — Topik.id](https://www.topik.id/kisi-kisi-skd-cpns-2026-resmi-lengkap-dengan-materi-twk-tiu-dan-tkp)
- [Ini Aturan CPNS 2026 Resmi: Rincian Tes SKD, SKB, Waktu, Soal, dan Passing Grade — LatihanCAT](https://www.latihancat.com/aturan-cpns-2026-kepmenpanrb-674-skd-skb-passing-grade/)
- [Passing Grade CPNS 2026: Nilai TWK, TIU, TKP dan Cara Hitung SKD — Tirtayasa.id](https://www.tirtayasa.id/passing-grade-cpns-2026-nilai-twk-tiu-tkp-dan-cara-hitung-skd)

Angka dan istilah di dokumen ini mengikuti KepmenPANRB Nomor 674 Tahun 2026 sebagaimana dirangkum ketiga sumber di atas. Untuk kepastian penuh, dokumen resminya bisa diunduh lewat JDIH Kementerian PANRB.

Untuk isi materinya, prompt di atas mewajibkan sumber primer yang berbeda dari rangkuman kisi-kisi: naskah UUD NRI Tahun 1945, UU Nomor 20 Tahun 2023 tentang ASN, UU Nomor 25 Tahun 2009 tentang Pelayanan Publik, UU Nomor 3 Tahun 2002 tentang Pertahanan Negara, serta PUEBI dan KBBI dari Badan Pengembangan dan Pembinaan Bahasa. Setiap materi di aplikasi wajib mencantumkan sumbernya sendiri di akhir materi, jadi pengguna bisa memeriksa klaimnya langsung ke dokumen-dokumen itu.
