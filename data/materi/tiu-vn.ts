import type { LearningMaterial } from "@/types/material";

export const MATERI_TIU_VN: LearningMaterial[] = [
  // =========================================================================
  // 1. SILOGISME (TIU VERBAL)
  // =========================================================================
  {
    id: "silogisme",
    subtes: "TIU",
    topik: "Silogisme",
    judul: "Silogisme: Penarikan Kesimpulan Deduktif yang Sahih",
    estimasiMenitBaca: 8,
    tujuanBelajar:
      "Menguasai kaidah penarikan kesimpulan deduktif berbasis premis kategoris, implikasi kondisional, kuantor universal-eksistensial, dan negasi majemuk agar mampu menentukan kesimpulan yang 100% sahih sesuai kisi-kisi TIU Verbal KepmenPANRB Nomor 674 Tahun 2026.",
    isiBab: [
      {
        id: "konsep-inti",
        subjudul: "Hakikat Penalaran Deduktif dan Struktur Premis",
        kontenMarkdown:
          "Dalam Tes Intelegensi Umum (TIU) Verbal SKD CPNS 2026, **silogisme** mengukur kemampuan menarik kesimpulan yang pasti benar dari dua atau lebih pernyataan yang disebut **premis**. Berbeda dari opini sehari-hari, silogisme tunduk sepenuhnya pada hukum logika formal deduktif: kebenaran kesimpulan semata-mata ditentukan oleh bentuk hubungan antarpremis, bukan oleh pengetahuan umum atau asumsi pribadi di luar teks.\n\n" +
          "Setiap premis kategoris terdiri atas **kuantor** (penanda cakupan seperti *semua*, *sebagian*, atau *tidak ada*), **subjek**, **kopula** (penghubung *adalah* atau *bukan*), dan **predikat**. Dalam silogisme standar, terdapat tiga term utama: **term mayor** (predikat kesimpulan), **term minor** (subjek kesimpulan), dan **term penengah** (*middle term*) yang muncul di kedua premis sebagai jembatan penghubung namun tidak boleh muncul lagi di kesimpulan.\n\n" +
          "Prinsip emas yang wajib dipegang peserta CAT BKN adalah: **perlakukan semua premis sebagai kebenaran mutlak di dalam soal**, sekalipun isinya terasa janggal secara faktual. Jika premis menyatakan 'Semua ikan bisa terbang', maka dalam ruang lingkup soal tersebut pernyataan itu benar. Sebaliknya, kesimpulan yang secara dunia nyata benar tetapi tidak diturunkan secara logis dari premis tetap dianggap **tidak sahih**.\n\n" +
          "Pemahaman makna kuantor sangat menentukan akurasi. Dalam logika formal, kata **sebagian** (atau *beberapa*, *ada*, *sementara*) bermakna **minimal satu anggota**, bukan berarti 'sisanya pasti tidak'. Ketika premis berbunyi 'Sebagian ASN bekerja di daerah terpencil', kita tidak boleh otomatis menyimpulkan 'Sebagian ASN lainnya tidak bekerja di daerah terpencil', kecuali ada informasi tambahan yang secara eksplisit menyatakan pengecualian tersebut.",
        tabelRingkasan: {
          judul: "Klasifikasi Kuantor dan Negasi Logisnya",
          headers: ["Jenis Kuantor", "Kata Kunci di Soal", "Makna Logis", "Negasi (Ingkaran) Sahih"],
          rows: [
            ["Universal Afirmatif (A)", "Semua, setiap, seluruh, barang siapa", "100% anggota S adalah P (∀x: S → P)", "Sebagian S bukan P (∃x: S ∧ ¬P)"],
            ["Universal Negatif (E)", "Tidak ada, tak satu pun, bukan", "0% anggota S adalah P (∀x: S → ¬P)", "Sebagian S adalah P (∃x: S ∧ P)"],
            ["Partikular Afirmatif (I)", "Sebagian, beberapa, ada, sementara", "Minimal satu S adalah P (∃x: S ∧ P)", "Tidak ada S yang P (∀x: S → ¬P)"],
            ["Partikular Negatif (O)", "Sebagian tidak, ada yang bukan", "Minimal satu S bukan P (∃x: S ∧ ¬P)", "Semua S adalah P (∀x: S → P)"],
          ],
        },
        sitasiBab: "KepmenPANRB Nomor 674 Tahun 2026; Mundiri, Logika (2018)",
      },
      {
        id: "kerangka-utama",
        subjudul: "Hukum Silogisme: Modus Ponens, Tollens, Transitif, dan Ekuivalensi",
        kontenMarkdown:
          "Mayoritas soal silogisme CPNS modern tidak hanya berbentuk kategoris klasik, melainkan juga berbentuk **proposisi majemuk** dengan kata penghubung *jika-maka* (implikasi), *dan* (konjungsi), serta *atau* (disjungsi). Untuk menaklukkannya dengan cepat dan presisi, peserta harus menguasai enam hukum inferensi inti.\n\n" +
          "Pertama, **Modus Ponens**: jika $P \\rightarrow Q$ benar dan $P$ terjadi, maka $Q$ pasti terjadi. Kedua, **Modus Tollens**: jika $P \\rightarrow Q$ benar dan $Q$ tidak terjadi ($\\neg Q$), maka $P$ pasti tidak terjadi ($\\neg P$). Hati-hati terhadap sesat pikir paling populer, yaitu membalik implikasi ($Q \\rightarrow P$) atau mengingkari anteseden ($\\neg P \\rightarrow \\neg Q$); keduanya **tidak sahih**.\n\n" +
          "Ketiga, **Silogisme Hipotetis (Transitif)**: jika $P \\rightarrow Q$ dan $Q \\rightarrow R$, maka berlaku $P \\rightarrow R$. Rantai ini dapat diperpanjang menjadi tiga premis atau digabungkan dengan Modus Tollens ($\\neg R \\Rightarrow \\neg P$). Keempat, **Ekuivalensi Kontraposisi**: pernyataan $P \\rightarrow Q$ selalu setara secara logis dengan $\\neg Q \\rightarrow \\neg P$. Bentuk kontraposisi sangat sering dijadikan kunci jawaban ketika opsi tidak menuliskan bentuk langsung $P \\rightarrow Q$.\n\n" +
          "Kelima, **Silogisme Disjungtif**: jika $P \\lor Q$ benar dan $\\neg P$ terjadi, maka $Q$ pasti benar. Keenam, **Hukum De Morgan** dan **Ekuivalensi Implikasi**: ingkaran dari $(P \\land Q)$ adalah $(\\neg P \\lor \\neg Q)$; ingkaran dari $(P \\lor Q)$ adalah $(\\neg P \\land \\neg Q)$; sedangkan $P \\rightarrow Q$ setara dengan $(\\neg P \\lor Q)$, dan ingkarannya adalah $(P \\land \\neg Q)$.",
        rumusAtauPola: [
          "Modus Ponens: (P → Q) dan P  ⊢  Q",
          "Modus Tollens: (P → Q) dan ¬Q  ⊢  ¬P",
          "Silogisme Transitif: (P → Q) dan (Q → R)  ⊢  (P → R)",
          "Kontraposisi (Ekuivalen): (P → Q)  ≡  (¬Q → ¬P)",
          "Ekuivalensi Implikasi: (P → Q)  ≡  (¬P ∨ Q), negasinya: (P ∧ ¬Q)",
          "Silogisme Disjungtif: (P ∨ Q) dan ¬P  ⊢  Q",
          "Hukum De Morgan: ¬(P ∧ Q) ≡ (¬P ∨ ¬Q)  dan  ¬(P ∨ Q) ≡ (¬P ∧ ¬Q)",
        ],
        tabelRingkasan: {
          judul: "Kombinasi Premis Kategoris dan Jenis Kesimpulan",
          headers: ["Premis 1", "Premis 2", "Bentuk Kesimpulan Sahih", "Catatan Kritis"],
          rows: [
            ["Semua A adalah B", "Semua B adalah C", "Semua A adalah C", "Term penengah B terdistribusi penuh"],
            ["Semua A adalah B", "Sebagian C adalah A", "Sebagian C adalah B", "Ada premis partikular → kesimpulan partikular"],
            ["Semua A adalah B", "Tidak ada B yang C", "Tidak ada A yang C", "Ada premis negatif → kesimpulan negatif"],
            ["Sebagian A adalah B", "Sebagian B adalah C", "Tidak dapat ditarik kesimpulan", "Term penengah B tidak pernah terdistribusi"],
            ["Tidak ada A yang B", "Tidak ada B yang C", "Tidak dapat ditarik kesimpulan", "Dua premis negatif tidak menghasilkan simpulan"],
          ],
        },
        sitasiBab: "Irving M. Copi, Introduction to Logic (2014)",
      },
      {
        id: "penerapan-kasus",
        subjudul: "Penerapan pada Premis Bertingkat dan Kalimat Kompleks",
        kontenMarkdown:
          "Pada soal HOTS SKD CPNS, premis sering disamarkan dalam kalimat panjang bertema birokrasi, kebijakan publik, atau prosedur kerja tanpa kata *jika-maka* secara eksplisit. Kata seperti **apabila**, **bila**, **syarat agar**, **hanya jika**, dan **kecuali** memiliki terjemahan logika yang berbeda dan harus dikonversi dengan cermat sebelum dieksekusi.\n\n" +
          "Perhatikan perbedaan antara *jika* dan *hanya jika*. Kalimat 'Pegawai mendapat tunjangan kinerja **jika** memenuhi target SKP' berarti $\\text{Target} \\rightarrow \\text{Tunjangan}$. Sebaliknya, kalimat 'Pegawai mendapat tunjangan kinerja **hanya jika** memenuhi target SKP' berarti $\\text{Tunjangan} \\rightarrow \\text{Target}$ (memenuhi target adalah syarat perlu, bukan syarat cukup). Sementara itu, pola '$P$ **kecuali** $Q$' setara dengan $\\neg Q \\rightarrow P$ atau $P \\lor Q$.\n\n" +
          "Untuk silogisme kategoris yang melibatkan irisan tiga himpunan, metode **Diagram Venn** sangat efektif memverifikasi kesahihan opsi. Gambarlah himpunan universal sebagai lingkaran di dalam lingkaran, lalu beri tanda silang (`x`) untuk kuantor *sebagian*. Jika tanda `x` bisa diletakkan di dua wilayah berbeda tanpa melanggar premis, berarti pernyataan yang memaksa `x` hanya di satu wilayah adalah **tidak pasti benar**.\n\n" +
          "Saat menghadapi tiga premis sekaligus, urutkan premis layaknya rantai domino: cocokkan predikat premis pertama dengan subjek premis kedua, atau ubah salah satu premis ke bentuk kontraposisinya agar variabel penghubungnya sejajar. Begitu rantai terbentuk, coret term penghubung dan baca ujung awal ke ujung akhir secara bersih.",
        rumusAtauPola: [
          "Konversi 'P hanya jika Q'  ≡  P → Q",
          "Konversi 'P kecuali Q'  ≡  ¬Q → P  ≡  P ∨ Q",
          "Konversi 'Tidak ada A yang bukan B'  ≡  Semua A adalah B",
          "Aturan Kuantor Campuran: Universal + Partikular → Kesimpulan wajib Partikular",
          "Aturan Kualitas Campuran: Afirmatif + Negatif → Kesimpulan wajib Negatif",
        ],
        sitasiBab: "Mundiri, Logika (2018)",
      },
      {
        id: "strategi-analisis",
        subjudul: "Strategi Cepat Eliminasi Opsi di Layar CAT BKN",
        kontenMarkdown:
          "Dengan alokasi rata-rata di bawah 55 detik per soal TIU, membaca seluruh premis berulang-ulang akan menguras waktu. Terapkan alur kerja empat langkah: **Simbolisasi → Rangkai → Cek Kuantor/Kualitas → Eliminasi Opsi**.\n\n" +
          "Langkah pertama, ubah kalimat panjang menjadi inisial huruf kapital 1–2 huruf (misalnya `L` untuk lolos ambang batas, `D` untuk diklat). Langkah kedua, sambungkan rantai panah ($A \\rightarrow B \\rightarrow C$) atau identifikasi premis fakta tunggal (seperti $\\neg C$). Jika premis fakta adalah negasi di sisi kanan panah, langsung jalankan Modus Tollens mundur ke kiri.\n\n" +
          "Langkah ketiga, lakukan **penyaringan cepat kuantor dan kualitas** pada opsi A–E. Jika salah satu premis menggunakan kata *sebagian*, langsung coret semua opsi yang dimulai dengan kata *semua* atau *tidak ada*. Jika semua premis bersifat positif, coret opsi yang memunculkan kesimpulan negatif tanpa dasar. Jika ada dua premis partikular (*sebagian* + *sebagian*) atau dua premis negatif (*tidak ada* + *tidak ada*), periksa apakah opsi 'Tidak dapat ditarik kesimpulan' tersedia dan sesuai aturan distribusi term.\n\n" +
          "Langkah keempat, bila kesimpulan langsung $P \\rightarrow R$ tidak tercantum di pilihan jawaban, jangan panik. Segera cek dua bentuk setaranya: **kontraposisi** ($\\neg R \\rightarrow \\neg P$) dan **disjungsi ekuivalen** ($\\neg P \\lor R$). Banyak soal tingkat sulit menyembunyikan kunci jawaban persis pada kedua bentuk ekuivalen tersebut.",
        rumusAtauPola: [
          "Alur 30 Detik: Kodekan variabel → Susun rantai → Cek kontraposisi jika bentuk langsung absen",
          "Filter Kuantor: Ada 'sebagian' di premis → Coret opsi 'semua'",
          "Filter Term Baru: Opsi yang memuat kata/konsep baru di luar premis → Pasti salah",
        ],
        sitasiBab: "KepmenPANRB Nomor 674 Tahun 2026",
      },
    ],
    contohTerpandu: [
      {
        soal: "Semua peserta SKD yang lolos ambang batas TIU memiliki skor minimal 80. Sebagian pendaftar dari instansi daerah tidak memiliki skor minimal 80. Kesimpulan yang paling tepat adalah...",
        kesulitan: "mudah",
        langkahPengerjaan: [
          "Simbolisasi Premis 1 (universal): ∀x (Lolos TIU(x) → Skor ≥ 80(x)).",
          "Simbolisasi Premis 2 (partikular negatif): ∃x (Pendaftar Daerah(x) ∧ ¬(Skor ≥ 80(x))).",
          "Terapkan Modus Tollens pada anggota yang memenuhi Premis 2: karena mereka tidak memiliki skor minimal 80, maka mereka pasti tidak lolos ambang batas TIU.",
          "Gabungkan dengan kuantor partikular dari Premis 2: Sebagian pendaftar dari instansi daerah tidak lolos ambang batas TIU.",
        ],
        jawaban: "Sebagian pendaftar dari instansi daerah tidak lolos ambang batas TIU.",
        alasanPengecohSalah:
          "Opsi 'Sebagian pendaftar dari instansi daerah lolos ambang batas TIU' salah karena kata 'sebagian tidak' tidak menjamin sisanya memenuhi syarat. Opsi 'Semua pendaftar instansi daerah tidak lolos' juga salah karena melanggar aturan kuantor partikular.",
      },
      {
        soal: "Jika sistem CAT mengalami gangguan jaringan, maka waktu ujian peserta dihentikan sementara. Jika waktu ujian peserta dihentikan sementara, maka panitia menyusun berita acara. Faktanya, panitia tidak menyusun berita acara. Kesimpulan yang sahih adalah...",
        kesulitan: "sedang",
        langkahPengerjaan: [
          "Simbolisasi: P = sistem CAT mengalami gangguan jaringan; Q = waktu ujian dihentikan sementara; R = panitia menyusun berita acara.",
          "Susun rantai silogisme transitif: P → Q dan Q → R menghasilkan P → R.",
          "Premis fakta menyatakan ¬R (panitia tidak menyusun berita acara).",
          "Dengan Modus Tollens terhadap P → R dan ¬R, diperoleh ¬P (sistem CAT tidak mengalami gangguan jaringan) sekaligus ¬Q (waktu ujian tidak dihentikan sementara).",
        ],
        jawaban: "Sistem CAT tidak mengalami gangguan jaringan.",
        alasanPengecohSalah:
          "Opsi 'Waktu ujian tetap berjalan sehingga panitia tidak perlu membuat berita acara' membalik hubungan sebab-akibat. Opsi 'Mungkin sistem CAT terganggu tetapi panitia lupa membuat berita acara' menyalahi prinsip bahwa premis soal adalah kebenaran mutlak.",
      },
      {
        soal: "Semua analis kebijakan di Unit X menguasai statistik atau hukum administrasi. Tidak ada pegawai di Unit X yang menguasai hukum administrasi yang belum mengikuti diklat dasar. Raka adalah analis kebijakan di Unit X yang belum mengikuti diklat dasar. Kesimpulan yang pasti benar adalah...",
        kesulitan: "HOTS",
        langkahPengerjaan: [
          "Premis 1: Untuk semua analis kebijakan Unit X, berlaku (Statistik ∨ Hukum Administrasi). Karena Raka adalah analis kebijakan Unit X, maka (Statistik(Raka) ∨ HukumAdm(Raka)).",
          "Premis 2: Tidak ada pegawai Unit X yang (HukumAdm ∧ ¬Diklat), setara dengan HukumAdm → Diklat, atau kontraposisinya ¬Diklat → ¬HukumAdm.",
          "Premis 3: Raka belum mengikuti diklat dasar (¬Diklat(Raka)).",
          "Dari ¬Diklat(Raka) dan kontraposisi Premis 2, diperoleh ¬HukumAdm(Raka).",
          "Dengan silogisme disjungtif pada (Statistik(Raka) ∨ HukumAdm(Raka)) dan ¬HukumAdm(Raka), pasti berlaku Statistik(Raka).",
        ],
        jawaban: "Raka menguasai statistik.",
        alasanPengecohSalah:
          "Opsi 'Raka menguasai statistik dan hukum administrasi' bertentangan dengan fakta bahwa Raka belum ikut diklat dasar. Opsi 'Raka bukan pegawai Unit X' bertentangan langsung dengan Premis 3.",
      },
    ],
    jebakanUmum: [
      {
        judul: "Menganggap 'Sebagian A adalah B' Berarti 'Sebagian A Bukan B'",
        penjelasan:
          "Dalam percakapan harian, kata 'sebagian' sering diasosiasikan dengan 'tidak semua'. Namun dalam logika formal, 'sebagian' hanya menjamin minimal satu anggota, tanpa menyangkal kemungkinan seluruh anggota juga memenuhi predikat.",
        caraMenghindari:
          "Selalu baca 'sebagian' sebagai 'minimal ada satu'. Jangan pernah menyimpulkan sifat komplemen kecuali dinyatakan eksplisit di premis.",
      },
      {
        judul: "Sesat Pikir Membalik Implikasi (Affirming the Consequent)",
        penjelasan:
          "Dari premis 'Jika rajin berlatih maka lulus SKD' dan fakta 'Budi lulus SKD', banyak peserta menyimpulkan 'Budi rajin berlatih'. Secara logis ini tidak sahih karena ada faktor lain yang bisa menyebabkan Q terjadi.",
        caraMenghindari:
          "Ingat bahwa anak panah implikasi hanya satu arah (P → Q). Fakta Q tidak bisa menarik mundur P; hanya ¬Q yang bisa menarik mundur ¬P.",
      },
      {
        judul: "Sesat Pikir Mengingkari Anteseden (Denying the Antecedent)",
        penjelasan:
          "Dari 'Jika hujan maka jalan basah' dan fakta 'Tidak hujan', tidak dapat disimpulkan 'Jalan tidak basah' karena jalan bisa basah akibat disiram.",
        caraMenghindari:
          "Tulis simbol panah P → Q. Jika premis fakta adalah ¬P, langsung sadar bahwa tidak ada simpulan deduktif tentang Q.",
      },
      {
        judul: "Memasukkan Pengetahuan Dunia Nyata di Luar Premis",
        penjelasan:
          "Peserta memilih opsi yang terdengar benar secara norma atau fakta lapangan padahal tidak memiliki pijakan di dalam premis soal.",
        caraMenghindari:
          "Perlakukan soal silogisme seperti ruang hampa logika: setiap kata di kesimpulan harus bisa dilacak asal-usulnya dari premis.",
      },
    ],
    trikCepat: [
      "Coret term penengah yang muncul di kedua premis setelah memastikan posisinya sejajar (A → B dan B → C menjadi A → C).",
      "Jika ada satu saja premis 'sebagian', langsung eliminasi semua pilihan jawaban yang diawali kata 'semua' atau 'tidak ada'.",
      "Ubah kalimat pasif atau kalimat dengan kata 'hanya jika' ke bentuk standar 'Jika P maka Q' sebelum menarik simpulan.",
      "Jika kesimpulan P → R tidak ada di opsi, segera cari kontraposisinya (¬R → ¬P) atau bentuk disjungsinya (¬P atau R).",
      "Untuk soal dengan kata 'tidak ada yang bukan', ubah cepat menjadi 'semua' (dobel negasi saling meniadakan).",
    ],
    rangkumanSatuMenit:
      "Silogisme menguji kesahihan bentuk penarikan kesimpulan deduktif, bukan opini faktual. Kuasai kuantor ('sebagian' = minimal satu), patuhi aturan kualitas-kuantitas (ada premis partikular → simpulan partikular; ada negatif → simpulan negatif), dan gunakan hukum Modus Ponens, Modus Tollens, Silogisme Transitif, Disjungtif, serta Kontraposisi (P → Q ≡ ¬Q → ¬P). Hindari membalik implikasi atau mengingkari anteseden, dan selalu verifikasi bahwa tidak ada konsep baru di luar premis.",
    kartuIngat: [
      {
        depan: "Apa bentuk kontraposisi yang setara dengan pernyataan P → Q?",
        belakang: "¬Q → ¬P (jika bukan Q, maka bukan P).",
      },
      {
        depan: "Apa ingkaran (negasi) yang sahih dari 'Semua peserta membawa kartu ujian'?",
        belakang: "Sebagian peserta tidak membawa kartu ujian (bukan 'Tidak ada peserta yang membawa kartu ujian').",
      },
      {
        depan: "Dari premis (P → Q) dan ¬P, kesimpulan apa yang dapat ditarik?",
        belakang: "Tidak dapat ditarik kesimpulan tentang Q (mengingkari anteseden adalah sesat pikir).",
      },
      {
        depan: "Bagaimana hukum De Morgan untuk ¬(P ∧ Q) dan ¬(P ∨ Q)?",
        belakang: "¬(P ∧ Q) ≡ ¬P ∨ ¬Q; sedangkan ¬(P ∨ Q) ≡ ¬P ∧ ¬Q.",
      },
    ],
    latihanMiniIds: [
      "silogisme-01",
      "silogisme-02",
      "silogisme-03",
      "silogisme-04",
      "silogisme-05",
    ],
    topikTerkaitBerikutnya: "penalaran-induktif",
    sumber: [
      {
        judul: "Keputusan Menteri PANRB Nomor 674 Tahun 2026 tentang Nilai Ambang Batas dan Kisi-Kisi SKD CPNS 2026",
        lembagaPenerbit: "Kementerian Pendayagunaan Aparatur Negara dan Reformasi Birokrasi RI",
        nomorDanTahun: "KepmenPANRB No. 674 Tahun 2026",
        isPrimer: true,
        dipakaiDiBab: ["konsep-inti", "strategi-analisis"],
      },
      {
        judul: "Logika",
        lembagaPenerbit: "Rajawali Pers (Mundiri)",
        nomorDanTahun: "Cetakan ke-20, 2018",
        isPrimer: false,
        dipakaiDiBab: ["konsep-inti", "penerapan-kasus"],
      },
      {
        judul: "Introduction to Logic",
        lembagaPenerbit: "Routledge (Irving M. Copi, Carl Cohen, Kenneth McMahon)",
        nomorDanTahun: "Edisi ke-14, 2014",
        isPrimer: false,
        dipakaiDiBab: ["kerangka-utama"],
      },
    ],
  },

  // =========================================================================
  // 2. PENALARAN INDUKTIF (TIU VERBAL)
  // =========================================================================
  {
    id: "penalaran-induktif",
    subtes: "TIU",
    topik: "Penalaran induktif",
    judul: "Penalaran Induktif: Generalisasi, Pola Hubungan, dan Evaluasi Argumen",
    estimasiMenitBaca: 8,
    tujuanBelajar:
      "Mampu menyimpulkan pola umum dari fakta khusus, mengenali hubungan kausalitas dan kesamaan relasi antarkonsep, serta mengevaluasi kekuatan argumen (penguat, pelemah, asumsi tersembunyi) secara objektif sesuai kisi-kisi TIU Verbal SKD 2026.",
    isiBab: [
      {
        id: "konsep-inti",
        subjudul: "Perbedaan Penalaran Induktif dan Deduktif dalam SKD 2026",
        kontenMarkdown:
          "Dalam pembaruan kisi-kisi TIU Verbal KepmenPANRB Nomor 674 Tahun 2026, **penalaran induktif** menjadi pilar penting yang menguji ketajaman berpikir berbasis bukti empiris. Jika silogisme bergerak secara **deduktif** dari aturan umum menuju simpulan pasti (valid/tidak valid), maka penalaran induktif bergerak dari **sejumlah fakta, observasi, data, atau kasus spesifik menuju kesimpulan umum atau hipotesis yang paling masuk akal** (kuat/lemah).\n\n" +
          "Ciri utama kesimpulan induktif yang baik adalah **proporsional terhadap bukti**. Kesimpulan induktif tidak melompat ke klaim absolut seperti 'pasti 100% di seluruh dunia' ketika datanya hanya berasal dari lima instansi di satu provinsi. Sebaliknya, kesimpulan induktif menggunakan cakupan terukur seperti *cenderung*, *berpotensi*, *pada kelompok yang diamati*, atau *dapat diduga kuat* sesuai ruang lingkup fakta yang disajikan.\n\n" +
          "Dalam konteks pekerjaan ASN, penalaran induktif mencerminkan kemampuan menganalisis laporan lapangan, membaca tren aduan masyarakat, mengidentifikasi akar masalah kebijakan, serta menguji apakah suatu rekomendasi kebijakan benar-benar ditopang bukti yang memadai. Karena itu, soal penalaran induktif sering hadir dalam bentuk paragraf data singkat, rangkaian kasus berpola, maupun relasi fungsi antarkonsep.\n\n" +
          "Kunci memahami topik ini adalah membedakan antara **fakta tersurat**, **inferensi induktif yang beralasan**, dan **spekulasi berlebihan**. Jawaban yang tepat selalu berada pada titik keseimbangan: melampaui sekadar pengulangan satu kalimat fakta, namun tetap terikat kuat oleh seluruh bukti dalam stimulus soal.",
        tabelRingkasan: {
          judul: "Empat Bentuk Utama Penalaran Induktif di TIU 2026",
          headers: ["Bentuk Induksi", "Mekanisme Penalaran", "Contoh Pola Stimulus", "Standar Kesimpulan Kuat"],
          rows: [
            ["Generalisasi Induktif", "Menarik kecenderungan umum dari sampel kasus", "Data kinerja 5 dinas setelah digitalisasi arsip", "Mewakili sampel tanpa klaim absolut berlebih"],
            ["Induksi Relasional", "Memetakan kesamaan pola hubungan antarkonsep", "Hubungan sebab-akibat, alat-fungsi, atau bagian-utuh", "Arah dan jenis relasi identik persis"],
            ["Penalaran Kausal", "Mengidentifikasi penyebab atau dampak dari peristiwa", "Perubahan kebijakan diikuti turunnya keluhan warga", "Membedakan korelasi dari sebab-akibat murni"],
            ["Evaluasi Argumen", "Menilai asumsi, penguat, atau pelemah klaim", "Klaim efektivitas program pelatihan pegawai", "Menemukan variabel perancu atau bukti penopang"],
          ],
        },
        sitasiBab: "KepmenPANRB Nomor 674 Tahun 2026; Copi, Introduction to Logic (2014)",
      },
      {
        id: "kerangka-utama",
        subjudul: "Kerangka Evaluasi Kekuatan Argumen dan Kausalitas",
        kontenMarkdown:
          "Untuk menjawab soal penalaran induktif tingkat sedang hingga HOTS, peserta perlu memahami anatomi argumen induktif yang terdiri atas tiga unsur: **Bukti/Data (Premis)**, **Asumsi Tersembunyi (Jembatan)**, dan **Klaim/Kesimpulan**. Banyak soal menanyakan pernyataan mana yang paling *memperkuat* atau paling *melemahkan* kesimpulan peneliti atau pengambil kebijakan.\n\n" +
          "Dalam penalaran kausal, metode ilmiah John Stuart Mill memberikan dua kaidah praktis yang sering muncul secara tersirat di soal CPNS: **Metode Persesuaian** (jika semua kasus yang mengalami dampak $Y$ selalu didahului faktor $X$, maka $X$ diduga penyebab $Y$) dan **Metode Perbedaan** (jika dua kelompok identik kecuali keberadaan faktor $X$, dan hanya kelompok dengan $X$ yang mengalami $Y$, maka $X$ kuat diduga penyebab $Y$).\n\n" +
          "Namun, korelasi tidak otomatis berarti kausalitas. Sebuah argumen kausal menjadi **lemah** apabila muncul salah satu dari tiga kondisi berikut: (1) terdapat **variabel perancu** (*confounding variable*) atau penyebab alternatif lain yang menjelaskan dampak $Y$; (2) terjadi **kausalitas terbalik** ($Y$ sebenarnya yang menyebabkan $X$); atau (3) **sampel tidak representatif** (bias seleksi atau ukuran sampel terlalu kecil).\n\n" +
          "Sebaliknya, argumen induktif menjadi **lebih kuat** apabila bukti baru menyingkirkan penyebab alternatif, menunjukkan mekanisme langsung antara $X$ dan $Y$, atau memperluas konfirmasi pada kelompok pembanding (*control group*) yang tidak menerima perlakuan $X$.",
        rumusAtauPola: [
          "Struktur Argumen Induktif: Fakta/Data + Asumsi Tersembunyi → Klaim/Simpulan",
          "Pola Penguat (Strengthener): Menyingkirkan faktor lain ATAU menunjukkan kelompok kontrol tidak mengalami hasil serupa",
          "Pola Pelemah (Weakener): Memunculkan penyebab alternatif (variabel perancu), kausalitas terbalik, atau contoh penyangkal",
          "Uji Asumsi (Negation Test): Jika asumsi diingkari dan kesimpulan langsung runtuh, maka itu asumsi wajib",
          "Kaidah Relasi: Tentukan jenis hubungan + arah hubungan (A ke B ≠ B ke A)",
        ],
        tabelRingkasan: {
          judul: "Kesesatan Induktif (Informal Fallacies) yang Sering Jadi Pengecoh",
          headers: ["Jenis Kesesatan", "Definisi Singkat", "Contoh dalam Soal"],
          rows: [
            ["Generalisasi Terburu-buru", "Menyimpulkan populasi luas dari sampel terlalu sempit", "2 pegawai terlambat lalu disimpulkan seluruh divisi tidak disiplin"],
            ["Post Hoc Ergo Propter Hoc", "Menganggap A penyebab B hanya karena A terjadi lebih dulu", "Aplikasi baru rilis lalu hujan deras; aplikasi dianggap penyebab macet"],
            ["Korelasi = Kausalitas", "Menyamakan dua tren yang naik bersama sebagai sebab-akibat", "Kota dengan banyak taman punya nilai ujian tinggi → taman menaikkan nilai"],
            ["Bias Konfirmasi/Seleksi", "Hanya mengambil data yang mendukung klaim dan mengabaikan sisanya", "Menilai kepuasan layanan hanya dari responden yang datang di jam sepi"],
          ],
        },
        sitasiBab: "Irving M. Copi, Introduction to Logic (2014); Mundiri, Logika (2018)",
      },
      {
        id: "penerapan-kasus",
        subjudul: "Penerapan pada Pola Data, Induksi Relasional, dan Teks Kebijakan",
        kontenMarkdown:
          "Pada praktiknya, soal penalaran induktif di SKD 2026 muncul dalam tiga variasi format utama. Variasi pertama adalah **generalisasi berbasis paragraf data**. Soal menyajikan 3–4 fakta lapangan—misalnya hasil survei kepuasan layanan di beberapa kecamatan—lalu meminta kesimpulan induktif yang paling didukung. Di sini, cek cakupan subjek dan waktu: jangan memilih opsi yang memperluas subjek ke skala nasional atau memprediksi kondisi 10 tahun mendatang tanpa dasar tren.\n\n" +
          "Variasi kedua adalah **evaluasi argumen kebijakan (memperkuat/melemahkan/asumsi)**. Biasanya disajikan seorang pejabat atau peneliti yang menarik kesimpulan sebab-akibat dari sebuah fenomena. Fokuskan perhatian hanya pada **kalimat kesimpulan terakhir** dan **data penopangnya**. Abaikan kalimat latar belakang yang bersifat pengantar. Tanyakan: 'Faktor apa yang belum dikontrol oleh pembicara?' Jawaban atas pertanyaan itulah yang biasanya menjadi kunci pelemah argumen.\n\n" +
          "Variasi ketiga adalah **penalaran induktif berbasis pola hubungan konsep atau aturan tersembunyi**. Peserta diberikan beberapa pasangan contoh atau kasus berpola, lalu diminta menemukan kaidah umum atau menerapkan pola yang sama pada kasus baru. Buatlah satu kalimat jembatan yang spesifik untuk menggambarkan hubungan pada contoh (misalnya: 'X adalah instrumen untuk mengukur besaran Y', bukan kalimat samar 'X berhubungan dengan Y'), lalu uji kalimat jembatan itu secara konsisten pada pilihan jawaban.",
        rumusAtauPola: [
          "Kalimat Jembatan Relasi: Spesifikasikan kata kerja aktif/pasif dan arahnya",
          "Cek Cakupan Generalisasi: Populasi kesimpulan ≤ Populasi sampel yang diamati",
          "Identifikasi Klaim vs Fakta: Kata 'oleh karena itu / disimpulkan / menunjukkan bahwa' menandai klaim utama",
        ],
        sitasiBab: "KepmenPANRB Nomor 674 Tahun 2026",
      },
      {
        id: "strategi-analisis",
        subjudul: "Strategi Cepat Memilih Jawaban Paling Didukung Bukti",
        kontenMarkdown:
          "Berbeda dari soal hafalan, penalaran induktif menuntut pembacaan kritis yang tenang dan terstruktur. Gunakan strategi empat tahap agar terhindar dari jebakan opsi yang terdengar mulia tetapi tidak relevan secara logika.\n\n" +
          "Pertama, **baca pertanyaan sebelum membaca paragraf**. Dengan mengetahui lebih dulu apakah soal menanyakan *kesimpulan paling tepat*, *pernyataan yang melemahkan*, *pernyataan yang memperkuat*, atau *asumsi yang mendasari*, otak Anda langsung menyaring informasi yang relevan sejak kalimat pertama.\n\n" +
          "Kedua, **waspadai kata-kata ekstrem** pada soal generalisasi. Kata seperti *selalu*, *pasti*, *satu-satunya*, *tidak mungkin*, dan *seluruh* hampir selalu menjadi penanda pengecoh dalam penalaran induktif, karena sifat induksi adalah probabilistik, bukan absolut. Sebaliknya, frasa terukur seperti *cenderung*, *berkorelasi dengan*, atau *dapat mengindikasikan* jauh lebih aman dan ilmiah.\n\n" +
          "Ketiga, untuk soal **pelemah/penguat argumen**, gunakan uji relevansi kausal: tanyakan apakah opsi tersebut benar-benar menyentuh hubungan antara $X$ (penyebab yang diklaim) dan $Y$ (dampak yang diamati). Opsi yang hanya membahas topik serupa tetapi tidak mengubah kemungkinan benarnya klaim $X \\rightarrow Y$ disebut pengecoh *out of scope* dan harus segera dicoret.\n\n" +
          "Keempat, untuk soal **asumsi tersembunyi**, terapkan *Negation Test*: ingkari opsi yang dicurigai. Jika pengingkaran itu menghancurkan kesimpulan argumen, berarti opsi tersebut adalah asumsi yang wajib ada.",
        rumusAtauPola: [
          "Urutan Baca: Pertanyaan dulu → Temukan klaim utama → Cek data penopang → Eliminasi opsi out-of-scope",
          "Filter Bahasa Induktif: Curigai kata absolut ('pasti', 'satu-satunya', 'semua') pada kesimpulan sampel",
          "Filter Pelemah Kuat: Cari faktor alternatif (Z → Y) atau bukti X terjadi tapi Y tidak terjadi",
        ],
        sitasiBab: "Irving M. Copi, Introduction to Logic (2014)",
      },
    ],
    contohTerpandu: [
      {
        soal: "Observasi terhadap lima kantor pelayanan publik di Kota A yang menerapkan sistem antrean daring menunjukkan penurunan waktu tunggu rata-rata dari 42 menit menjadi 14 menit dalam tiga bulan pertama. Kesimpulan induktif yang paling didukung oleh data tersebut adalah...",
        kesulitan: "mudah",
        langkahPengerjaan: [
          "Identifikasi cakupan sampel: 5 kantor pelayanan publik di Kota A, periode 3 bulan pertama.",
          "Identifikasi fakta utama: terjadi penurunan waktu tunggu rata-rata dari 42 menit menjadi 14 menit (turun 28 menit atau sekitar 67%).",
          "Pilih kesimpulan yang proporsional: tidak mengklaim seluruh Indonesia dan tidak mengklaim 'pasti selalu turun', melainkan menyatakan kecenderungan kuat pada lingkup Kota A.",
        ],
        jawaban: "Penerapan sistem antrean daring cenderung menurunkan waktu tunggu layanan di kantor pelayanan publik Kota A.",
        alasanPengecohSalah:
          "Opsi 'Sistem antrean daring pasti menurunkan waktu tunggu di seluruh instansi pemerintah di Indonesia' adalah generalisasi terburu-buru. Opsi 'Semua masyarakat Kota A puas dengan layanan publik' salah karena data hanya mengukur waktu tunggu, bukan kepuasan menyeluruh.",
      },
      {
        soal: "Dalam empat tahun terakhir, setiap kali curah hujan di hulu sungai melebihi 150 mm/hari dan pintu air dibuka terlambat, kawasan hilir mengalami genangan. Pada pekan ini curah hujan di hulu tercatat 165 mm/hari, namun kawasan hilir tidak mengalami genangan. Penjelasan induktif yang paling logis adalah...",
        kesulitan: "sedang",
        langkahPengerjaan: [
          "Petakan pola kausal historis: (Hujan > 150 mm/hari DAN Pintu air terlambat dibuka) → Genangan hilir.",
          "Cek fakta pekan ini: Hujan = 165 mm/hari (syarat pertama terpenuhi), tetapi Genangan TIDAK terjadi.",
          "Secara induktif, karena syarat pertama sudah terpenuhi namun dampak tidak muncul, maka syarat kedua kemungkinan besar tidak terjadi (pintu air dibuka tepat waktu) atau ada faktor mitigasi baru yang menahan air.",
        ],
        jawaban: "Pintu air kemungkinan besar tidak dibuka terlambat, atau terdapat faktor mitigasi baru yang mencegah genangan.",
        alasanPengecohSalah:
          "Opsi 'Alat pengukur curah hujan pasti rusak' adalah spekulasi tanpa bukti. Opsi 'Curah hujan tidak pernah memengaruhi genangan di hilir' bertentangan langsung dengan pola empat tahun terakhir.",
      },
      {
        soal: "Sebuah studi menemukan bahwa kabupaten dengan tingkat literasi digital ASN yang tinggi memiliki Indeks Kepuasan Masyarakat (IKM) yang lebih tinggi. Peneliti menyimpulkan bahwa pelatihan literasi digital bagi ASN secara langsung menaikkan IKM. Pernyataan manakah yang paling melemahkan kesimpulan peneliti?",
        kesulitan: "HOTS",
        langkahPengerjaan: [
          "Identifikasi klaim kausal peneliti: Pelatihan literasi digital ASN (X) → Kenaikan IKM (Y).",
          "Identifikasi bukti: Korelasi antara kabupaten berliterasi digital tinggi dan IKM tinggi.",
          "Cari kelemahan terbesar argumen korelasional: adanya variabel perancu (Z) yang menyebabkan keduanya tinggi secara bersamaan.",
          "Jika kabupaten dengan literasi digital tinggi juga memiliki anggaran operasional layanan dan rasio petugas per warga yang jauh lebih besar, maka kenaikan IKM bisa disebabkan oleh sumber daya tersebut, bukan semata literasi digital.",
        ],
        jawaban: "Kabupaten dengan literasi digital ASN tinggi juga memiliki anggaran operasional layanan dan rasio petugas per warga yang jauh lebih besar dibanding kabupaten lain.",
        alasanPengecohSalah:
          "Opsi 'Sebagian masyarakat tidak menggunakan layanan daring' hanya melemahkan secara parsial dan tidak menjelaskan mengapa IKM tetap tinggi di kabupaten tersebut. Opsi 'Pelatihan literasi digital memerlukan biaya besar' tidak relevan (*out of scope*) terhadap kebenaran hubungan sebab-akibat.",
      },
    ],
    jebakanUmum: [
      {
        judul: "Tertipu Opsi yang Terdengar Bijak tetapi Di Luar Ruang Lingkup Data",
        penjelasan:
          "Banyak peserta memilih opsi normatif seperti 'Pemerintah perlu meningkatkan koordinasi' padahal soal meminta kesimpulan induktif dari data, bukan saran kebijakan.",
        caraMenghindari:
          "Bedakan tegas antara 'kesimpulan dari data' dan 'rekomendasi kebijakan'. Pilih hanya pernyataan yang ditopang bukti di teks.",
      },
      {
        judul: "Menyamakan Korelasi dengan Hubungan Sebab-Akibat",
        penjelasan:
          "Dua variabel yang bergerak naik bersama sering langsung dianggap saling menyebabkan, padahal keduanya bisa dipicu oleh variabel ketiga.",
        caraMenghindari:
          "Setiap kali membaca klaim sebab-akibat dari data survei, langsung tanyakan: 'Adakah faktor ketiga yang memengaruhi keduanya?'",
      },
      {
        judul: "Memilih Kesimpulan dengan Klaim Absolut",
        penjelasan:
          "Opsi berkekuatan penuh ('semua', 'pasti', 'satu-satunya') terasa tegas dan meyakinkan, padahal dalam induksi justru rentan salah karena melampaui bukti sampel.",
        caraMenghindari:
          "Cek apakah sampel di teks mencakup 100% populasi. Jika tidak, hindari opsi absolut.",
      },
      {
        judul: "Tertukar Antara Soal Penguat dan Pelemah Argumen",
        penjelasan:
          "Karena membaca tergesa-gesa di bawah tekanan waktu CAT, peserta kadang memilih pernyataan yang justru memperkuat argumen ketika soal menanyakan pelemah.",
        caraMenghindari:
          "Garis bawahi secara mental kata kunci di akhir soal: MEMPERKUAT, MELEMAHKAN, ASUMSI, atau KESIMPULAN.",
      },
    ],
    trikCepat: [
      "Baca kalimat pertanyaan paling akhir terlebih dahulu sebelum membaca stimulus paragraf.",
      "Untuk soal pelemah argumen kausal, buru opsi yang memunculkan penyebab alternatif atau variabel perancu.",
      "Untuk soal penguat argumen, cari opsi yang menyingkirkan faktor lain atau menampilkan kelompok pembanding.",
      "Uji opsi asumsi dengan Negation Test: ingkari opsi tersebut; jika argumen langsung roboh, itulah jawabannya.",
      "Eliminasi cepat opsi yang memakai kata absolut ('pasti', 'selalu', 'satu-satunya') pada generalisasi berbasis sampel terbatas.",
    ],
    rangkumanSatuMenit:
      "Penalaran induktif menarik kecenderungan umum, hubungan kausal, atau evaluasi kekuatan argumen dari fakta-fakta spesifik. Kesimpulan induktif yang baik selalu proporsional terhadap sampel dan menghindari klaim absolut. Dalam mengevaluasi argumen kausal, bedakan korelasi dari sebab-akibat murni: pelemah terkuat memunculkan variabel perancu atau kausalitas terbalik, sedangkan penguat terkuat menyingkirkan faktor alternatif atau menghadirkan kelompok kontrol.",
    kartuIngat: [
      {
        depan: "Apa perbedaan utama standar kebenaran penalaran deduktif vs induktif?",
        belakang: "Deduktif dinilai sahih/tidak sahih (pasti benar jika premis benar); induktif dinilai kuat/lemah (probabilistik sesuai dukungan bukti).",
      },
      {
        depan: "Apa yang dimaksud sesat pikir Post Hoc Ergo Propter Hoc?",
        belakang: "Menganggap peristiwa A sebagai penyebab peristiwa B semata-mata karena A terjadi lebih dulu daripada B.",
      },
      {
        depan: "Bagaimana cara kerja Negation Test untuk mencari asumsi tersembunyi?",
        belakang: "Ingkari pernyataan kandidat; jika pengingkaran itu membuat kesimpulan argumen langsung runtuh, maka kandidat itu adalah asumsi wajib.",
      },
      {
        depan: "Apa ciri paling umum dari pernyataan yang paling melemahkan klaim kausal?",
        belakang: "Memunculkan variabel perancu (penyebab alternatif), kausalitas terbalik, atau contoh penyangkal di mana X terjadi tetapi Y tidak.",
      },
    ],
    latihanMiniIds: [
      "penalaran-induktif-01",
      "penalaran-induktif-02",
      "penalaran-induktif-03",
      "penalaran-induktif-04",
      "penalaran-induktif-05",
    ],
    topikTerkaitBerikutnya: "analitis",
    sumber: [
      {
        judul: "Keputusan Menteri PANRB Nomor 674 Tahun 2026 tentang Nilai Ambang Batas dan Kisi-Kisi SKD CPNS 2026",
        lembagaPenerbit: "Kementerian Pendayagunaan Aparatur Negara dan Reformasi Birokrasi RI",
        nomorDanTahun: "KepmenPANRB No. 674 Tahun 2026",
        isPrimer: true,
        dipakaiDiBab: ["konsep-inti", "penerapan-kasus"],
      },
      {
        judul: "Introduction to Logic",
        lembagaPenerbit: "Routledge (Irving M. Copi, Carl Cohen, Kenneth McMahon)",
        nomorDanTahun: "Edisi ke-14, 2014",
        isPrimer: false,
        dipakaiDiBab: ["konsep-inti", "kerangka-utama", "strategi-analisis"],
      },
      {
        judul: "Logika",
        lembagaPenerbit: "Rajawali Pers (Mundiri)",
        nomorDanTahun: "Cetakan ke-20, 2018",
        isPrimer: false,
        dipakaiDiBab: ["kerangka-utama"],
      },
    ],
  },

  // =========================================================================
  // 3. ANALITIS (TIU VERBAL)
  // =========================================================================
  {
    id: "analitis",
    subtes: "TIU",
    topik: "Analitis",
    judul: "Penalaran Analitis: Pemetaan Urutan, Posisi, dan Kendala",
    estimasiMenitBaca: 8,
    tujuanBelajar:
      "Menguasai teknik pemodelan visual (garis urutan, diagram melingkar, matriks distribusi, dan cabang syarat) untuk memecahkan soal penalaran analitis multi-kendala secara akurat dan cepat di ujian CAT SKD 2026.",
    isiBab: [
      {
        id: "konsep-inti",
        subjudul: "Karakteristik Soal Analitis dan Prinsip Tidak Menghafal di Kepala",
        kontenMarkdown:
          "**Penalaran analitis** dalam TIU Verbal SKD CPNS 2026 menguji kemampuan mengolah sekumpulan aturan atau syarat (*constraints*) secara serentak untuk menentukan urutan, posisi duduk, jadwal tugas, pengelompokan tim, atau perbandingan peringkat. Kesalahan terbesar peserta adalah mencoba menyusun seluruh syarat hanya di dalam ingatan tanpa menuliskannya di kertas buram.\n\n" +
          "Otak manusia memiliki kapasitas memori kerja terbatas (sekitar 4–5 potongan informasi aktif sekaligus), sementara soal analitis CPNS umumnya memuat 4 hingga 6 syarat yang saling mengunci. Oleh karena itu, prinsip pertama penalaran analitis adalah **eksternalisasi informasi**: segera terjemahkan kalimat syarat menjadi notasi singkat dan gambar diagram yang sesuai dalam 10–15 detik pertama.\n\n" +
          "Setiap syarat dalam soal analitis terbagi menjadi dua kategori besar: **syarat pasti/jangkar** (*fixed constraint*, misalnya 'A berada di urutan ke-2' atau 'F berhadapan dengan I') dan **syarat relatif/bersyarat** (*relative/conditional constraint*, misalnya 'B selesai sebelum D' atau 'Jika P dipilih maka Q tidak dipilih'). Urutan pengerjaan yang benar selalu dimulai dari syarat paling kaku/jangkar, lalu disusul syarat blok berdekatan, dan terakhir syarat larangan.\n\n" +
          "Selain itu, pahami bahwa tidak semua soal analitis menghasilkan satu susunan tunggal. Ada kalanya beberapa posisi tetap fleksibel (memiliki dua kemungkinan), namun pertanyaan soal menargetkan **posisi yang pasti terkunci** atau menanyakan **kemungkinan yang tidak mungkin terjadi**. Mengenali hal ini mencegah Anda membuang waktu memaksa satu urutan tunggal.",
        tabelRingkasan: {
          judul: "Pemilihan Diagram Visual Berdasarkan Tipe Soal Analitis",
          headers: ["Tipe Soal Analitis", "Diagram Terbaik", "Ciri Kata Kunci", "Fokus Utama"],
          rows: [
            ["Urutan Linear / Peringkat", "Garis slot bernomor (1-2-3-4-5)", "Lebih tinggi, sebelum, tercepat, di kiri", "Arah urutan konsisten (kecil→besar / awal→akhir)"],
            ["Posisi Melingkar", "Lingkaran berposisi (jam 12, 2, 4, 6, 8, 10)", "Meja bundar, berhadapan, sebelah kanan/kiri", "Semua menghadap pusat meja; cek pasangan berhadapan"],
            ["Penugasan / Jadwal / Atribut", "Tabel Matriks (baris × kolom)", "Hari Senin–Jumat, warna, divisi, mata pelajaran", "Tanda centang (✓) untuk pasti dan silang (×) untuk larangan"],
            ["Pemilihan Tim / Kombinasi", "Daftar kelompok + panah syarat (→)", "Jika A ikut maka B tidak ikut, minimal 2 orang", "Uji pelanggaran syarat per opsi jawaban"],
          ],
        },
        sitasiBab: "KepmenPANRB Nomor 674 Tahun 2026; Copi, Introduction to Logic (2014)",
      },
      {
        id: "kerangka-utama",
        subjudul: "Notasi Simbolik Standar untuk Menghemat Waktu",
        kontenMarkdown:
          "Agar proses pemetaan di kertas buram berlangsung kilat tanpa salah baca, gunakan sistem **notasi simbolik konsisten**. Hindari menulis nama lengkap seperti 'Andi', 'Budi', atau 'Citra'; cukup pakai inisial huruf kapital `A`, `B`, `C` (jika ada dua nama berawalan sama, pakai 2 huruf seperti `An` dan `Ar`).\n\n" +
          "Untuk urutan peringkat atau waktu, tetapkan satu konvensi arah sejak awal. Misalnya, gunakan tanda `>` untuk 'lebih awal/lebih tinggi/lebih besar' sehingga susunan dari kiri ke kanan selalu dari yang paling awal ke paling akhir. Bedakan tegas antara **lebih dulu** (`A > B`, bisa berjauhan) dengan **tepat sebelum** (`[A-B]`, membentuk satu blok tak terpisahkan).\n\n" +
          "Pada soal meja bundar dengan $n$ kursi genap (biasanya 6 atau 8 orang), setiap kursi memiliki pasangan **berhadapan** tepat sejauh $n/2$ langkah. Jika semua orang menghadap pusat meja, arah **sebelah kanan** seseorang adalah berlawanan arah jarum jam (dari sudut pandang pengamat di atas), sedangkan **sebelah kiri** adalah searah jarum jam. Jika ragu, bayangkan diri Anda duduk di kursi tersebut menghadap ke tengah lingkaran.\n\n" +
          "Pada soal matriks jadwal atau atribut, gunakan simbol `✓` untuk pasangan pasti dan `×` untuk pasangan terlarang. Setiap kali satu sel mendapat tanda `✓`, langsung isi `×` pada seluruh sel lain di baris dan kolom yang sama (untuk relasi satu-ke-satu). Efek domino ini biasanya langsung membuka posisi tersisa tanpa perlu menebak.",
        rumusAtauPola: [
          "A lebih dulu/tinggi dari B (jarak bebas): A > B",
          "A tepat sebelum B (blok berurutan): [A B]",
          "A bersebelahan dengan B (urutan bebas): [A B] atau [B A]",
          "A di antara B dan C (tepat di tengah): [B A C] atau [C A B]",
          "A tidak di posisi 1 atau 5: A ≠ 1, 5",
          "Syarat bersyarat: 'Jika A dipilih, B tidak dipilih' → (A → ¬B) ≡ (B → ¬A)",
          "Meja bundar genap n kursi: posisi k berhadapan dengan posisi (k + n/2) mod n",
        ],
        sitasiBab: "Mundiri, Logika (2018)",
      },
      {
        id: "penerapan-kasus",
        subjudul: "Menangani Percabangan Kasus dan Syarat Negatif",
        kontenMarkdown:
          "Soal analitis tingkat sulit (HOTS) biasanya tidak memberikan posisi angka secara langsung, melainkan serangkaian **syarat blok** dan **syarat selisih jarak** (misalnya 'R bertugas dua hari sebelum T'). Ketika tidak ada posisi jangkar absolut, strategi terbaik adalah **memilih syarat yang paling membatasi ruang gerak** (biasanya blok 2–3 orang atau pasangan berjarak tetap), lalu membuat daftar seluruh kemungkinan posisinya.\n\n" +
          "Sebagai contoh, jika terdapat 5 hari (Senin–Jumat), syarat 'R dua hari sebelum T' dan 'T bukan hari Jumat' hanya menyisakan dua skenario: Kasus 1 (`R=Senin, T=Rabu`) dan Kasus 2 (`R=Selasa, T=Kamis`). Dengan menuliskan kedua skenario tersebut secara paralel, lalu memasukkan syarat blok `[S Q]` (dua hari berurutan), Kasus 2 langsung gugur karena sisa harinya terpisah (Senin, Rabu, Jumat). Anda langsung menemukan satu-satunya solusi sahih dalam hitungan detik.\n\n" +
          "Waspadai pula perbedaan halus bahasa Indonesia yang sering menjebak: frasa **'di antara A dan B'** tanpa kata *tepat* bisa berarti ada orang lain di sela-selanya, kecuali pada meja bundar 3 posisi berurutan atau konteks yang secara jelas membatasi slot. Begitu pula frasa **'dua hari sebelum T'**: jika T hari Rabu (hari ke-3), maka dua hari sebelum T adalah Senin (hari ke-1, yakni $3 - 2 = 1$), bukan ada dua hari kosong di antaranya (yang berarti selisih 3 hari).",
        tabelRingkasan: {
          judul: "Prioritas Urutan Eksekusi Syarat di Kertas Buram",
          headers: ["Prioritas", "Jenis Syarat", "Contoh", "Alasan Diprioritaskan"],
          rows: [
            ["1 (Pertama)", "Posisi tetap / jangkar", "C duduk di kursi nomor 3", "Langsung mengunci slot di diagram"],
            ["2 (Kedua)", "Blok berdekatan / jarak tetap", "A tepat sebelum B; R 2 hari sebelum T", "Paling drastis mempersempit ruang gerak"],
            ["3 (Ketiga)", "Relasi urutan / berhadapan", "D lebih cepat dari E; F hadap I", "Menghubungkan antarblok yang sudah ada"],
            ["4 (Keempat)", "Larangan / syarat negatif", "P bukan Senin; J tidak sebelah I", "Menggugurkan cabang kasus yang tidak valid"],
          ],
        },
        sitasiBab: "KepmenPANRB Nomor 674 Tahun 2026",
      },
      {
        id: "strategi-analisis",
        subjudul: "Strategi Eliminasi Cepat untuk Soal Pilihan Ganda",
        kontenMarkdown:
          "Pada soal analitis berbentuk pemilihan tim atau jadwal dengan 5 pilihan jawaban yang menampilkan susunan lengkap, Anda **tidak perlu membangun seluruh solusi dari nol** jika soal menanyakan 'Susunan manakah yang memenuhi semua syarat?'. Gunakan teknik **Eliminasi Per Syarat**: ambil syarat yang paling mudah dicek secara visual (misalnya larangan posisi ujung atau blok berurutan), lalu sapu opsi A–E untuk mencoret opsi yang melanggar.\n\n" +
          "Biasanya syarat pertama mencoret 2 opsi, syarat kedua mencoret 2 opsi lagi, sehingga tersisa 1 jawaban benar dalam waktu kurang dari 25 detik. Namun, jika pertanyaan menanyakan elemen tunggal (seperti 'Siapakah yang duduk di urutan ke-3?' atau 'Siapakah yang berhadapan dengan H?'), maka pemetaan diagram di kertas buram adalah cara tercepat dan paling aman.\n\n" +
          "Terakhir, selalu periksa kembali arah pertanyaan sebelum mengklik jawaban. Banyak peserta sudah menyusun urutan dengan benar 100%, tetapi tertukar antara 'urutan kedua dari awal' dan 'urutan kedua dari akhir', atau antara 'tertinggi' dan 'terendah'. Beri panah label besar di ujung kiri dan kanan diagram Anda (misalnya `AWAL ← ... → AKHIR`).",
        rumusAtauPola: [
          "Soal 'Susunan mana yang benar?' → Gunakan Eliminasi Per Syarat langsung ke opsi A–E",
          "Soal 'Siapa di posisi X?' → Gambar diagram slot/lingkaran/matriks dengan jangkar dulu",
          "Label Ujung Diagram: Selalu tulis keterangan 'Awal/Tertinggi' di satu ujung agar tidak terbalik",
        ],
        sitasiBab: "KepmenPANRB Nomor 674 Tahun 2026",
      },
    ],
    contohTerpandu: [
      {
        soal: "Lima peserta ujian (Andi, Budi, Citra, Dika, dan Eka) menyelesaikan tes pada waktu berbeda. Budi selesai lebih dulu daripada Dika, tetapi setelah Andi. Citra selesai tepat sebelum Eka. Eka selesai lebih dulu daripada Andi. Siapakah yang selesai pada urutan ketiga?",
        kesulitan: "mudah",
        langkahPengerjaan: [
          "Tetapkan konvensi arah: kiri = selesai lebih awal (urutan 1), kanan = selesai lebih akhir (urutan 5).",
          "Dari syarat 1: A - B - D (Andi lebih dulu dari Budi, Budi lebih dulu dari Dika).",
          "Dari syarat 2: [C E] membentuk blok berurutan.",
          "Dari syarat 3: E lebih dulu dari A, sehingga blok [C E] berada di sebelah kiri A.",
          "Gabungkan seluruh rantai: C (1) - E (2) - A (3) - B (4) - D (5).",
          "Peserta pada urutan ketiga adalah Andi.",
        ],
        jawaban: "Andi",
        alasanPengecohSalah:
          "Opsi 'Budi' salah karena Budi berada di urutan ke-4 (setelah Andi). Opsi 'Eka' salah karena Eka berada di urutan ke-2 tepat setelah Citra.",
      },
      {
        soal: "Enam pegawai (F, G, H, I, J, K) duduk melingkar di meja bundar dengan enam kursi berjarak sama, semuanya menghadap ke pusat meja. F duduk berhadapan langsung dengan I. G duduk tepat di sebelah kanan F. H duduk di antara I dan G. K duduk berhadapan langsung dengan G. Siapakah yang duduk berhadapan langsung dengan H?",
        kesulitan: "sedang",
        langkahPengerjaan: [
          "Beri nomor kursi 1 sampai 6 searah jarum jam pada lingkaran (pasangan berhadapan: 1–4, 2–5, 3–6).",
          "Letakkan jangkar: F = kursi 1, maka I = kursi 4.",
          "Semua menghadap pusat meja: sebelah kanan kursi 1 adalah kursi 6, maka G = kursi 6.",
          "H duduk di antara I (4) dan G (6), sehingga H = kursi 5.",
          "K berhadapan dengan G (6), sehingga K = kursi 3.",
          "Tersisa kursi 2 untuk J. Pasangan berhadapan dengan H (kursi 5) adalah kursi 2, yaitu J.",
        ],
        jawaban: "J",
        alasanPengecohSalah:
          "Opsi 'K' salah karena K berhadapan dengan G, bukan H. Opsi 'F' salah karena F sudah berhadapan dengan I. Catatan penting: bahkan jika arah kiri-kanan dibalik, H tetap berhadapan dengan J.",
      },
      {
        soal: "Lima petugas piket (P, Q, R, S, T) dijadwalkan bertugas masing-masing satu hari dari Senin sampai Jumat. R bertugas dua hari sebelum T. P tidak boleh bertugas pada hari Senin atau Jumat. Q bertugas tepat satu hari setelah S. T tidak bertugas pada hari Jumat. Siapakah yang bertugas pada hari Selasa?",
        kesulitan: "HOTS",
        langkahPengerjaan: [
          "Beri nomor hari: Senin=1, Selasa=2, Rabu=3, Kamis=4, Jumat=5.",
          "Syarat jarak tetap: R = T - 2 dan T ≠ 5. Kemungkinan pasangan (R, T) hanya dua: Kasus 1 (R=1, T=3) atau Kasus 2 (R=2, T=4).",
          "Uji Kasus 2 (R=2, T=4): hari tersisa adalah 1, 3, 5. Tidak ada dua hari berurutan untuk blok [S Q]. Kasus 2 gugur.",
          "Uji Kasus 1 (R=1, T=3): hari tersisa adalah 2, 4, 5. Blok berurutan [S Q] hanya muat di 4 dan 5 (S=Kamis, Q=Jumat).",
          "Sisa hari adalah Selasa (2) untuk P. Cek syarat P ≠ 1 dan P ≠ 5: terpenuhi!",
          "Susunan tunggal sahih: Senin=R, Selasa=P, Rabu=T, Kamis=S, Jumat=Q. Jadi hari Selasa adalah P.",
        ],
        jawaban: "P",
        alasanPengecohSalah:
          "Opsi 'R' salah karena jika R=Selasa dan T=Kamis maka blok berurutan [S Q] tidak bisa ditempatkan. Opsi 'S' salah karena S harus berurutan dengan Q sehingga hanya bisa menempati Kamis–Jumat.",
      },
    ],
    jebakanUmum: [
      {
        judul: "Menghitung Selisih Hari/Urutan Secara Keliru",
        penjelasan:
          "Frasa 'dua hari sebelum Kamis' sering disalahartikan sebagai ada dua hari kosong di tengah (jadi Senin), padahal secara matematis 4 - 2 = 2 (Selasa).",
        caraMenghindari:
          "Konversi hari atau urutan ke angka 1, 2, 3, 4, 5 lalu lakukan pengurangan langsung.",
      },
      {
        judul: "Tertukar Arah Kiri dan Kanan pada Meja Bundar",
        penjelasan:
          "Peserta menggunakan arah kiri-kanan layar, bukan sudut pandang orang yang duduk menghadap ke pusat meja.",
        caraMenghindari:
          "Bayangkan diri Anda duduk di kursi tersebut menghadap titik tengah lingkaran; tangan kanan Anda mengarah berlawanan jarum jam.",
      },
      {
        judul: "Menganggap 'Sebelum' Berarti 'Tepat Sebelum'",
        penjelasan:
          "Ketika soal menulis 'B sebelum D', peserta langsung menempelkan B dan D bersebelahan sehingga melewatkan kemungkinan ada orang lain di antara mereka.",
        caraMenghindari:
          "Bedakan notasi: pakai `B > D` untuk urutan bebas dan `[B D]` khusus untuk kata 'tepat sebelum/bersebelahan'.",
      },
      {
        judul: "Terbalik Membaca Ujung Peringkat di Akhir",
        penjelasan:
          "Diagram sudah benar dari terendah ke tertinggi, tetapi peserta menjawab posisi ke-2 dari kiri saat soal meminta peringkat ke-2 tertinggi.",
        caraMenghindari:
          "Tulis label eksplisit di kedua ujung garis diagram sebelum mulai mengisi huruf.",
      },
    ],
    trikCepat: [
      "Selalu gambar slot kosong (misal 1-2-3-4-5 atau lingkaran 6 titik) di kertas buram sebelum membaca syarat ketiga.",
      "Mulai dari syarat paling kaku: posisi pasti → blok berdekatan → jarak tetap → larangan.",
      "Jika soal menanyakan 'Susunan manakah yang valid?', langsung eliminasi opsi A–E satu syarat demi satu syarat tanpa membangun diagram penuh.",
      "Pada matriks satu-ke-satu, setiap kali menandai centang (✓), segera silang (×) seluruh sisa baris dan kolomnya.",
      "Gunakan inisial 1 huruf kapital dan pisahkan percabangan kasus menjadi Kasus 1 dan Kasus 2 secara berdampingan agar tidak tumpang tindih.",
    ],
    rangkumanSatuMenit:
      "Penalaran analitis adalah permainan memetakan syarat ke dalam diagram yang tepat: garis slot untuk urutan linear, lingkaran untuk meja bundar, dan matriks untuk penugasan/jadwal. Eksekusi syarat dari yang paling kaku (posisi pasti dan blok berdekatan) hingga syarat larangan, bedakan tegas antara 'sebelum' dan 'tepat sebelum', serta gunakan eliminasi per syarat untuk soal pilihan susunan lengkap.",
    kartuIngat: [
      {
        depan: "Pada meja bundar 6 kursi menghadap ke tengah, kursi nomor 1 berhadapan dengan nomor berapa dan sisi kanannya nomor berapa (jika penomoran searah jarum jam)?",
        belakang: "Berhadapan dengan kursi 4; sebelah kanannya adalah kursi 6.",
      },
      {
        depan: "Apa urutan prioritas memasukkan syarat ke dalam diagram analitis?",
        belakang: "1) Posisi tetap/jangkar, 2) Blok berdekatan/jarak tetap, 3) Urutan relatif, 4) Larangan/negatif.",
      },
      {
        depan: "Apa beda makna 'A selesai sebelum B' dengan 'A selesai tepat sebelum B'?",
        belakang: "'Sebelum' memperbolehkan ada unsur lain di antara A dan B; 'tepat sebelum' berarti A dan B membentuk blok bersebelahan [A B].",
      },
      {
        depan: "Kapan teknik Eliminasi Per Syarat lebih cepat daripada menggambar diagram penuh?",
        belakang: "Ketika kelima opsi jawaban sudah menyajikan susunan lengkap dan soal menanyakan susunan mana yang memenuhi seluruh syarat.",
      },
    ],
    latihanMiniIds: [
      "analitis-01",
      "analitis-02",
      "analitis-03",
      "analitis-04",
      "analitis-05",
    ],
    topikTerkaitBerikutnya: "berhitung",
    sumber: [
      {
        judul: "Keputusan Menteri PANRB Nomor 674 Tahun 2026 tentang Nilai Ambang Batas dan Kisi-Kisi SKD CPNS 2026",
        lembagaPenerbit: "Kementerian Pendayagunaan Aparatur Negara dan Reformasi Birokrasi RI",
        nomorDanTahun: "KepmenPANRB No. 674 Tahun 2026",
        isPrimer: true,
        dipakaiDiBab: ["konsep-inti", "penerapan-kasus", "strategi-analisis"],
      },
      {
        judul: "Introduction to Logic",
        lembagaPenerbit: "Routledge (Irving M. Copi, Carl Cohen, Kenneth McMahon)",
        nomorDanTahun: "Edisi ke-14, 2014",
        isPrimer: false,
        dipakaiDiBab: ["konsep-inti"],
      },
      {
        judul: "Logika",
        lembagaPenerbit: "Rajawali Pers (Mundiri)",
        nomorDanTahun: "Cetakan ke-20, 2018",
        isPrimer: false,
        dipakaiDiBab: ["kerangka-utama"],
      },
    ],
  },

  // =========================================================================
  // 4. BERHITUNG (TIU NUMERIK)
  // =========================================================================
  {
    id: "berhitung",
    subtes: "TIU",
    topik: "Berhitung",
    judul: "Kemampuan Berhitung: Operasi Bilangan, Pecahan, Persen, dan Aljabar Cepat",
    estimasiMenitBaca: 9,
    tujuanBelajar:
      "Menguasai urutan operasi hitung, konversi pecahan-desimal-persen istimewa, sifat distributif dan identitas aljabar, serta teknik estimasi angka satuan agar mampu menyelesaikan soal berhitung TIU Numerik dengan cepat dan nol kesalahan hitung.",
    isiBab: [
      {
        id: "konsep-inti",
        subjudul: "Urutan Operasi Hitung dan Konversi Pecahan-Persen Istimewa",
        kontenMarkdown:
          "Subtopik **Berhitung** pada TIU Numerik SKD CPNS 2026 menguji kecepatan dan ketelitian dalam mengolah operasi aritmetika dasar yang meliputi bilangan bulat, pecahan biasa dan campuran, desimal, persentase, perpangkatan, dan bentuk akar. Pada ujian CAT tanpa kalkulator, peserta yang menghitung secara mentah dari kiri ke kanan akan kehabisan waktu, sedangkan peserta yang mengenali **struktur bilangan** dapat menyelesaikannya dalam 15–30 detik.\n\n" +
          "Fondasi pertama yang tidak boleh dilanggar adalah **hierarki operasi (Kabataku/PEMDAS)**: kerjakan operasi di dalam tanda kurung terlebih dahulu, diikuti perpangkatan/akar, lalu perkalian dan pembagian setara dari kiri ke kanan, dan terakhir penjumlahan serta pengurangan setara dari kiri ke kanan. Kesalahan tanda minus pada operasi bertingkat sering menjadi sumber kehilangan 5 poin yang sangat disayangkan.\n\n" +
          "Fondasi kedua adalah **hafalan konversi pecahan istimewa ke desimal dan persen**. Dalam soal CPNS, angka seperti $12{,}5\%$, $37{,}5\%$, $66{,}67\%$, atau $83{,}33\%$ hampir selalu dipasangkan dengan bilangan kelipatan penyebutnya (misalnya kelipatan 8, 6, atau 3). Mengubah $37{,}5\\% \\times 480$ menjadi $\\frac{3}{8} \\times 480 = 3 \\times 60 = 180$ jauh lebih cepat dan minim salah koma dibanding mengalikan $0{,}375 \\times 480$ secara bersusun.",
        tabelRingkasan: {
          judul: "Tabel Konversi Pecahan, Desimal, dan Persen Istimewa Wajib Hafal",
          headers: ["Pecahan", "Desimal", "Persen", "Pecahan", "Desimal", "Persen"],
          rows: [
            ["1/2", "0,5", "50%", "1/6", "0,1667...", "16,67%"],
            ["1/3", "0,333...", "33,33%", "5/6", "0,8333...", "83,33%"],
            ["2/3", "0,666...", "66,67%", "1/8", "0,125", "12,5%"],
            ["1/4", "0,25", "25%", "3/8", "0,375", "37,5%"],
            ["3/4", "0,75", "75%", "5/8", "0,625", "62,5%"],
            ["1/5", "0,2", "20%", "7/8", "0,875", "87,5%"],
            ["1/9", "0,111...", "11,11%", "1/16", "0,0625", "6,25%"],
          ],
        },
        sitasiBab: "Kemendikbudristek, Buku Matematika SMP/MTs (2022)",
      },
      {
        id: "kerangka-utama",
        subjudul: "Sifat Distributif, Identitas Aljabar, Pangkat, dan Akar",
        kontenMarkdown:
          "Pembuat soal TIU Numerik jarang menuntut Anda mengkuadratkan bilangan tiga digit secara manual. Sebaliknya, mereka menyembunyikan **identitas aljabar** dan **sifat distributif** di balik angka-angka besar. Setiap kali Anda melihat selisih dua bilangan kuadrat seperti $125^2 - 75^2$, langsung aktifkan rumus selisih kuadrat $(a - b)(a + b)$.\n\n" +
          "Demikian pula ketika muncul pola perkalian berulang dengan faktor yang sama, seperti $0{,}72 \\times 1{,}25 + 0{,}72 \\times 0{,}75$, keluarkan faktor sekutu menggunakan sifat distributif: $0{,}72 \\times (1{,}25 + 0{,}75) = 0{,}72 \\times 2 = 1{,}44$. Teknik pemfaktoran ini memangkas waktu hitung hingga 80% dan menurunkan risiko salah tulis.\n\n" +
          "Untuk bilangan berpangkat dan akar, kuasai hukum eksponen dasar: perkalian basis sama menjumlahkan pangkat ($a^m \\times a^n = a^{m+n}$), pembagian mengurangkan pangkat ($a^m / a^n = a^{m-n}$), dan pangkat negatif berarti kebalikan ($a^{-n} = 1/a^n$). Untuk akar desimal, pastikan jumlah angka di belakang koma genap saat diakarkan pangkat dua (misalnya $\\sqrt{0{,}0064} = 0{,}08$, karena 4 angka desimal dibagi 2 menjadi 2 angka desimal).",
        rumusAtauPola: [
          "Sifat Distributif: (a × b) + (a × c) = a × (b + c)",
          "Selisih Kuadrat: a² - b² = (a - b)(a + b)",
          "Kuadrat Jumlah & Selisih: (a ± b)² = a² ± 2ab + b²",
          "Operasi Pecahan: (a/b) ± (c/d) = (ad ± bc)/(bd)  dan  (a/b) ÷ (c/d) = (a/b) × (d/c)",
          "Persen dari Bilangan: p% × N = (p/100) × N  dan  a% dari b = b% dari a",
          "Hukum Eksponen: aᵐ · aⁿ = aᵐ⁺ⁿ ; aᵐ / aⁿ = aᵐ⁻ⁿ ; (aᵐ)ⁿ = aᵐⁿ ; a⁰ = 1 (a ≠ 0)",
          "Hukum Akar: √(a × b) = √a × √b  dan  √(a / b) = √a / √b",
        ],
        sitasiBab: "Kemendikbudristek, Buku Matematika SMP/MTs & SMA/MA (2022)",
      },
      {
        id: "penerapan-kasus",
        subjudul: "Teknik Manipulasi Desimal, Persen Bolak-Balik, dan Penyederhanaan",
        kontenMarkdown:
          "Salah satu trik paling ampuh dalam berhitung adalah sifat komutatif persen: **$a\\%$ dari $b$ selalu sama dengan $b\\%$ dari $a$**. Sebagai contoh, menghitung $16\\%$ dari $25$ jauh lebih mudah jika dibalik menjadi $25\\%$ dari $16$, yaitu $\\frac{1}{4} \\times 16 = 4$. Sifat ini berlaku karena $\\frac{a}{100} \\times b = \\frac{b}{100} \\times a$.\n\n" +
          "Pada pembagian desimal seperti $\\frac{1{,}44}{0{,}18}$, geser koma pembilang dan penyebut ke kanan dengan jumlah langkah yang **sama** (keduanya dikali 100) menjadi $\\frac{144}{18} = 8$. Jangan pernah menggeser koma dengan jumlah berbeda antara atas dan bawah. Untuk perkalian desimal seperti $0{,}25 \\times 0{,}4$, kalikan bilangan bulatnya dulu ($25 \\times 4 = 100$), lalu hitung total angka di belakang koma ($2 + 1 = 3$ angka) sehingga hasilnya $0{,}100 = 0{,}1$.\n\n" +
          "Pada penjumlahan pecahan campuran seperti $4\\frac{2}{3} + 3\\frac{5}{6} - 2\\frac{1}{2}$, pisahkan bagian bulat dan bagian pecahan: $(4 + 3 - 2) + (\\frac{2}{3} + \\frac{5}{6} - \\frac{1}{2}) = 5 + \\frac{4 + 5 - 3}{6} = 5 + \\frac{6}{6} = 6$. Memisahkan bilangan bulat menghindari angka pembilang yang membengkak.",
        tabelRingkasan: {
          judul: "Strategi Penyederhanaan Cepat per Jenis Operasi",
          headers: ["Bentuk Soal", "Cara Lambat (Hindari)", "Cara Cepat (Rekomendasi)"],
          rows: [
            ["Perkalian dengan 5, 25, 125", "Perkalian bersusun penuh", "×5 = ×10÷2; ×25 = ×100÷4; ×125 = ×1000÷8"],
            ["Pembagian desimal a/b", "Bagi kurung dengan koma", "Kalikan pembilang & penyebut dengan 10ⁿ hingga bulat"],
            ["Selisih kuadrat besar", "Menghitung a² dan b² terpisah", "Faktorkan menjadi (a - b)(a + b)"],
            ["Pecahan berulang sama faktor", "Menghitung tiap suku lalu jumlah", "Tarik faktor sekutu a(b + c)"],
          ],
        },
        sitasiBab: "Kemendikbudristek, Buku Matematika SMP/MTs (2022)",
      },
      {
        id: "strategi-analisis",
        subjudul: "Teknik Estimasi, Digit Satuan, dan Pembulatan Aman",
        kontenMarkdown:
          "Ketika opsi jawaban pada layar CAT memiliki jarak yang cukup lebar atau memiliki angka satuan yang berbeda-beda, Anda sering kali tidak perlu menghitung hingga digit terakhir. Manfaatkan tiga teknik validasi cepat: **cek digit satuan**, **estimasi batas atas-bawah**, dan **cek jumlah angka desimal**.\n\n" +
          "Teknik **cek digit satuan** sangat efektif untuk penjumlahan, pengurangan, dan perkalian bilangan bulat. Misalnya, hasil dari $47 \\times 38 + 19$ pasti memiliki digit satuan yang sama dengan $(7 \\times 8) + 9 = 56 + 9 = 65$, yaitu berakhiran **5**. Jika hanya ada satu opsi yang berakhiran 5 dan besarannya masuk akal, Anda bisa memilihnya dengan percaya diri.\n\n" +
          "Teknik **estimasi pembulatan** bekerja luar biasa pada soal persen dan pecahan kompleks. Misalnya, untuk memperkirakan $49{,}8\\% \\times 398$, bulatkan menjadi $50\\% \\times 400 = 200$, lalu sadari bahwa hasil aslinya pasti sedikit di bawah 200 (tepatnya $198{,}204$). Jika hanya satu opsi yang berada di kisaran $198$, tidak perlu menghitung perkalian empat digit secara manual.\n\n" +
          "Namun, berhati-hatilah: jika dua opsi sangat berdekatan (misalnya $198{,}204$ dan $198{,}402$), jangan mengandalkan estimasi kasar. Gunakan kombinasi estimasi untuk mencoret 3 opsi jauh, lalu hitung eksak digit terakhir atau faktor sederhana untuk membedakan 2 opsi tersisa.",
        rumusAtauPola: [
          "Cek Digit Satuan: Hitung operasi hanya pada digit terakhir tiap bilangan bulat",
          "Estimasi Pembulatan: Bulatkan ke kelipatan 10/100 terdekat dan catat arah pembulatan (naik/turun)",
          "Cek Posisi Koma: Total digit belakang koma pada perkalian = jumlah digit desimal kedua faktor",
        ],
        sitasiBab: "KepmenPANRB Nomor 674 Tahun 2026",
      },
    ],
    contohTerpandu: [
      {
        soal: "Hasil dari 37,5% × 480 + (5/8) × 160 adalah...",
        kesulitan: "mudah",
        langkahPengerjaan: [
          "Konversi persen istimewa: 37,5% = 3/8.",
          "Hitung suku pertama: (3/8) × 480 = 3 × (480 ÷ 8) = 3 × 60 = 180.",
          "Hitung suku kedua: (5/8) × 160 = 5 × (160 ÷ 8) = 5 × 20 = 100.",
          "Jumlahkan kedua hasil: 180 + 100 = 280.",
        ],
        jawaban: "280",
        alasanPengecohSalah:
          "Pengecoh 260 biasanya muncul akibat salah mengira 37,5% = 1/3 atau salah membagi 480 ÷ 8. Pengecoh 320 muncul jika suku pertama salah dihitung sebagai 220.",
      },
      {
        soal: "Nilai dari (125² - 75²) / (25 × 8) adalah...",
        kesulitan: "sedang",
        langkahPengerjaan: [
          "Gunakan identitas selisih kuadrat a² - b² = (a - b)(a + b) pada pembilang.",
          "125² - 75² = (125 - 75)(125 + 75) = 50 × 200 = 10.000.",
          "Hitung penyebut: 25 × 8 = 200.",
          "Bagi pembilang dengan penyebut: (50 × 200) / 200 = 50 (angka 200 langsung saling mencoret).",
        ],
        jawaban: "50",
        alasanPengecohSalah:
          "Pengecoh 25 muncul jika peserta mengira 125² - 75² = (125 - 75)² = 50² = 2.500 lalu membaginya dengan 100. Pengecoh 100 muncul jika penyebut salah dihitung 25 × 4.",
      },
      {
        soal: "Hasil dari (0,72 × 1,25 + 0,72 × 0,75) / (0,36 × 0,5) adalah...",
        kesulitan: "HOTS",
        langkahPengerjaan: [
          "Terapkan sifat distributif pada pembilang dengan mengeluarkan faktor sekutu 0,72: 0,72 × (1,25 + 0,75) = 0,72 × 2 = 1,44.",
          "Hitung penyebut: 0,36 × 0,5 = 0,18.",
          "Kalikan pembilang dan penyebut dengan 100 agar bebas koma: 144 / 18.",
          "Sederhanakan: 144 ÷ 18 = 8 (atau lebih cepat: 0,72/0,36 = 2, dan 2/0,5 = 4, sehingga 2 × 4 = 8).",
        ],
        jawaban: "8",
        alasanPengecohSalah:
          "Pengecoh 4 muncul akibat salah membagi 2 dengan 0,5 (mengira 2 ÷ 0,5 = 1 padahal 4). Pengecoh 0,8 muncul karena salah menggeser tanda koma desimal.",
      },
    ],
    jebakanUmum: [
      {
        judul: "Melanggar Urutan Operasi Hitung (Kabataku)",
        penjelasan:
          "Menghitung 12 + 8 × 5 sebagai 20 × 5 = 100 padahal perkalian harus didahulukan menjadi 12 + 40 = 52.",
        caraMenghindari:
          "Beri tanda kurung imajiner pada setiap perkalian dan pembagian sebelum melakukan penjumlahan atau pengurangan.",
      },
      {
        judul: "Mengira (a - b)² Sama dengan a² - b²",
        penjelasan:
          "Kesalahan aljabar klasik saat menyederhanakan 125² - 75² menjadi 50² = 2.500, padahal seharusnya (125 - 75)(125 + 75) = 10.000.",
        caraMenghindari:
          "Ingat selalu bahwa selisih dua kuadrat memiliki DUA faktor: selisih dikali jumlah.",
      },
      {
        judul: "Salah Menempatkan Koma pada Pembagian atau Akar Desimal",
        penjelasan:
          "Mengira 2 ÷ 0,5 = 1 atau √0,4 = 0,2 (padahal 0,2² = 0,04, bukan 0,4).",
        caraMenghindari:
          "Ubah desimal menjadi pecahan (0,5 = 1/2, maka 2 ÷ 1/2 = 2 × 2 = 4) dan pastikan jumlah digit desimal genap sebelum diakarkan.",
      },
      {
        judul: "Mencoret Suku Penjumlahan pada Pecahan",
        penjelasan:
          "Mencoret angka 5 pada (5 + 10) / 5 menjadi 10, padahal pembilang harus dibagi seluruh sukunya: (5/5) + (10/5) = 1 + 2 = 3.",
        caraMenghindari:
          "Hanya coret faktor pengali (setelah difaktorkan), jangan pernah mencoret suku yang dipisahkan tanda + atau -.",
      },
    ],
    trikCepat: [
      "Hafalkan pecahan per-8 (12,5%; 37,5%; 62,5%; 87,5%) dan per-6 (16,67%; 83,33%) untuk mengubah persen rumit menjadi pembagian sederhana.",
      "Gunakan sifat a% dari b = b% dari a (contoh: 18% × 50 = 50% × 18 = 9).",
      "Cari faktor sekutu terlebih dahulu sebelum mengalikan angka desimal panjang (sifat distributif).",
      "Pada perkalian cepat: ×5 = bagi 2 lalu kali 10; ×25 = bagi 4 lalu kali 100; ÷0,25 = kali 4.",
      "Cek digit satuan dan estimasi pembulatan untuk mengeliminasi opsi yang jauh dalam 10 detik.",
    ],
    rangkumanSatuMenit:
      "Kunci berhitung cepat di TIU Numerik bukan kecepatan coret-coretan manual, melainkan ketajaman mengenali pola: patuhi urutan operasi Kabataku, ubah persen istimewa ke pecahan (per-8, per-6, per-3), manfaatkan sifat distributif a(b+c) serta selisih kuadrat (a-b)(a+b), geser koma secara seimbang pada pembagian desimal, dan gunakan cek digit satuan serta estimasi untuk menghemat waktu.",
    kartuIngat: [
      {
        depan: "Berapa bentuk pecahan biasa dari 12,5%, 37,5%, 62,5%, dan 87,5%?",
        belakang: "Berturut-turut 1/8, 3/8, 5/8, dan 7/8.",
      },
      {
        depan: "Bagaimana rumus faktorisasi cepat untuk a² - b²?",
        belakang: "a² - b² = (a - b)(a + b).",
      },
      {
        depan: "Mengapa 24% dari 50 bisa dihitung sebagai 50% dari 24?",
        belakang: "Karena sifat komutatif perkalian: (24/100) × 50 = (50/100) × 24 = 12.",
      },
      {
        depan: "Berapa hasil dari √0,0081?",
        belakang: "0,09 (4 angka di belakang koma diakarkan menjadi 2 angka di belakang koma, dan √81 = 9).",
      },
    ],
    latihanMiniIds: [
      "berhitung-01",
      "berhitung-02",
      "berhitung-03",
      "berhitung-04",
      "berhitung-05",
    ],
    topikTerkaitBerikutnya: "deret-angka",
    sumber: [
      {
        judul: "Keputusan Menteri PANRB Nomor 674 Tahun 2026 tentang Nilai Ambang Batas dan Kisi-Kisi SKD CPNS 2026",
        lembagaPenerbit: "Kementerian Pendayagunaan Aparatur Negara dan Reformasi Birokrasi RI",
        nomorDanTahun: "KepmenPANRB No. 674 Tahun 2026",
        isPrimer: true,
        dipakaiDiBab: ["strategi-analisis"],
      },
      {
        judul: "Matematika untuk SMP/MTs Kelas VII, VIII, dan IX",
        lembagaPenerbit: "Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi RI",
        nomorDanTahun: "Kurikulum Merdeka, 2022",
        isPrimer: true,
        dipakaiDiBab: ["konsep-inti", "kerangka-utama", "penerapan-kasus"],
      },
    ],
  },

  // =========================================================================
  // 5. DERET ANGKA (TIU NUMERIK)
  // =========================================================================
  {
    id: "deret-angka",
    subtes: "TIU",
    topik: "Deret angka",
    judul: "Deret Angka: Mengenali Pola Lapis Tunggal, Bertingkat, dan Larik",
    estimasiMenitBaca: 8,
    tujuanBelajar:
      "Mampu mengidentifikasi pola barisan aritmetika, geometri, bertingkat dua lapis, selang-seling (larik), Fibonacci, kuadrat/kubik, serta kombinasi operasi secara sistematis dan cepat sesuai kisi-kisi TIU Numerik SKD 2026.",
    isiBab: [
      {
        id: "konsep-inti",
        subjudul: "Prinsip Pembacaan Pola Barisan Bilangan",
        kontenMarkdown:
          "Soal **deret angka** (secara matematis disebut barisan bilangan) dalam TIU Numerik SKD CPNS 2026 menguji kepekaan mengenali aturan perubahan yang konsisten dari satu suku ke suku berikutnya. Di atas kertas, setiap deret CPNS selalu dibangun dari aturan yang **teratur, tunggal, dan dapat diverifikasi minimal pada tiga transisi berturut-turut**.\n\n" +
          "Langkah pertama sebelum menghitung apa pun adalah **memindai kontur pertumbuhan deret** dalam 3 detik. Apakah angkanya naik perlahan (indikasi penjumlahan/aritmetika), melonjak sangat cepat (indikasi perkalian/geometri/pangkat), naik-turun secara bergantian (indikasi selang-seling atau operasi campuran +/-), atau sempat stagnan lalu naik (indikasi Fibonacci atau perkalian pecahan)?\n\n" +
          "Membaca kontur pertumbuhan sejak awal langsung mengeliminasi 70% dugaan yang salah. Misalnya, pada deret `3, 5, 11, 29, 83, ...`, lonjakan dari 29 ke 83 hampir tiga kali lipat, sehingga mustahil hanya penjumlahan konstan; pasti melibatkan rasio perkalian ×3 atau beda geometri. Sebaliknya, pada deret `5, 64, 9, 32, 13, 16, ...`, angka naik-turun drastis berulang—itu sinyal kuat adanya **dua subderet yang disisipkan selang-seling**.",
        tabelRingkasan: {
          judul: "Katalog 7 Pola Utama Deret Angka SKD CPNS",
          headers: ["Jenis Pola", "Ciri Visual di Soal", "Contoh Barisan", "Aturan Pembentuk"],
          rows: [
            ["1 Lapis Aritmetika", "Naik/turun stabil dan perlahan", "7, 13, 19, 25, 31", "Tetap +6 tiap langkah"],
            ["1 Lapis Geometri", "Lonjakan cepat atau mengecil teratur", "3, 6, 12, 24, 48", "Tetap ×2 tiap langkah"],
            ["2 Lapis (Bertingkat)", "Beda antar-suku ikut membentuk pola", "4, 7, 12, 19, 28", "Beda lapis 1: +3, +5, +7, +9 (lapis 2: +2)"],
            ["Selang-Seling (2/3 Larik)", "Angka naik-turun atau panjang ≥ 7 suku", "5, 64, 9, 32, 13, 16", "Larik 1 (+4): 5,9,13; Larik 2 (÷2): 64,32,16"],
            ["Fibonacci / Jumlah Suku", "Suku baru = jumlah 2 suku sebelumnya", "2, 3, 5, 8, 13, 21", "Uₙ = Uₙ₋₁ + Uₙ₋₂"],
            ["Kuadrat / Kubik ± k", "Dekat dengan 1,4,9,16,25 atau 1,8,27,64", "2, 5, 10, 17, 26", "n² + 1 (untuk n = 1, 2, 3, 4, 5)"],
            ["Kombinasi 2 Operasi", "Lonjakan besar dengan sisa konstan", "2, 5, 11, 23, 47", "×2 + 1 berulang tiap langkah"],
          ],
        },
        sitasiBab: "Kemendikbudristek, Buku Matematika SMA/MA (2022)",
      },
      {
        id: "kerangka-utama",
        subjudul: "Rumus Barisan dan Teknik Bedah Lapis Bertingkat",
        kontenMarkdown:
          "Ketika pola satu lapis belum terlihat, metode diagnostik terkuat adalah **mencari selisih (beda) lapis pertama**, lalu jika masih berubah, cari **beda lapis kedua** atau **rasio antar-beda**. Pada deret bertingkat kuadratik, beda lapis keduanya selalu konstan. Sedangkan pada deret kombinasi seperti `3, 5, 11, 29, 83`, beda lapis pertamanya (`+2, +6, +18, +54`) membentuk barisan geometri dengan rasio ×3.\n\n" +
          "Peserta juga sangat disarankan menghafal daftar **bilangan kuadrat** ($1^2$ hingga $20^2$), **bilangan kubik** ($1^3$ hingga $10^3$), serta **bilangan prima** ($2, 3, 5, 7, 11, 13, 17, 19, 23, 29$). Banyak soal deret HOTS menggunakan bilangan prima sebagai selisih lapis pertama (misalnya `+2, +3, +5, +7, +11`) atau menyisipkan pola $n^3 - 1$ (`0, 7, 26, 63, 124`).\n\n" +
          "Untuk deret pecahan seperti $\\frac{1}{2}, \\frac{2}{5}, \\frac{3}{8}, \\frac{4}{11}, \\dots$, jangan langsung diubah ke desimal. Pisahkan terlebih dahulu **pola pembilang** (`1, 2, 3, 4` → `+1`) dan **pola penyebut** (`2, 5, 8, 11` → `+3`). Jika salah satu pecahan tampak ganjil (misalnya $\\frac{1}{2}$ di tengah penyebut besar), curigai bahwa pecahan tersebut sudah disederhanakan dari bentuk aslinya (misalnya $\\frac{4}{8}$).",
        rumusAtauPola: [
          "Barisan Aritmetika: Uₙ = a + (n - 1)b",
          "Barisan Geometri: Uₙ = a · rⁿ⁻¹",
          "Aritmetika Tingkat 2: b₁, b₂, b₃ membentuk beda tetap c (selisih lapis ke-2 konstan)",
          "Fibonacci Standar: Uₙ = Uₙ₋₁ + Uₙ₋₂ (bisa dimodifikasi: Uₙ = Uₙ₋₁ + Uₙ₋₂ + k)",
          "Pola Larik-2: Pisahkan indeks ganjil (U₁, U₃, U₅, ...) dan indeks genap (U₂, U₄, U₆, ...)",
          "Pola Larik-3: Pisahkan (U₁, U₄, U₇), (U₂, U₅, U₈), dan (U₃, U₆, U₉)",
          "Bilangan Kuadrat Penting: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225",
          "Bilangan Kubik Penting: 1, 8, 27, 64, 125, 216, 343, 512, 729, 1000",
        ],
        sitasiBab: "Kemendikbudristek, Buku Matematika SMA/MA (2022)",
      },
      {
        id: "penerapan-kasus",
        subjudul: "Menangani Deret Rumpang di Tengah dan Deret Campuran Huruf-Angka",
        kontenMarkdown:
          "Tidak semua soal deret menanyakan satu atau dua suku di ujung kanan. Beberapa soal SKD 2026 menempatkan **tanda tanya di tengah barisan** (misalnya `4, 9, ..., 25, 36`) atau meminta Anda menemukan **satu angka yang salah** (tidak mengikuti pola) di dalam barisan.\n\n" +
          "Pada deret rumpang di tengah, jangan menebak hanya dari dua angka di sebelah kiri. Selalu uji kecocokan pola dari **kedua sisi** (kiri menuju tengah dan tengah menuju kanan). Pola hanya sah apabila jembatan yang Anda isi menyambung mulus dengan seluruh suku di sebelah kanannya.\n\n" +
          "Pada deret yang meminta mencari **angka yang salah**, hitung semua selisih antar-suku dari kiri ke kanan. Jika satu angka salah, biasanya akan muncul **dua selisih berurutan yang aneh** (satu terlalu besar dan tetangganya terlalu kecil dengan besar penyimpangan yang sama), dan jumlah kedua selisih aneh tersebut sama dengan jumlah dua selisih normal. Angka yang terjepit di antara dua selisih aneh itulah tersangkanya.\n\n" +
          "Apabila muncul **deret huruf** (sebagai variasi seri), langsung konversi huruf ke urutan angka alfabet (A=1, E=5, J=10, O=15, T=20, Y=25 sebagai patokan jangkar `EJOTY`), lalu pecahkan persis seperti deret angka biasa.",
        rumusAtauPola: [
          "Jangkar Alfabet EJOTY: E=5, J=10, O=15, T=20, Y=25",
          "Deret Rumpang Tengah: Wajib verifikasi transisi masuk (kiri→?) DAN transisi keluar (?→kanan)",
          "Deteksi 1 Angka Salah: Cari angka yang terjepit di antara 2 selisih menyimpang",
        ],
        sitasiBab: "KepmenPANRB Nomor 674 Tahun 2026",
      },
      {
        id: "strategi-analisis",
        subjudul: "Algoritma Pencarian Pola 20 Detik di Kertas Buram",
        kontenMarkdown:
          "Agar tidak buntu menatap deret terlalu lama saat ujian, gunakan **algoritma pemindaian 4 tahap berurutan** berikut ini:\n\n" +
          "**Tahap 1 (Detik 1–5): Cek Panjang & Kontur.** Jika jumlah suku 7 atau lebih dan angkanya naik-turun, langsung uji pola **larik 2** (lompat 1 suku) atau **larik 3** (lompat 2 suku). Jika angkanya monoton naik/turun, lanjut ke Tahap 2.\n\n" +
          "**Tahap 2 (Detik 6–12): Tulis Selisih Lapis 1.** Tulis tanda `+` atau `-` di bawah celah antar-suku. Jika belum konstan, cek apakah selisihnya merupakan bilangan prima, kuadrat, kelipatan, atau membentuk pola di lapis ke-2.\n\n" +
          "**Tahap 3 (Detik 13–18): Uji Rasio / Kombinasi Operasi.** Jika selisih membesar cepat, uji perkalian sederhana (`×2`, `×3`, `×2+1`, `×2-1`, `×3-4`) atau cek apakah setiap suku adalah jumlah dua suku sebelumnya (Fibonacci).\n\n" +
          "**Tahap 4 (Detik 19–25): Intip Pilihan Jawaban.** Opsi jawaban sering memberi petunjuk krusial tentang skala angka berikutnya (misalnya apakah hasilnya ratusan atau puluhan, apakah genap atau ganjil). Jika dalam 45 detik pola belum juga ditemukan, tandai ragu-ragu, pilih estimasi terbaik, dan lanjut ke soal berikutnya agar tidak memakan waktu soal lain.",
        rumusAtauPola: [
          "Aturan Emas: Minimal 3 transisi cocok sebelum menetapkan pola final",
          "Cek Cepat Larik: Deret panjang ≥ 7 suku dengan arah bolak-balik → 80% adalah larik 2 atau 3",
          "Batas Waktu: Maksimal 45 detik per soal deret sebelum pindah sementara",
        ],
        sitasiBab: "KepmenPANRB Nomor 674 Tahun 2026",
      },
    ],
    contohTerpandu: [
      {
        soal: "Tentukan angka berikutnya pada deret: 4, 7, 12, 19, 28, ...",
        kesulitan: "mudah",
        langkahPengerjaan: [
          "Tulis selisih lapis pertama: 7-4 = +3; 12-7 = +5; 19-12 = +7; 28-19 = +9.",
          "Amati selisih lapis kedua: +3 ke +5 (+2), +5 ke +7 (+2), +7 ke +9 (+2). Pola konstan +2 (bilangan ganjil berurutan).",
          "Selisih berikutnya adalah 9 + 2 = +11.",
          "Suku berikutnya: 28 + 11 = 39. (Verifikasi pola lain: n² + 3 → 6² + 3 = 39).",
        ],
        jawaban: "39",
        alasanPengecohSalah:
          "Pengecoh 37 muncul jika peserta keliru mengira selisih tetap +9. Pengecoh 40 muncul jika peserta mengira selisih lapis pertama bilangan prima (+3, +5, +7, +11) tanpa memperhatikan bahwa angka 9 bukan prima.",
      },
      {
        soal: "Tentukan dua angka berikutnya pada deret: 5, 64, 9, 32, 13, 16, 17, ..., ...",
        kesulitan: "sedang",
        langkahPengerjaan: [
          "Perhatikan panjang deret (7 suku) dan konturnya yang naik-turun tajam → uji pola 2 larik selang-seling.",
          "Larik ganjil (suku 1, 3, 5, 7): 5, 9, 13, 17 → pola tetap +4. Maka suku ke-9 = 17 + 4 = 21.",
          "Larik genap (suku 2, 4, 6): 64, 32, 16 → pola tetap ÷2. Maka suku ke-8 = 16 ÷ 2 = 8.",
          "Urutan suku ke-8 dan ke-9 adalah 8 dan 21.",
        ],
        jawaban: "8 dan 21",
        alasanPengecohSalah:
          "Pengecoh '21 dan 8' terbalik urutan indeksnya (suku ke-8 milik larik genap, bukan ganjil). Pengecoh '4 dan 21' salah membagi 16 dengan 4.",
      },
      {
        soal: "Tentukan angka berikutnya pada deret: 3, 5, 11, 29, 83, ...",
        kesulitan: "HOTS",
        langkahPengerjaan: [
          "Hitung selisih lapis pertama: 5-3 = +2; 11-5 = +6; 29-11 = +18; 83-29 = +54.",
          "Amati pola selisih: 2, 6, 18, 54 adalah barisan geometri dengan rasio ×3.",
          "Selisih berikutnya: 54 × 3 = +162.",
          "Suku berikutnya: 83 + 162 = 245. (Verifikasi rumus rekursif: Uₙ₊₁ = 3Uₙ - 4 → 3(83) - 4 = 249 - 4 = 245).",
        ],
        jawaban: "245",
        alasanPengecohSalah:
          "Pengecoh 249 muncul jika peserta mengalikan 83 × 3 tanpa mengurangkan 4. Pengecoh 191 muncul jika selisih berikutnya salah dikalikan 2 (108 + 83).",
      },
    ],
    jebakanUmum: [
      {
        judul: "Terburu-buru Menarik Pola Hanya dari 2 Suku Pertama",
        penjelasan:
          "Melihat 2, 4 langsung mengira ×2 padahal suku berikutnya adalah 6, 8 (+2) atau 7, 11 (+2, +3, +4).",
        caraMenghindari:
          "Selalu verifikasi aturan minimal hingga suku terakhir yang diketahui sebelum menghitung jawaban.",
      },
      {
        judul: "Tertukar Urutan Saat Menjawab 2 Suku Kosong pada Deret Larik",
        penjelasan:
          "Sudah benar menghitung 8 dan 21, tetapi memilih opsi '21, 8' karena salah menandai indeks genap dan ganjil.",
        caraMenghindari:
          "Beri lengkungan di atas untuk larik ganjil dan lengkungan di bawah untuk larik genap hingga tepat ke titik-titik kosong.",
      },
      {
        judul: "Mengira Deret Bilangan Prima Sebagai Bilangan Ganjil (atau Sebaliknya)",
        penjelasan:
          "Terkecoh melihat +3, +5, +7 lalu otomatis menebak +9 (ganjil) padahal di awal ada +2 yang menandakan deret prima (+2, +3, +5, +7, +11).",
        caraMenghindari:
          "Periksa angka awal selisih: keberadaan +2 bersama +3, +5, +7 adalah ciri khas prima; keberadaan +1 atau +9 adalah ciri ganjil.",
      },
      {
        judul: "Memaksa Deret Pecahan Menjadi Desimal",
        penjelasan:
          "Mengubah 1/3, 2/5, 3/7 ke desimal membuat pola yang sangat sederhana justru tampak rumit dan tak beraturan.",
        caraMenghindari:
          "Pecah menjadi dua deret terpisah: deret pembilang dan deret penyebut.",
      },
    ],
    trikCepat: [
      "Jika deret terdiri atas 7 suku atau lebih dan naik-turun, langsung cek pola larik 2 atau larik 3 terlebih dahulu.",
      "Tulis beda lapis pertama di bawah celah angka; 60% soal deret CPNS langsung terbuka di langkah ini.",
      "Hafalkan kuadrat 1–20 dan kubik 1–10 agar langsung peka melihat angka seperti 124 (5³-1) atau 170 (13²+1).",
      "Pada deret pecahan yang tampak janggal di satu suku, cek apakah suku tersebut mengalami penyederhanaan (misal 1/2 aslinya 3/6).",
      "Untuk deret huruf, gunakan patokan EJOTY (5, 10, 15, 20, 25) agar tidak menghitung dari A setiap kali.",
    ],
    rangkumanSatuMenit:
      "Menaklukkan deret angka dimulai dari memindai kontur pertumbuhan: naik pelan (aritmetika/bertingkat), melonjak cepat (geometri/pangkat/kombinasi), atau naik-turun panjang (larik 2–3). Tulis selisih lapis pertama dan kedua, kuasai bilangan kuadrat-kubik-prima, pisahkan pembilang-penyebut pada pecahan, dan selalu verifikasi pola pada seluruh transisi yang tersedia.",
    kartuIngat: [
      {
        depan: "Apa tanda paling kuat bahwa suatu deret menggunakan pola selang-seling (larik)?",
        belakang: "Jumlah sukunya banyak (≥ 7 suku) dan nilainya naik-turun secara bergantian.",
      },
      {
        depan: "Bagaimana cara membedakan pola selisih bilangan prima vs bilangan ganjil?",
        belakang: "Bilangan prima dimulai dari 2 (2, 3, 5, 7, 11, 13 — tidak ada 9); bilangan ganjil (1, 3, 5, 7, 9, 11 — ada 9).",
      },
      {
        depan: "Sebutkan bilangan kubik dari 1³ hingga 7³!",
        belakang: "1, 8, 27, 64, 125, 216, 343.",
      },
      {
        depan: "Apa patokan cepat EJOTY untuk mengubah huruf menjadi angka?",
        belakang: "E=5, J=10, O=15, T=20, Y=25.",
      },
    ],
    latihanMiniIds: [
      "deret-angka-01",
      "deret-angka-02",
      "deret-angka-03",
      "deret-angka-04",
      "deret-angka-05",
    ],
    topikTerkaitBerikutnya: "perbandingan-kuantitatif",
    sumber: [
      {
        judul: "Keputusan Menteri PANRB Nomor 674 Tahun 2026 tentang Nilai Ambang Batas dan Kisi-Kisi SKD CPNS 2026",
        lembagaPenerbit: "Kementerian Pendayagunaan Aparatur Negara dan Reformasi Birokrasi RI",
        nomorDanTahun: "KepmenPANRB No. 674 Tahun 2026",
        isPrimer: true,
        dipakaiDiBab: ["penerapan-kasus", "strategi-analisis"],
      },
      {
        judul: "Matematika untuk SMA/MA Kelas X dan XI (Barisan dan Deret)",
        lembagaPenerbit: "Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi RI",
        nomorDanTahun: "Kurikulum Merdeka, 2022",
        isPrimer: true,
        dipakaiDiBab: ["konsep-inti", "kerangka-utama"],
      },
    ],
  },

  // =========================================================================
  // 6. PERBANDINGAN KUANTITATIF (TIU NUMERIK)
  // =========================================================================
  {
    id: "perbandingan-kuantitatif",
    subtes: "TIU",
    topik: "Perbandingan kuantitatif",
    judul: "Perbandingan Kuantitatif: Relasi X dan Y, Pertidaksamaan, dan Rasio",
    estimasiMenitBaca: 8,
    tujuanBelajar:
      "Menguasai teknik membandingkan dua besaran kuantitatif (X dan Y atau P dan Q) menggunakan sifat pertidaksamaan, perbandingan senilai-berbalik nilai, serta pengujian batas domain bilangan agar tidak terjebak pada kasus hubungan yang tidak dapat ditentukan.",
    isiBab: [
      {
        id: "konsep-inti",
        subjudul: "Esensi Perbandingan Kuantitatif: Membandingkan, Bukan Selalu Menghitung Penuh",
        kontenMarkdown:
          "Subtopik **Perbandingan kuantitatif** dalam TIU Numerik SKD CPNS 2026 menguji kemampuan menarik kesimpulan hubungan dua nilai kuantitatif—umumnya dilabeli $X$ dan $Y$ atau $P$ dan $Q$—serta menyelesaikan masalah perbandingan senilai dan berbalik nilai. Pilihan jawabannya biasanya seragam: $X > Y$, $X < Y$, $X = Y$, hubungan khusus (seperti $2X = Y$), atau **hubungan $X$ dan $Y$ tidak dapat ditentukan**.\n\n" +
          "Kesalahan paling umum adalah memperlakukan perbandingan kuantitatif seperti soal berhitung murni dengan mencari nilai eksak $X$ dan $Y$ sampai angka terakhir. Padahal, inti topik ini adalah **menentukan mana yang lebih besar atau apakah keduanya sama** secara efisien. Jika Anda cukup melihat selisih $X - Y > 0$ atau rasio $X/Y > 1$ (untuk bilangan positif), Anda tidak perlu menghitung nilai masing-masing secara penuh.\n\n" +
          "Hal kedua yang sangat krusial adalah **mengenali domain variabel**. Jika soal hanya menulis $x^2 = 16$ tanpa syarat $x > 0$, maka $x$ memiliki dua nilai sah ($+4$ dan $-4$). Begitu pula jika soal hanya menyebut '$a$ bilangan real' tanpa tanda positif/negatif, Anda wajib menguji kemungkinan $a > 1$, pecahan $0 < a < 1$, nol ($0$), dan bilangan negatif ($a < 0$).",
        tabelRingkasan: {
          judul: "Lima Kemungkinan Hubungan Kuantitatif X dan Y",
          headers: ["Hubungan", "Syarat Pembuktian", "Contoh Singkat"],
          rows: [
            ["X > Y", "X - Y > 0 untuk SEMUA nilai variabel di domain", "X = a² + 1, Y = a² → X - Y = 1 > 0"],
            ["X < Y", "X - Y < 0 untuk SEMUA nilai variabel di domain", "X = 3/5, Y = 5/7 → 21 < 25"],
            ["X = Y", "X - Y = 0 untuk SEMUA nilai variabel di domain", "X = 5/6 × 72 = 60, Y = 40% × 150 = 60"],
            ["Relasi Linear (mis. X = 2Y)", "Rasio X/Y konstan selain 1", "X = 24, Y = 12 → X = 2Y"],
            ["Tidak dapat ditentukan", "Ada minimal 2 uji nilai yang memberi hasil berbeda", "x² = 16, y = 4 → bisa x = y (4) atau x < y (-4)"],
          ],
        },
        sitasiBab: "KepmenPANRB Nomor 674 Tahun 2026; Kemendikbudristek, Buku Matematika SMP/MTs (2022)",
      },
      {
        id: "kerangka-utama",
        subjudul: "Hukum Pertidaksamaan, Perbandingan Senilai, dan Berbalik Nilai",
        kontenMarkdown:
          "Untuk membandingkan dua ekspresi aljabar secara aman, perlakukan $X$ dan $Y$ seperti dua sisi timbangan. Anda boleh **menambah atau mengurangkan kedua sisi** dengan bilangan atau ekspresi yang sama tanpa mengubah tanda hubung. Anda juga boleh **mengali atau membagi kedua sisi dengan bilangan positif** tanpa mengubah tanda. Namun, jika mengalikan atau membagi kedua sisi dengan **bilangan negatif**, tanda pertidaksamaan **wajib dibalik** ($>$ menjadi $<$).\n\n" +
          "Selain perbandingan $X$ dan $Y$, topik ini juga sering memuat **perbandingan senilai** dan **perbandingan berbalik nilai**. Dua besaran disebut **senilai** apabila kenaikan besaran pertama diikuti kenaikan besaran kedua secara proporsional (misalnya jumlah barang vs harga total, jarak tempuh vs konsumsi bahan bakar). Rumusnya adalah perkalian silang sejajar: $\\frac{a_1}{b_1} = \\frac{a_2}{b_2}$.\n\n" +
          "Sebaliknya, dua besaran disebut **berbalik nilai** apabila kenaikan besaran pertama justru menurunkan besaran kedua secara proporsional (misalnya jumlah pekerja vs waktu penyelesaian, kecepatan vs waktu tempuh, jumlah ternak vs lama persediaan pakan). Pada perbandingan berbalik nilai, hasil kali kedua besaran selalu konstan: $a_1 \\times b_1 = a_2 \\times b_2$.",
        rumusAtauPola: [
          "Uji Selisih: X > Y  ⇔  X - Y > 0",
          "Perkalian Silang Pecahan Positif: (a/b) > (c/d)  ⇔  a·d > b·c  (dengan b, d > 0)",
          "Aturan Tanda Negatif: Jika a > b dan c < 0, maka a·c < b·c (tanda berbalik!)",
          "Perbandingan Senilai: a₁ / b₁ = a₂ / b₂  ⇔  a₁ · b₂ = a₂ · b₁",
          "Perbandingan Berbalik Nilai: a₁ · b₁ = a₂ · b₂",
          "Sifat Pecahan: Jika a > b > 0 dan k > 0, maka a/b > (a+k)/(b+k) > 1",
          "Sifat Pecahan Murni: Jika 0 < a < b dan k > 0, maka a/b < (a+k)/(b+k) < 1",
        ],
        sitasiBab: "Kemendikbudristek, Buku Matematika SMP/MTs & SMA/MA (2022)",
      },
      {
        id: "penerapan-kasus",
        subjudul: "Teknik Uji Zona Bilangan dan Pembandingan Tanpa Hitung Penuh",
        kontenMarkdown:
          "Pada soal aljabar yang memuat variabel bebas (seperti membandingkan $x^2$ dengan $x^3$), jangan pernah hanya mencoba satu angka seperti $x = 2$. Gunakan **4 Zona Uji Bilangan**: (1) bilangan bulat positif $> 1$ (misal $2$), (2) pecahan antara $0$ dan $1$ (misal $\\frac{1}{2}$), (3) nol ($0$), dan (4) bilangan negatif (misal $-1$ atau $-2$). Segera setelah dua zona menghasilkan hubungan yang bertolak belakang (misalnya $X > Y$ saat $x=2$, tetapi $X < Y$ saat $x=\\frac{1}{2}$), Anda langsung tahu jawabannya **tidak dapat ditentukan**.\n\n" +
          "Untuk membandingkan dua bentuk aritmetika besar tanpa menghitung penuh, gunakan **pencoretan faktor sekutu** atau **ekspansi selisih**. Misalnya, bandingkan $P = 2025 \\times 2027$ dan $Q = 2026^2$. Misalkan $n = 2026$, maka $P = (n - 1)(n + 1) = n^2 - 1$, sedangkan $Q = n^2$. Tanpa mengalikan angka ribuan, langsung terlihat $P = Q - 1$, sehingga pasti $P < Q$.\n\n" +
          "Demikian pula pada soal persentase beruntun: misalnya $X$ adalah harga setelah naik $20\\%$ lalu turun $20\\%$, dan $Y$ adalah harga awal. Banyak peserta mengira $X = Y$. Padahal $X = 1{,}2 \\times 0{,}8 Y = 0{,}96 Y$, sehingga $X < Y$ (selalu turun sebesar $p^2/100\\%$).",
        tabelRingkasan: {
          judul: "Empat Zona Uji Variabel untuk Mendeteksi Kasus Tidak Dapat Ditentukan",
          headers: ["Zona Bilangan", "Angka Uji Cepat", "Perilaku Khusus yang Sering Menjebak"],
          rows: [
            ["Positif > 1", "2 atau 3", "Pangkat lebih besar menghasilkan nilai lebih besar (x³ > x²)"],
            ["Pecahan (0 < x < 1)", "1/2", "Pangkat lebih besar justru lebih kecil (1/8 < 1/4); akar lebih besar (√x > x)"],
            ["Nol (x = 0)", "0", "Mengubah perkalian menjadi 0; x² = x³ = 0"],
            ["Negatif (x < 0)", "-1 atau -2", "Pangkat genap positif, pangkat ganjil negatif; perkalian membalik tanda"],
          ],
        },
        sitasiBab: "Kemendikbudristek, Buku Matematika SMA/MA (2022)",
      },
      {
        id: "strategi-analisis",
        subjudul: "Strategi Cepat Verifikasi Hubungan X dan Y",
        kontenMarkdown:
          "Saat menghadapi soal perbandingan kuantitatif di layar CAT, terapkan alur tiga langkah: **Sederhanakan Bersama → Cek Syarat Domain → Uji Kasus Ekstrem**.\n\n" +
          "Langkah pertama, letakkan $X$ di kiri dan $Y$ di kanan, lalu coret suku penjumlahan yang sama di kedua sisi serta bagi faktor positif yang sama. Sebagai contoh, membandingkan $X = 3a + 17$ dan $Y = 3a + 12$ langsung habis menjadi $17$ vs $12$ ($X > Y$) tanpa perlu tahu nilai $a$.\n\n" +
          "Langkah kedua, baca ulang dengan teliti syarat kecil di soal: apakah tertulis $x > 0$, $x$ bilangan bulat, atau tanpa syarat sama sekali? Kehadiran satu syarat kecil seperti '$x$ bilangan bulat positif' sering mengubah jawaban dari 'tidak dapat ditentukan' menjadi pasti $X > Y$.\n\n" +
          "Langkah ketiga, pada soal perbandingan senilai vs berbalik nilai dalam tabel $P$ dan $Q$, selalu lakukan **uji logika arah** sebelum menulis rumus: 'Jika jumlah orang bertambah, apakah waktunya makin cepat atau makin lama?' Jika makin cepat (berlawanan arah), itu berbalik nilai (kali lurus). Jika searah, itu senilai (kali silang).",
        rumusAtauPola: [
          "Prinsip Timbangan: Kurangkan suku sama & bagi faktor positif yang sama di kedua sisi",
          "Uji Arah Rasio: Searah (↑↑) = Senilai (kali silang); Berlawanan (↑↓) = Berbalik nilai (kali lurus)",
          "Naik p% lalu Turun p%: Hasil akhir selalu turun p²/100 % dari nilai awal (jadi < awal)",
        ],
        sitasiBab: "KepmenPANRB Nomor 674 Tahun 2026",
      },
    ],
    contohTerpandu: [
      {
        soal: "Diketahui X = (5/6) × 72 dan Y = 40% × 150. Manakah hubungan yang benar antara kuantitas X dan Y?",
        kesulitan: "mudah",
        langkahPengerjaan: [
          "Hitung nilai X: (5/6) × 72 = 5 × (72 ÷ 6) = 5 × 12 = 60.",
          "Hitung nilai Y: 40% × 150 = (40/100) × 150 = 0,4 × 150 = 60 (atau 4 × 15 = 60).",
          "Bandingkan kedua nilai: 60 = 60, sehingga X = Y.",
        ],
        jawaban: "X = Y",
        alasanPengecohSalah:
          "Opsi X > Y atau X < Y muncul jika peserta salah menghitung 72 ÷ 6 = 13 atau salah menempatkan nol pada 40% × 150.",
      },
      {
        soal: "Diketahui a > b > 0. Bandingkan kuantitas P = a/b dan Q = (a + 5)/(b + 5).",
        kesulitan: "sedang",
        langkahPengerjaan: [
          "Gunakan metode uji selisih P - Q: a/b - (a + 5)/(b + 5) = [a(b + 5) - b(a + 5)] / [b(b + 5)].",
          "Jabarkan pembilang: (ab + 5a - ab - 5b) = 5(a - b).",
          "Karena diketahui a > b > 0, maka (a - b) > 0 dan penyebut b(b + 5) > 0.",
          "Artinya P - Q > 0, sehingga pasti P > Q. (Verifikasi angka: a=4, b=2 → P=2, Q=9/7 ≈ 1,29 → P > Q).",
        ],
        jawaban: "P > Q",
        alasanPengecohSalah:
          "Opsi P = Q adalah jebakan klasik mengira menambah pembilang dan penyebut dengan angka sama (+5) tidak mengubah nilai pecahan. Opsi P < Q hanya benar jika 0 < a < b.",
      },
      {
        soal: "Diketahui x² = 16 dan y = 4. Jika X = x + 3 dan Y = y + 3, manakah hubungan yang benar antara X dan Y?",
        kesulitan: "HOTS",
        langkahPengerjaan: [
          "Selesaikan persamaan kuadrat x² = 16 tanpa melupakan akar negatif: x = 4 atau x = -4.",
          "Uji kemungkinan 1 (x = 4): X = 4 + 3 = 7, sedangkan Y = 4 + 3 = 7 → diperoleh X = Y.",
          "Uji kemungkinan 2 (x = -4): X = -4 + 3 = -1, sedangkan Y = 4 + 3 = 7 → diperoleh X < Y.",
          "Karena ada dua kemungkinan hubungan berbeda (bisa X = Y, bisa juga X < Y) dan tidak ada syarat x > 0, maka hubungan X dan Y tidak dapat ditentukan.",
        ],
        jawaban: "Hubungan X dan Y tidak dapat ditentukan.",
        alasanPengecohSalah:
          "Opsi X = Y adalah jebakan paling sering karena peserta lupa bahwa (-4)² juga sama dengan 16. Opsi X < Y juga salah karena mengabaikan kemungkinan x = 4.",
      },
    ],
    jebakanUmum: [
      {
        judul: "Melupakan Akar Negatif pada Persamaan x² = k",
        penjelasan:
          "Menyimpulkan x = 4 dari x² = 16 padahal x = -4 juga memenuhi persamaan tersebut jika tidak ada syarat x > 0.",
        caraMenghindari:
          "Selalu tulis x = ±√k setiap kali menarik akar dari persamaan kuadrat variabel.",
      },
      {
        judul: "Hanya Menguji Satu Angka Positif > 1",
        penjelasan:
          "Menguji x = 2 pada perbandingan x² vs x³ menghasilkan x² < x³, padahal untuk x = 1/2 justru x² > x³.",
        caraMenghindari:
          "Lakukan uji cepat di 4 zona (positif > 1, pecahan 0–1, nol, dan negatif) bila domain tidak dibatasi.",
      },
      {
        judul: "Lupa Membalik Tanda Saat Mengali/Membagi Variabel Negatif",
        penjelasan:
          "Memiliki -2x > 6 lalu menyimpulkan x > -3, padahal seharusnya x < -3.",
        caraMenghindari:
          "Hindari membagi dengan negatif; lebih aman memindahkan suku negatif ke sisi seberang agar koefisien menjadi positif.",
      },
      {
        judul: "Tertukar Rumus Perbandingan Senilai dan Berbalik Nilai",
        penjelasan:
          "Menggunakan perkalian silang pada soal jumlah pekerja vs hari kerja sehingga makin banyak pekerja justru menghasilkan waktu makin lama.",
        caraMenghindari:
          "Selalu cek kewajaran logika hasil akhir: pekerja bertambah wajib membuat hari kerja berkurang.",
      },
    ],
    trikCepat: [
      "Coret suku yang sama di kedua sisi X dan Y sebelum menghitung nilai apa pun.",
      "Untuk membandingkan dua pecahan positif a/b vs c/d, cukup kali silang ke atas: bandingkan a×d dengan b×c.",
      "Gunakan pemisalan n pada bilangan ribuan berurutan (misal 2025×2027 vs 2026² menjadi n²-1 vs n²).",
      "Ingat aturan emas: kenaikan p% diikuti penurunan p% tidak kembali ke semula, melainkan selalu lebih kecil dari semula.",
      "Jika domain variabel tidak disebut positif, selalu uji angka 0, 1/2, dan -2 untuk mengecek opsi 'tidak dapat ditentukan'.",
    ],
    rangkumanSatuMenit:
      "Perbandingan kuantitatif berfokus pada relasi X dan Y tanpa wajib menghitung penuh. Sederhanakan kedua sisi seperti timbangan, gunakan kali silang untuk pecahan positif, balik tanda jika dikali bilangan negatif, dan bedakan perbandingan senilai (kali silang) dari berbalik nilai (kali lurus). Selalu periksa syarat domain dan uji empat zona bilangan (positif > 1, pecahan 0–1, nol, negatif) agar tidak terjebak melupakan akar negatif atau kasus hubungan tidak dapat ditentukan.",
    kartuIngat: [
      {
        depan: "Jika sebuah harga naik 10% lalu turun 10%, bagaimana hubungannya dengan harga awal?",
        belakang: "Lebih kecil dari harga awal (tepatnya turun 10²/100 % = 1%, menjadi 99% dari harga awal).",
      },
      {
        depan: "Apa rumus perbandingan senilai vs berbalik nilai?",
        belakang: "Senilai: a₁/b₁ = a₂/b₂ (kali silang); Berbalik nilai: a₁ × b₁ = a₂ × b₂ (kali lurus).",
      },
      {
        depan: "Mengapa dari x² = 25 dan y = 5 hubungan x dan y tidak dapat ditentukan?",
        belakang: "Karena x bisa +5 (sehingga x = y) atau -5 (sehingga x < y).",
      },
      {
        depan: "Jika 0 < x < 1, manakah yang lebih besar antara x dan x²?",
        belakang: "x lebih besar dari x² (contoh: 1/2 > 1/4).",
      },
    ],
    latihanMiniIds: [
      "perbandingan-kuantitatif-01",
      "perbandingan-kuantitatif-02",
      "perbandingan-kuantitatif-03",
      "perbandingan-kuantitatif-04",
      "perbandingan-kuantitatif-05",
    ],
    topikTerkaitBerikutnya: "soal-cerita",
    sumber: [
      {
        judul: "Keputusan Menteri PANRB Nomor 674 Tahun 2026 tentang Nilai Ambang Batas dan Kisi-Kisi SKD CPNS 2026",
        lembagaPenerbit: "Kementerian Pendayagunaan Aparatur Negara dan Reformasi Birokrasi RI",
        nomorDanTahun: "KepmenPANRB No. 674 Tahun 2026",
        isPrimer: true,
        dipakaiDiBab: ["konsep-inti", "strategi-analisis"],
      },
      {
        judul: "Matematika untuk SMP/MTs dan SMA/MA (Perbandingan dan Pertidaksamaan)",
        lembagaPenerbit: "Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi RI",
        nomorDanTahun: "Kurikulum Merdeka, 2022",
        isPrimer: true,
        dipakaiDiBab: ["konsep-inti", "kerangka-utama", "penerapan-kasus"],
      },
    ],
  },

  // =========================================================================
  // 7. SOAL CERITA (TIU NUMERIK)
  // =========================================================================
  {
    id: "soal-cerita",
    subtes: "TIU",
    topik: "Soal cerita",
    judul: "Soal Cerita Numerik: Pemodelan Aritmetika Sosial, Gerak, Rata-Rata, dan Kerja",
    estimasiMenitBaca: 9,
    tujuanBelajar:
      "Mampu menerjemahkan soal cerita kontekstual ke dalam model matematika yang tepat mencakup kecepatan-jarak-waktu, rata-rata gabungan, aritmetika sosial (untung-rugi, diskon ganda, bunga sederhana), serta proyek pekerjaan bersama dengan cepat dan akurat.",
    isiBab: [
      {
        id: "konsep-inti",
        subjudul: "Seni Menerjemahkan Narasi ke Model Matematika",
        kontenMarkdown:
          "**Soal cerita** dalam TIU Numerik SKD CPNS 2026 menguji kemampuan menerapkan konsep matematika dasar ke dalam situasi nyata: perjalanan antar-kota, transaksi jual-beli, pengolahan nilai peserta, hingga penjadwalan proyek kerja tim. Tantangan utamanya bukan kerumitan rumus, melainkan **ketepatan menerjemahkan kalimat narasi menjadi persamaan dan menyamakan satuan**.\n\n" +
          "Sebelum menyentuh angka, latih kebiasaan **menyamakan satuan di awal**. Banyak soal dengan sengaja mencampur menit dengan jam, meter dengan kilometer, atau bulan dengan tahun. Jika kecepatan dalam km/jam dan waktu dalam menit, segera ubah menit menjadi pecahan jam (misalnya 30 menit = $\\frac{1}{2}$ jam, 45 menit = $\\frac{3}{4}$ jam, 20 menit = $\\frac{1}{3}$ jam).\n\n" +
          "Tandai pula **apa yang sebenarnya ditanyakan di kalimat terakhir**. Pada soal proyek kerja, soal sering menanyakan *tambahan pekerja*, bukan *total pekerja*. Pada soal diskon, soal bisa menanyakan *nominal potongan* atau *harga yang harus dibayar*. Pada soal umur, soal bisa menanyakan *umur 5 tahun lagi*, bukan *umur sekarang*. Membaca target pertanyaan secara teliti mencegah kesalahan fatal di langkah terakhir.",
        tabelRingkasan: {
          judul: "Peta 5 Klaster Soal Cerita Paling Sering Keluar di SKD",
          headers: ["Klaster Soal", "Konsep Inti", "Variasi Favorit Ujian"],
          rows: [
            ["Kecepatan-Jarak-Waktu", "s = v × t", "Berpapasan (waktu sama/beda), menyusul, kecepatan rata-rata"],
            ["Aritmetika Sosial", "Untung/rugi selalu dari harga beli", "Diskon ganda (20%+10%), bunga sederhana, bruto-neto-tara"],
            ["Rata-Rata & Gabungan", "x̄ = Σx / n", "Rata-rata kelas gabungan, pengaruh siswa susulan, metode jungkat-jungkit"],
            ["Pekerjaan Bersama / Proyek", "Beban = pekerja × hari", "Proyek terhenti di tengah, 2 orang bekerja bersama (1/t = 1/a + 1/b)"],
            ["Perbandingan & Umur", "Selisih umur selalu tetap", "Rasio umur dulu vs mendatang, skala peta, pembagian proporsional"],
          ],
        },
        sitasiBab: "Kemendikbudristek, Buku Matematika SMP/MTs (2022)",
      },
      {
        id: "kerangka-utama",
        subjudul: "Kumpulan Rumus Lengkap Soal Cerita Numerik",
        kontenMarkdown:
          "Penguasaan rumus inti per klaster membuat Anda tidak perlu menurunkan persamaan dari nol di ruang ujian. Pada klaster **gerak**, bedakan antara **berpapasan** (saling mendekat, kecepatan dijumlahkan $v_1 + v_2$) dan **menyusul** (searah, kecepatan dikurangkan $v_2 - v_1$). Jika waktu berangkat berbeda, hitung dulu jarak yang sudah ditempuh orang pertama sebelum orang kedua mulai jalan.\n\n" +
          "Pada klaster **aritmetika sosial**, ingat prinsip mutlak: **persentase untung dan rugi selalu dihitung terhadap harga beli (modal)**, sedangkan **diskon selalu dihitung terhadap harga label**. Untuk diskon ganda $d_1\\%$ + $d_2\\%$, jangan dijumlahkan mentah; harga bayar akhir adalah $(1 - d_1)(1 - d_2) \\times \\text{Harga Label}$, atau diskon efektifnya $d_{\\text{eff}} = d_1 + d_2 - \\frac{d_1 \\cdot d_2}{100}$. Pada **bunga sederhana (tunggal)**, bunga per $b$ bulan adalah $\\frac{b}{12} \\times p\\% \\times M$.\n\n" +
          "Pada klaster **rata-rata gabungan**, selain rumus standar, Anda dapat memakai **metode selisih seimbang (jungkat-jungkit)**: rasio banyaknya anggota kedua kelompok selalu berbanding terbalik dengan jarak rata-rata masing-masing terhadap rata-rata gabungan ($n_1 : n_2 = |\\bar{x}_2 - \\bar{x}_{\\text{gab}}| : |\\bar{x}_{\\text{gab}} - \\bar{x}_1|$). Pada klaster **pekerjaan**, gunakan konsep **beban orang-hari** ($\\text{pekerja} \\times \\text{hari}$) untuk proyek yang sempat terhenti.",
        rumusAtauPola: [
          "Jarak-Kecepatan-Waktu: s = v × t ; Berpapasan (waktu sama): t = s / (v₁ + v₂) ; Menyusul: t = Δs / (v₂ - v₁)",
          "Kecepatan Rata-Rata (jarak sama pergi-pulang): v̄ = (2 · v₁ · v₂) / (v₁ + v₂)",
          "Untung/Rugi: %Untung = (HJ - HB)/HB × 100% ; HJ = HB × (1 ± %U/R)",
          "Diskon Ganda d₁% + d₂%: Harga Akhir = Label × (1 - d₁/100) × (1 - d₂/100)",
          "Bunga Sederhana: B = M × (p/100) × (bulan / 12) ; Bruto = Neto + Tara",
          "Rata-Rata Gabungan: x̄_gab = (n₁·x̄₁ + n₂·x̄₂) / (n₁ + n₂)  atau  n₁/n₂ = |x̄₂ - x̄_gab| / |x̄_gab - x̄₁|",
          "Kerja Bersama 2 Orang: t_gab = (a × b) / (a + b) ; Proyek Terhenti: Tambahan = (Pekerja × Hari_henti) / Sisa_hari_kerja",
        ],
        sitasiBab: "Kemendikbudristek, Buku Matematika SMP/MTs (2022)",
      },
      {
        id: "penerapan-kasus",
        subjudul: "Penerapan Rumus Cepat pada Kasus Proyek Terhenti dan Rata-Rata",
        kontenMarkdown:
          "Mari bedah dua tipe soal cerita HOTS yang paling sering menguras waktu peserta jika dikerjakan secara panjang: **proyek terhenti di tengah jalan** dan **rata-rata gabungan**.\n\n" +
          "Pada soal proyek terhenti, misalkan $P$ pekerja direncanakan selesai dalam $H$ hari. Setelah bekerja $h_1$ hari, proyek berhenti selama $h_2$ hari. Sisa waktu efektif untuk mengejar target awal adalah $h_{\\text{sisa}} = H - h_1 - h_2$. Secara konsep beban kerja, pekerjaan yang tertunda selama $h_2$ hari adalah $P \\times h_2$ orang-hari, dan beban tertunda inilah yang harus ditanggung oleh **pekerja tambahan** selama $h_{\\text{sisa}}$ hari. Maka rumus kilat tambahan pekerja adalah:\n\n" +
          "$$\\text{Tambahan Pekerja} = \\frac{P \\times h_{\\text{henti}}}{h_{\\text{sisa}}}$$\n\n" +
          "Coba cek dengan angka: 12 pekerja target 15 hari, sudah kerja 5 hari, berhenti 2 hari. Sisa hari kerja = $15 - 5 - 2 = 8$ hari. Tambahan pekerja = $\\frac{12 \\times 2}{8} = \\frac{24}{8} = 3$ orang. Hasilnya identik 100% dengan metode beban kerja penuh, namun selesai dalam 5 detik!\n\n" +
          "Pada soal **rata-rata gabungan**, misalkan rata-rata nilai peserta pria 72, wanita 80, dan rata-rata gabungan 75. Jarak pria ke gabungan = $|75 - 72| = 3$; jarak wanita ke gabungan = $|80 - 75| = 5$. Dengan prinsip jungkat-jungkit (berbalik nilai), perbandingan jumlah Pria : Wanita langsung diperoleh **5 : 3**. Tanpa persamaan aljabar panjang, rasio langsung terlihat jelas.",
        tabelRingkasan: {
          judul: "Ringkasan Terjemahan Kata Kunci Narasi ke Operasi Matematika",
          headers: ["Frasa dalam Soal Cerita", "Terjemahan Matematika", "Contoh Aplikasi"],
          rows: [
            ["Diskon 20% + 10%", "Bayar 80% × 90% = 72% (diskon 28%)", "Bukan diskon 30%!"],
            ["A dua kali lebih tua dari B (5 thn lalu)", "A - 5 = 2(B - 5)", "Kurangi 5 pada KEDUA umur"],
            ["Selisih umur A dan B adalah 6 tahun", "A - B = 6 (tetap sepanjang waktu)", "Selisih umur tidak berubah di masa depan"],
            ["A menyelesaikan dalam 6 jam, B dalam 3 jam", "Bersama = (6×3)/(6+3) = 2 jam", "Waktu bersama selalu < waktu tercepat"],
          ],
        },
        sitasiBab: "Kemendikbudristek, Buku Matematika SMP/MTs (2022)",
      },
      {
        id: "strategi-analisis",
        subjudul: "Strategi Estimasi, Uji Kewajaran, dan Substitusi Opsi",
        kontenMarkdown:
          "Soal cerita adalah ladang poin yang sangat stabil jika Anda menggabungkan pemodelan cepat dengan **uji kewajaran (sanity check)** dan **substitusi opsi (backsolving)**.\n\n" +
          "Pertama, lakukan **uji kewajaran** segera setelah mendapat angka. Pada kerja bersama dua orang (misal A = 6 jam, B = 3 jam), waktu gabungan **pasti lebih kecil dari yang tercepat** (< 3 jam). Pada rata-rata gabungan dua kelompok, nilainya **pasti berada di antara kedua rata-rata** dan lebih dekat ke kelompok yang jumlah anggotanya lebih banyak. Pada diskon ganda 20% + 10%, diskon total **pasti sedikit lebih kecil dari 30%**.\n\n" +
          "Kedua, pada soal umur atau perbandingan yang terasa ruwet dibuat persamaannya, gunakan **substitusi opsi (backsolving)**: mulai dari opsi bernilai tengah (biasanya C), masukkan ke syarat cerita, dan lihat apakah cocok. Jika hasilnya terlalu besar, pindah ke opsi lebih kecil; jika terlalu kecil, pindah ke opsi lebih besar.\n\n" +
          "Ketiga, gunakan **estimasi persentase** pada soal aritmetika sosial bernominal jutaan rupiah. Coret tiga nol di belakang (`Rp1.600.000` ditulis `1.600` atau `16`) selama perhitungan berlangsung, lalu kembalikan nolnya hanya saat mencocokkan dengan opsi jawaban.",
        rumusAtauPola: [
          "Cek Kewajaran Kerja Bersama: t_gab < min(a, b)",
          "Cek Kewajaran Rata-Rata: min(x̄₁, x̄₂) < x̄_gab < max(x̄₁, x̄₂)",
          "Cek Kewajaran Diskon Ganda: d₁ + d₂ > d_efektif",
          "Pangkas Nol: Coret nol yang seragam pada jutaan/ribuan agar perhitungan ringan",
        ],
        sitasiBab: "KepmenPANRB Nomor 674 Tahun 2026",
      },
    ],
    contohTerpandu: [
      {
        soal: "Kota P dan Kota Q berjarak 210 km. Andi berangkat dari P pukul 07.00 menuju Q dengan kecepatan 60 km/jam, sedangkan Budi berangkat dari Q pukul 07.00 menuju P dengan kecepatan 80 km/jam melalui jalur yang sama. Pada pukul berapa mereka berpapasan?",
        kesulitan: "mudah",
        langkahPengerjaan: [
          "Identifikasi kasus: berpapasan dengan waktu berangkat sama (07.00), jarak s = 210 km.",
          "Gunakan rumus waktu berpapasan: t = s / (v₁ + v₂) = 210 / (60 + 80) = 210 / 140.",
          "Sederhanakan: 210 / 140 = 3 / 2 = 1,5 jam = 1 jam 30 menit.",
          "Tambahkan ke jam berangkat: 07.00 + 01.30 = 08.30.",
        ],
        jawaban: "Pukul 08.30",
        alasanPengecohSalah:
          "Pengecoh 08.50 muncul akibat salah mengubah 1,5 jam menjadi 1 jam 50 menit (seharusnya 0,5 × 60 = 30 menit). Pengecoh 09.00 muncul akibat pembulatan kasar.",
      },
      {
        soal: "Sebuah toko membeli printer seharga Rp1.600.000, lalu memasang harga label Rp2.500.000. Saat promo, toko memberikan diskon ganda 20% + 10%. Berapa persentase keuntungan toko tersebut dari harga beli?",
        kesulitan: "sedang",
        langkahPengerjaan: [
          "Pangkas empat nol sementara: Harga Beli = 160, Harga Label = 250.",
          "Hitung harga jual setelah diskon pertama 20% (bayar 80%): 0,8 × 250 = 200.",
          "Hitung harga jual setelah diskon kedua 10% (bayar 90%): 0,9 × 200 = 180 (yaitu Rp1.800.000).",
          "Hitung keuntungan: 180 - 160 = 20 (Rp200.000).",
          "Hitung persentase untung terhadap harga beli: (20 / 160) × 100% = (1/8) × 100% = 12,5%.",
        ],
        jawaban: "12,5%",
        alasanPengecohSalah:
          "Pengecoh 9,375% muncul jika peserta menjumlahkan diskon mentah menjadi 30% (harga jual 175, untung 15/160). Pengecoh 11,1% muncul jika membagi untung dengan harga jual (20/180), bukan harga beli.",
      },
      {
        soal: "Sebuah proyek digitalisasi arsip dapat diselesaikan oleh 12 petugas dalam 15 hari. Setelah bekerja selama 5 hari, proyek terhenti selama 2 hari karena pemeliharaan server. Agar proyek tetap selesai tepat waktu sesuai jadwal awal, berapa tambahan petugas yang dibutuhkan?",
        kesulitan: "HOTS",
        langkahPengerjaan: [
          "Metode Beban Kerja: Total beban = 12 × 15 = 180 orang-hari.",
          "Beban sudah dikerjakan 5 hari = 12 × 5 = 60 orang-hari. Sisa beban = 180 - 60 = 120 orang-hari.",
          "Sisa waktu tersedia = 15 - 5 - 2 = 8 hari.",
          "Jumlah petugas dibutuhkan pada sisa 8 hari = 120 ÷ 8 = 15 orang.",
          "Tambahan petugas = 15 - 12 = 3 orang. (Cek rumus kilat: (12 × 2) / 8 = 24 / 8 = 3 orang).",
        ],
        jawaban: "3 orang",
        alasanPengecohSalah:
          "Pengecoh 15 orang adalah jebakan paling sering: peserta menjawab TOTAL petugas yang dibutuhkan, bukan TAMBAHAN petugas. Pengecoh 4 orang muncul jika salah menghitung sisa hari menjadi 6.",
      },
    ],
    jebakanUmum: [
      {
        judul: "Menjawab Total Pekerja Padahal Soal Menanyakan Tambahan Pekerja",
        penjelasan:
          "Setelah menghitung 120 ÷ 8 = 15, peserta langsung memilih 15 tanpa mengurangkan dengan 12 pekerja awal.",
        caraMenghindari:
          "Lingkari secara mental kata 'tambahan', 'selisih', atau 'sisa' di kalimat tanya sebelum mengklik jawaban.",
      },
      {
        judul: "Menjumlahkan Diskon Ganda Secara Langsung",
        penjelasan:
          "Menganggap diskon 20% + 10% sama dengan 30%, padahal diskon kedua diterapkan pada harga yang sudah terpotong (efektif 28%).",
        caraMenghindari:
          "Selalu kalikan persentase bayar: 0,8 × 0,9 = 0,72 (artinya diskon 28%).",
      },
      {
        judul: "Salah Mengonversi Desimal Jam ke Menit",
        penjelasan:
          "Mengubah 1,5 jam menjadi 1 jam 50 menit atau 1,25 jam menjadi 1 jam 25 menit.",
        caraMenghindari:
          "Kalikan bagian desimal jam dengan 60: 0,5 × 60 = 30 menit; 0,25 × 60 = 15 menit.",
      },
      {
        judul: "Menghitung Persentase Untung dari Harga Jual",
        penjelasan:
          "Membagi nominal keuntungan dengan harga jual akhir, padahal standar aritmetika sosial selalu membandingkan terhadap harga beli (modal).",
        caraMenghindari:
          "Ingat penyebut rumus persentase untung/rugi selalu HB (Harga Beli), kecuali soal menyatakan lain secara eksplisit.",
      },
    ],
    trikCepat: [
      "Gunakan rumus kilat proyek terhenti: Tambahan = (Pekerja awal × Hari berhenti) ÷ Sisa hari kerja.",
      "Gunakan metode jungkat-jungkit untuk rata-rata gabungan: rasio jumlah anggota berbalik nilai dengan jarak ke rata-rata gabungan.",
      "Untuk soal kerja bersama 2 orang (a dan b), langsung pakai (a × b) ÷ (a + b).",
      "Coret nol ribuan/jutaan yang seragam di awal perhitungan agar angka kecil dan cepat diolah.",
      "Untuk diskon ganda d₁% + d₂%, langsung hitung persentase bayar = (1 - d₁/100)(1 - d₂/100).",
    ],
    rangkumanSatuMenit:
      "Kunci soal cerita TIU Numerik adalah menyamakan satuan sejak awal, membaca target pertanyaan dengan jeli (total vs tambahan), dan memakai rumus strategis: berpapasan (jumlah kecepatan), menyusul (selisih kecepatan), untung/rugi (selalu per harga beli), diskon ganda (kalikan persentase bayar), rata-rata gabungan (metode jungkat-jungkit), serta proyek terhenti ((pekerja × hari henti) ÷ sisa hari). Selalu lakukan uji kewajaran sebelum memilih jawaban.",
    kartuIngat: [
      {
        depan: "Apa rumus cepat menghitung tambahan pekerja pada proyek yang terhenti di tengah jalan?",
        belakang: "Tambahan = (Pekerja awal × Lama hari berhenti) ÷ Sisa hari kerja efektif.",
      },
      {
        depan: "Berapa diskon efektif dari diskon ganda 20% + 10%?",
        belakang: "28% (karena yang dibayar 80% × 90% = 72%).",
      },
      {
        depan: "Jika A menempuh jarak pergi dengan kecepatan v₁ dan pulang jarak sama dengan kecepatan v₂, berapa kecepatan rata-ratanya?",
        belakang: "v̄ = (2 · v₁ · v₂) / (v₁ + v₂), bukan (v₁ + v₂) / 2.",
      },
      {
        depan: "Jika A selesai dalam 6 jam dan B selesai dalam 3 jam, berapa lama jika keduanya bekerja bersama?",
        belakang: "(6 × 3) / (6 + 3) = 18 / 9 = 2 jam.",
      },
    ],
    latihanMiniIds: [
      "soal-cerita-01",
      "soal-cerita-02",
      "soal-cerita-03",
      "soal-cerita-04",
      "soal-cerita-05",
    ],
    topikTerkaitBerikutnya: "serial",
    sumber: [
      {
        judul: "Keputusan Menteri PANRB Nomor 674 Tahun 2026 tentang Nilai Ambang Batas dan Kisi-Kisi SKD CPNS 2026",
        lembagaPenerbit: "Kementerian Pendayagunaan Aparatur Negara dan Reformasi Birokrasi RI",
        nomorDanTahun: "KepmenPANRB No. 674 Tahun 2026",
        isPrimer: true,
        dipakaiDiBab: ["strategi-analisis"],
      },
      {
        judul: "Matematika untuk SMP/MTs Kelas VII dan VIII (Aritmetika Sosial, Perbandingan, Statistika)",
        lembagaPenerbit: "Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi RI",
        nomorDanTahun: "Kurikulum Merdeka, 2022",
        isPrimer: true,
        dipakaiDiBab: ["konsep-inti", "kerangka-utama", "penerapan-kasus"],
      },
    ],
  },
];
