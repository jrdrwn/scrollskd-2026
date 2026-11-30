import type { Question } from "@/types/question";

export const SOAL_TIU_NUMERIK: Question[] = [
  // =========================================================================
  // TOPIK 1: BERHITUNG (10 SOAL: 7 PG, 3 ISIAN-KETIK)
  // Kesulitan: 1 mudah, 3 sedang, 4 sulit, 2 HOTS
  // =========================================================================
  {
    id: "berhitung-01",
    subtes: "TIU",
    topik: "Berhitung",
    subtopik: "Operasi hitung campuran bilangan bulat",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "mudah",
    pertanyaan: "Hasil dari 240 ÷ 15 + 18 × 4 - 27 adalah ...",
    opsi: {
      A: "53",
      B: "61",
      C: "65",
      D: "71",
      E: "88",
    },
    kunciJawaban: "B",
    pembahasan:
      "Kerjakan pembagian dan perkalian terlebih dahulu sebelum penjumlahan dan pengurangan. Diperoleh 240 ÷ 15 = 16 dan 18 × 4 = 72. Lalu 16 + 72 - 27 = 88 - 27 = 61.",
    trik: "Kelompokkan operasi kali/bagi dalam kurung imajiner: (240 ÷ 15) + (18 × 4) - 27, lalu cek angka satuannya: 6 + 2 - 7 = 1.",
    estimasiDetik: 40,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan umum terjadi saat menghitung berurutan dari kiri ke kanan tanpa mendahulukan perkalian dan pembagian, atau lupa mengurangkan 27 di akhir.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Hitung pembagian 240 ÷ 15 = 16. Langkah 2: Hitung perkalian 18 × 4 = 72. Langkah 3: Jumlahkan lalu kurangkan: 16 + 72 = 88, kemudian 88 - 27 = 61.",
      kenapaPengecohTerdekatSalah:
        "Opsi E (88) adalah hasil sebelum dikurangi 27, sedangkan opsi C (65) muncul jika keliru menghitung 240 ÷ 15 = 20.",
      trik: "Selalu gunakan prioritas KABATAKU (Kali/Bagi dulu, baru Tambah/Kurang) dan validasi dengan digit satuan.",
    },
    materiId: "berhitung",
    babMateriId: "konsep-inti",
  },
  {
    id: "berhitung-02",
    subtes: "TIU",
    topik: "Berhitung",
    subtopik: "Operasi pecahan dan desimal",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan: "Nilai dari 3/4 + 2/5 × 15/8 - 0,35 adalah ...",
    opsi: {
      A: "0,95",
      B: "1,05",
      C: "1,15",
      D: "1,25",
      E: "1,35",
    },
    kunciJawaban: "C",
    pembahasan:
      "Kerjakan perkalian pecahan lebih dulu: 2/5 × 15/8 = 30/40 = 3/4 = 0,75. Karena 3/4 = 0,75, maka 0,75 + 0,75 - 0,35 = 1,50 - 0,35 = 1,15.",
    trik: "Sederhanakan silang 2/5 × 15/8 menjadi 1/1 × 3/4 = 3/4 sebelum mengubah ke desimal.",
    estimasiDetik: 50,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering menjumlahkan 3/4 + 2/5 lebih dulu sebelum mengalikan dengan 15/8, padahal perkalian memiliki prioritas lebih tinggi.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Sederhanakan silang 2/5 × 15/8 → (2÷2)/(5÷5) × (15÷5)/(8÷2) = 1/1 × 3/4 = 3/4. Langkah 2: Jumlahkan 3/4 + 3/4 = 6/4 = 1,50. Langkah 3: Kurangkan 1,50 - 0,35 = 1,15.",
      kenapaPengecohTerdekatSalah:
        "Opsi B (1,05) dan D (1,25) biasanya muncul akibat salah hitung pengurangan desimal 1,50 - 0,35.",
      trik: "Ubah ke desimal hanya setelah perkalian pecahan disederhanakan agar angka lebih ringkas.",
    },
    materiId: "berhitung",
    babMateriId: "konsep-inti",
  },
  {
    id: "berhitung-03",
    subtes: "TIU",
    topik: "Berhitung",
    subtopik: "Persen istimewa dan konversi pecahan",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan: "Hasil dari 37,5% × 480 + 16 2/3% × 270 adalah ...",
    opsi: {
      A: "225",
      B: "215",
      C: "205",
      D: "235",
      E: "245",
    },
    kunciJawaban: "A",
    pembahasan:
      "Ubah persen istimewa ke pecahan: 37,5% = 3/8 dan 16 2/3% = 1/6. Maka (3/8 × 480) + (1/6 × 270) = 180 + 45 = 225.",
    trik: "Hafalkan pasangan pecahan istimewa: 37,5% = 3/8 dan 16 2/3% = 1/6 agar tidak perlu perkalian desimal panjang.",
    estimasiDetik: 50,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Menghitung 16 2/3% sebagai 16,6% secara pembulatan kasar membuat hasil meleset, atau salah mengonversi 37,5% menjadi 3/4.",
      kenapaJawabanBenarTepat:
        "Langkah 1: 37,5% = 37,5/100 = 3/8, sehingga 3/8 × 480 = 3 × 60 = 180. Langkah 2: 16 2/3% = (50/3)/100 = 1/6, sehingga 1/6 × 270 = 45. Langkah 3: 180 + 45 = 225.",
      kenapaPengecohTerdekatSalah:
        "Opsi B (215) muncul jika 1/6 × 270 keliru dihitung 35, sedangkan D (235) jika keliru dihitung 55.",
      trik: "Kelipatan 12,5% selalu berpenyebut 8, dan kelipatan 16 2/3% berpenyebut 6.",
    },
    materiId: "berhitung",
    babMateriId: "kerangka-utama",
  },
  {
    id: "berhitung-04",
    subtes: "TIU",
    topik: "Berhitung",
    subtopik: "Akar kuadrat, akar pangkat tiga, dan eksponen",
    tipeInteraksi: "isian-ketik",
    kesulitan: "sedang",
    pertanyaan: "Hitung nilai dari √(1.225) + ³√(4.096) - 12² ÷ 16.",
    jawabanDiterima: ["42", "42.0", "42,0"],
    jenisKeyboard: "numerik",
    placeholder: "Ketik hasil akhir",
    pembahasan:
      "Diketahui √(1.225) = 35, ³√(4.096) = 16, dan 12² ÷ 16 = 144 ÷ 16 = 9. Jadi nilainya 35 + 16 - 9 = 42.",
    trik: "Bilangan berakhiran 25 berakar satuan 5 (3 × 4 = 12 → 35), dan 4.096 = 16³ (digit satuan 6 → 6).",
    estimasiDetik: 55,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan sering terjadi saat menentukan akar pangkat tiga 4.096 (keliru menganggap 14 atau 18) atau salah urutan operasi pada 12² ÷ 16.",
      kenapaJawabanBenarTepat:
        "Langkah 1: √(1.225) = 35 karena 35 × 35 = 1.225. Langkah 2: ³√(4.096) = 16 karena 16 × 16 × 16 = 4.096. Langkah 3: 12² ÷ 16 = 144 ÷ 16 = 9. Langkah 4: 35 + 16 - 9 = 51 - 9 = 42.",
      kenapaPengecohTerdekatSalah:
        "Jawaban 60 muncul jika tanda minus diperlakukan sebagai plus (35 + 16 + 9), sedangkan 44 muncul jika keliru menghitung ³√4.096 = 18.",
      trik: "Untuk ³√(4.096), pisahkan 3 digit terakhir: 1³ ≤ 4 < 2³ (puluhan 1) dan akhiran 6 tetap 6 → 16.",
    },
    materiId: "berhitung",
    babMateriId: "kerangka-utama",
  },
  {
    id: "berhitung-05",
    subtes: "TIU",
    topik: "Berhitung",
    subtopik: "Identitas selisih dua kuadrat",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan: "Nilai dari (247² - 233²) ÷ (48 × 7) adalah ...",
    opsi: {
      A: "14",
      B: "18",
      C: "24",
      D: "20",
      E: "28",
    },
    kunciJawaban: "D",
    pembahasan:
      "Gunakan identitas a² - b² = (a - b)(a + b). Maka 247² - 233² = (247 - 233)(247 + 233) = 14 × 480. Dibagi (48 × 7) menghasilkan (14 ÷ 7) × (480 ÷ 48) = 2 × 10 = 20.",
    trik: "Jangan kuadratkan manual! Faktorkan selisih kuadrat lalu langsung coret dengan penyebut.",
    estimasiDetik: 55,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Mengkuadratkan 247 dan 233 secara manual memakan waktu lama dan sangat rentan salah hitung digit tengah.",
      kenapaJawabanBenarTepat:
        "Langkah 1: 247² - 233² = (247 - 233)(247 + 233) = 14 × 480. Langkah 2: Susun pecahan (14 × 480) / (48 × 7). Langkah 3: Sederhanakan 14/7 = 2 dan 480/48 = 10. Langkah 4: 2 × 10 = 20.",
      kenapaPengecohTerdekatSalah:
        "Opsi B (18) atau C (24) muncul jika salah menjumlahkan 247 + 233 atau salah menyederhanakan 480 ÷ 48.",
      trik: "Setiap melihat pola X² - Y² di TIU, refleks pertama adalah ubah menjadi (X - Y)(X + Y).",
    },
    materiId: "berhitung",
    babMateriId: "strategi-analisis",
  },
  {
    id: "berhitung-06",
    subtes: "TIU",
    topik: "Berhitung",
    subtopik: "Campuran desimal, pecahan, dan persen",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan: "Jika 0,625 × 128 + 2/9 × 216 - 14% × 350 = n, maka nilai n adalah ...",
    opsi: {
      A: "75",
      B: "79",
      C: "81",
      D: "83",
      E: "71",
    },
    kunciJawaban: "B",
    pembahasan:
      "Ubah 0,625 = 5/8 sehingga 5/8 × 128 = 80. Berikutnya 2/9 × 216 = 48 dan 14% × 350 = 49. Jadi n = 80 + 48 - 49 = 79.",
    trik: "Gunakan sifat komutatif persen: 14% × 350 = 350% × 14 = 3,5 × 14 = 7 × 7 = 49.",
    estimasiDetik: 60,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan sering terjadi saat mengalikan 0,625 × 128 secara bersusun atau keliru menghitung 14% × 350 menjadi 45 atau 51.",
      kenapaJawabanBenarTepat:
        "Langkah 1: 0,625 = 5/8 → 5/8 × 128 = 5 × 16 = 80. Langkah 2: 2/9 × 216 = 2 × 24 = 48. Langkah 3: 14% × 350 = (14/100) × 350 = 4.900/100 = 49. Langkah 4: 80 + 48 - 49 = 80 - 1 = 79.",
      kenapaPengecohTerdekatSalah:
        "Opsi C (81) terjadi jika keliru menghitung 48 - 49 menjadi +1 bukan -1.",
      trik: "Perhatikan selisih kecil 48 - 49 = -1 sehingga 80 - 1 = 79 jauh lebih cepat daripada 128 - 49.",
    },
    materiId: "berhitung",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "berhitung-07",
    subtes: "TIU",
    topik: "Berhitung",
    subtopik: "Sifat distributif pada bilangan desimal",
    tipeInteraksi: "isian-ketik",
    kesulitan: "sulit",
    pertanyaan: "Tentukan hasil dari (3,45 × 64 + 3,45 × 36) ÷ (1,5 × 2,3).",
    jawabanDiterima: ["100", "100.0", "100,0"],
    jenisKeyboard: "numerik",
    placeholder: "Ketik hasil akhir",
    pembahasan:
      "Keluarkan faktor 3,45 menggunakan sifat distributif: 3,45 × (64 + 36) = 3,45 × 100 = 345. Sementara itu 1,5 × 2,3 = 3,45. Maka 345 ÷ 3,45 = 100.",
    trik: "Faktorkan pembilang dulu dan cek apakah hasil kali penyebut (1,5 × 2,3) sama dengan faktor pengali (3,45).",
    estimasiDetik: 60,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Mengalikan 3,45 × 64 dan 3,45 × 36 satu per satu sering menimbulkan kesalahan letak koma desimal.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Pembilang = 3,45 × (64 + 36) = 3,45 × 100. Langkah 2: Penyebut = 1,5 × 2,3 = 3,45. Langkah 3: (3,45 × 100) ÷ 3,45 = 100.",
      kenapaPengecohTerdekatSalah:
        "Jawaban 10 atau 1.000 biasanya muncul karena salah menggeser koma desimal saat membagi 345 dengan 3,45.",
      trik: "Jangan buru-buru mengalikan 3,45 × 100; biarkan dalam bentuk perkalian agar faktor 3,45 langsung tercoret.",
    },
    materiId: "berhitung",
    babMateriId: "strategi-analisis",
  },
  {
    id: "berhitung-08",
    subtes: "TIU",
    topik: "Berhitung",
    subtopik: "Penyederhanaan bilangan berpangkat",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan: "Nilai dari (2⁵ × 9² × 5⁴) ÷ (15² × 20²) adalah ...",
    opsi: {
      A: "9",
      B: "12",
      C: "24",
      D: "36",
      E: "18",
    },
    kunciJawaban: "E",
    pembahasan:
      "Ubah semua basis ke faktor prima: pembilang menjadi 2⁵ × 3⁴ × 5⁴. Penyebut 15² × 20² = (3 × 5)² × (2² × 5)² = 2⁴ × 3² × 5⁴. Hasil baginya adalah 2¹ × 3² × 5⁰ = 2 × 9 = 18.",
    trik: "Urai ke basis prima 2, 3, 5 lalu kurangkan pangkat pembilang dengan penyebut.",
    estimasiDetik: 65,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan sering terjadi saat menguraikan 20² hanya menjadi 2² × 5² (lupa bahwa 20 = 2² × 5 sehingga 20² = 2⁴ × 5²).",
      kenapaJawabanBenarTepat:
        "Langkah 1: Pembilang = 2⁵ × (3²)² × 5⁴ = 2⁵ × 3⁴ × 5⁴. Langkah 2: Penyebut = (3 × 5)² × (2² × 5)² = 3² × 5² × 2⁴ × 5² = 2⁴ × 3² × 5⁴. Langkah 3: Bagi pangkat sejenis: 2^(5-4) × 3^(4-2) × 5^(4-4) = 2¹ × 3² × 1 = 18.",
      kenapaPengecohTerdekatSalah:
        "Opsi D (36) muncul jika 9² × 2² salah hitung, sedangkan A (9) muncul jika keliru menyederhanakan pangkat 2.",
      trik: "Untuk soal eksponen besar, hindari menghitung nilainya (seperti 625 × 81); selalu faktorkan ke prima.",
    },
    materiId: "berhitung",
    babMateriId: "kerangka-utama",
  },
  {
    id: "berhitung-09",
    subtes: "TIU",
    topik: "Berhitung",
    subtopik: "Pola aljabar dalam bentuk akar",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan: "Nilai dari √(2026 × 2024 + 1) - √(1975 × 1973 + 1) adalah ...",
    opsi: {
      A: "49",
      B: "50",
      C: "52",
      D: "51",
      E: "53",
    },
    kunciJawaban: "D",
    pembahasan:
      "Gunakan pola (k + 1)(k - 1) + 1 = k². Maka √(2026 × 2024 + 1) = √(2025²) = 2025 dan √(1975 × 1973 + 1) = √(1974²) = 1974. Selisihnya adalah 2025 - 1974 = 51.",
    trik: "Nilai √((k+1)(k-1) + 1) selalu sama dengan bilangan tengah k.",
    estimasiDetik: 70,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta yang tidak mengenali pola (k+1)(k-1) + 1 akan kebingungan karena perkalian angka ribuan di dalam akar mustahil dihitung manual dengan cepat.",
      kenapaJawabanBenarTepat:
        "Langkah 1: 2026 × 2024 + 1 = (2025 + 1)(2025 - 1) + 1 = 2025² - 1 + 1 = 2025², akarnya = 2025. Langkah 2: 1975 × 1973 + 1 = (1974 + 1)(1974 - 1) + 1 = 1974², akarnya = 1974. Langkah 3: 2025 - 1974 = 51.",
      kenapaPengecohTerdekatSalah:
        "Opsi B (50) dan C (52) muncul karena salah menentukan bilangan tengah atau salah mengurangkan 2025 - 1974.",
      trik: "Cek rata-rata kedua bilangan di dalam akar: (2026 + 2024)/2 = 2025 dan (1975 + 1973)/2 = 1974, lalu kurangkan.",
    },
    materiId: "berhitung",
    babMateriId: "strategi-analisis",
  },
  {
    id: "berhitung-10",
    subtes: "TIU",
    topik: "Berhitung",
    subtopik: "Manipulasi identitas pangkat tiga",
    tipeInteraksi: "isian-ketik",
    kesulitan: "HOTS",
    pertanyaan: "Jika a + b = 17 dan a × b = 60, tentukan nilai dari (a³ + b³) ÷ 17.",
    jawabanDiterima: ["109", "109.0", "109,0"],
    jenisKeyboard: "numerik",
    placeholder: "Ketik hasil akhir",
    pembahasan:
      "Gunakan identitas a³ + b³ = (a + b)(a² - ab + b²). Karena a + b = 17, maka (a³ + b³) ÷ 17 = a² - ab + b² = (a + b)² - 3ab = 17² - 3(60) = 289 - 180 = 109.",
    trik: "Substitusi faktor (a + b) = 17 langsung mencoret penyebut 17 sehingga cukup hitung (a + b)² - 3ab.",
    estimasiDetik: 80,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan umum adalah menggunakan rumus (a + b)² - 2ab (lupa masih ada -ab lagi sehingga seharusnya -3ab), menghasilkan 169.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Faktorkan a³ + b³ = (a + b)(a² - ab + b²). Langkah 2: Bagi dengan 17 (= a + b) sehingga tersisa a² - ab + b². Langkah 3: Ubah a² + b² = (a + b)² - 2ab, maka a² - ab + b² = (a + b)² - 3ab. Langkah 4: 17² - 3(60) = 289 - 180 = 109. (Verifikasi: a = 12, b = 5 → (1.728 + 125)/17 = 1.853/17 = 109).",
      kenapaPengecohTerdekatSalah:
        "Jawaban 169 muncul jika hanya menghitung a² + b² = 289 - 120 tanpa mengurangi ab sekali lagi.",
      trik: "Jika bilangan kecil dan bulat, kamu juga bisa menebak pasangan (a, b) = (12, 5) sebagai cek silang cepat.",
    },
    materiId: "berhitung",
    babMateriId: "strategi-analisis",
  },

  // =========================================================================
  // TOPIK 2: DERET ANGKA (10 SOAL: 6 PG, 4 ISIAN-KETIK)
  // Kesulitan: 1 mudah, 3 sedang, 4 sulit, 2 HOTS
  // =========================================================================
  {
    id: "deret-angka-01",
    subtes: "TIU",
    topik: "Deret angka",
    subtopik: "Deret aritmetika 1 tingkat",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "mudah",
    pertanyaan: "Tentukan suku berikutnya dari deret: 11, 18, 25, 32, 39, ...",
    opsi: {
      A: "44",
      B: "45",
      C: "46",
      D: "47",
      E: "48",
    },
    kunciJawaban: "C",
    pembahasan:
      "Selisih antarsuku berturutan selalu tetap, yaitu +7 (18 - 11 = 7, 25 - 18 = 7, dst). Maka suku berikutnya adalah 39 + 7 = 46.",
    trik: "Cek selisih dua pasang suku pertama; jika konstan, langsung tambahkan ke suku terakhir.",
    estimasiDetik: 30,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Terburu-buru mengurangkan 18 - 11 sehingga salah mengira bedanya +6 atau +8.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Hitung beda antarsuku: 18 - 11 = 7, 25 - 18 = 7, 32 - 25 = 7, 39 - 32 = 7. Langkah 2: Karena beda konstan +7, suku berikutnya = 39 + 7 = 46.",
      kenapaPengecohTerdekatSalah:
        "Opsi B (45) dihasilkan dari +6 dan opsi D (47) dihasilkan dari +8.",
      trik: "Periksa minimal tiga selisih berturut-turut untuk memastikan pola benar-benar konstan.",
    },
    materiId: "deret-angka",
    babMateriId: "konsep-inti",
  },
  {
    id: "deret-angka-02",
    subtes: "TIU",
    topik: "Deret angka",
    subtopik: "Deret bertingkat (2 tingkat)",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan: "Tentukan angka selanjutnya pada deret: 4, 7, 13, 22, 34, 49, ...",
    opsi: {
      A: "64",
      B: "67",
      C: "70",
      D: "72",
      E: "75",
    },
    kunciJawaban: "B",
    pembahasan:
      "Selisih tingkat pertama adalah +3, +6, +9, +12, +15 yang selalu bertambah +3 di tingkat kedua. Maka selisih berikutnya adalah +18, sehingga suku selanjutnya 49 + 18 = 67.",
    trik: "Jika selisih pertama belum konstan, cari selisih dari selisih (tingkat kedua).",
    estimasiDetik: 45,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta kadang lupa menaikkan selisih terakhir (+15) sebesar +3 dan langsung menambahkan 15 lagi ke 49.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Cari selisih tingkat 1: 7-4 = 3, 13-7 = 6, 22-13 = 9, 34-22 = 12, 49-34 = 15. Langkah 2: Pola selisih bertambah +3 setiap langkah, jadi selisih berikutnya 15 + 3 = 18. Langkah 3: 49 + 18 = 67.",
      kenapaPengecohTerdekatSalah:
        "Opsi A (64) adalah hasil 49 + 15 (lupa menaikkan beda), sedangkan C (70) hasil 49 + 21.",
      trik: "Tulis baris selisih tepat di bawah deret agar pola kelipatan 3 langsung terlihat jelas.",
    },
    materiId: "deret-angka",
    babMateriId: "konsep-inti",
  },
  {
    id: "deret-angka-03",
    subtes: "TIU",
    topik: "Deret angka",
    subtopik: "Deret selang-seling (2 larik)",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Tentukan dua angka berikutnya dari deret: 5, 40, 10, 35, 20, 30, 40, 25, ..., ...",
    opsi: {
      A: "60 dan 20",
      B: "70 dan 20",
      C: "80 dan 15",
      D: "80 dan 20",
      E: "85 dan 20",
    },
    kunciJawaban: "D",
    pembahasan:
      "Deret terdiri dari dua larik selang-seling. Larik ganjil (5, 10, 20, 40, ...) berpola ×2 sehingga suku berikutnya 80. Larik genap (40, 35, 30, 25, ...) berpola -5 sehingga suku berikutnya 20.",
    trik: "Jika angka naik-turun bergantian, langsung pisahkan posisi ganjil dan genap.",
    estimasiDetik: 50,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Mengira larik ganjil berpola penjumlahan bertingkat (+5, +10, +20, +20 → 60) alih-alih geometri ×2.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Pisahkan larik ganjil (suku 1, 3, 5, 7): 5, 10, 20, 40 → setiap suku dikali 2, maka suku ke-9 = 40 × 2 = 80. Langkah 2: Pisahkan larik genap (suku 2, 4, 6, 8): 40, 35, 30, 25 → setiap suku dikurang 5, maka suku ke-10 = 25 - 5 = 20.",
      kenapaPengecohTerdekatSalah:
        "Opsi C (80 dan 15) salah mengurangi 10 pada larik genap, sedangkan A (60 dan 20) salah mengenali rasio ×2.",
      trik: "Gunakan garis lengkung atas untuk larik ganjil dan lengkung bawah untuk larik genap.",
    },
    materiId: "deret-angka",
    babMateriId: "kerangka-utama",
  },
  {
    id: "deret-angka-04",
    subtes: "TIU",
    topik: "Deret angka",
    subtopik: "Deret operasi campuran (kali-tambah)",
    tipeInteraksi: "isian-ketik",
    kesulitan: "sedang",
    pertanyaan: "Tentukan angka berikutnya dari deret: 3, 7, 15, 31, 63, ...",
    jawabanDiterima: ["127"],
    jenisKeyboard: "numerik",
    placeholder: "Ketik suku berikutnya",
    pembahasan:
      "Setiap suku diperoleh dengan mengalikan suku sebelumnya dengan 2 lalu ditambah 1 (atau selisihnya berlipat ganda: +4, +8, +16, +32, +64). Maka suku berikutnya adalah 63 × 2 + 1 = 127.",
    trik: "Perhatikan bahwa semua angka adalah 2ⁿ - 1: 4-1, 8-1, 16-1, 32-1, 64-1, maka berikutnya 128 - 1 = 127.",
    estimasiDetik: 45,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Lupa menambahkan +1 setelah mengalikan 63 × 2 sehingga menjawab 126.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Cek pola: 3 × 2 + 1 = 7; 7 × 2 + 1 = 15; 15 × 2 + 1 = 31; 31 × 2 + 1 = 63. Langkah 2: Terapkan pola pada suku terakhir: 63 × 2 + 1 = 126 + 1 = 127.",
      kenapaPengecohTerdekatSalah:
        "Jawaban 126 hanya mengalikan 2 tanpa +1, sedangkan 125 salah menghitung selisih +62.",
      trik: "Jika deret melonjak sekitar 2 kali lipat, uji pola ×2 + c atau cek apakah selisihnya merupakan barisan geometri.",
    },
    materiId: "deret-angka",
    babMateriId: "kerangka-utama",
  },
  {
    id: "deret-angka-05",
    subtes: "TIU",
    topik: "Deret angka",
    subtopik: "Deret bertingkat dengan selisih kuadrat",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan: "Tentukan suku berikutnya dari deret: 2, 3, 7, 16, 32, 57, ...",
    opsi: {
      A: "86",
      B: "89",
      C: "91",
      D: "93",
      E: "97",
    },
    kunciJawaban: "D",
    pembahasan:
      "Selisih antarsuku adalah +1, +4, +9, +16, +25 yang merupakan bilangan kuadrat berurutan (1², 2², 3², 4², 5²). Maka selisih berikutnya adalah 6² = 36, sehingga 57 + 36 = 93.",
    trik: "Saat melihat barisan selisih 1, 4, 9, 16, 25, langsung kenali sebagai kuadrat bilangan asli.",
    estimasiDetik: 55,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Jika hanya melihat selisih 1, 4, 9 tanpa mengecek sampai 25, peserta bisa keliru menduga selisih berikutnya +32 atau +34.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Hitung selisih berturut-turut: 3-2 = 1 (1²), 7-3 = 4 (2²), 16-7 = 9 (3²), 32-16 = 16 (4²), 57-32 = 25 (5²). Langkah 2: Selisih berikutnya adalah 6² = 36. Langkah 3: 57 + 36 = 93.",
      kenapaPengecohTerdekatSalah:
        "Opsi C (91) muncul jika salah menghitung 6² atau salah menjumlahkan 57 + 36.",
      trik: "Hafalkan bilangan kuadrat 1² sampai 15² agar langsung peka saat muncul sebagai selisih deret.",
    },
    materiId: "deret-angka",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "deret-angka-06",
    subtes: "TIU",
    topik: "Deret angka",
    subtopik: "Deret Fibonacci modifikasi",
    tipeInteraksi: "isian-ketik",
    kesulitan: "sulit",
    pertanyaan: "Tentukan angka berikutnya dari deret: 2, 3, 6, 10, 17, 28, 46, ...",
    jawabanDiterima: ["75"],
    jenisKeyboard: "numerik",
    placeholder: "Ketik suku berikutnya",
    pembahasan:
      "Pola deret adalah Fibonacci ditambah 1: setiap suku merupakan jumlah dua suku sebelumnya ditambah 1 (2+3+1=6, 3+6+1=10, ..., 17+28+1=46). Jadi suku berikutnya 28 + 46 + 1 = 75.",
    trik: "Jika selisih bertingkat tidak teratur tetapi suku mendekati jumlah dua suku sebelumnya, uji pola Fibonacci ± konstanta.",
    estimasiDetik: 65,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Lupa menambahkan konstanta +1 di akhir sehingga menjawab 74 (Fibonacci murni).",
      kenapaJawabanBenarTepat:
        "Langkah 1: Uji jumlah dua suku sebelumnya: 2 + 3 = 5 (kurang 1 dari 6); 3 + 6 = 9 (kurang 1 dari 10); 6 + 10 = 16 (+1 = 17); 10 + 17 = 27 (+1 = 28); 17 + 28 = 45 (+1 = 46). Langkah 2: Suku berikutnya = 28 + 46 + 1 = 75.",
      kenapaPengecohTerdekatSalah:
        "Jawaban 74 adalah hasil 28 + 46 tanpa menambahkan +1 sesuai pola yang konsisten sejak suku ketiga.",
      trik: "Bandingkan tiap suku dengan (Uₙ₋₁ + Uₙ₋₂); jika selisihnya selalu konstan (+1), pola sudah pasti.",
    },
    materiId: "deret-angka",
    babMateriId: "kerangka-utama",
  },
  {
    id: "deret-angka-07",
    subtes: "TIU",
    topik: "Deret angka",
    subtopik: "Kombinasi bilangan kubik (n³ + n)",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan: "Tentukan suku berikutnya dari deret: 2, 10, 30, 68, 130, ...",
    opsi: {
      A: "216",
      B: "220",
      C: "228",
      D: "234",
      E: "222",
    },
    kunciJawaban: "E",
    pembahasan:
      "Setiap suku mengikuti rumus n³ + n: 1³+1=2, 2³+2=10, 3³+3=30, 4³+4=68, 5³+5=130. Maka suku ke-6 adalah 6³ + 6 = 216 + 6 = 222.",
    trik: "Bandingkan suku deret dengan bilangan pangkat tiga (1, 8, 27, 64, 125, 216) untuk langsung melihat selisihnya (+1, +2, +3, +4, +5, +6).",
    estimasiDetik: 65,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Hanya mengingat 6³ = 216 lalu lupa menambahkan n = 6, atau salah menghitung selisih tingkat tiga.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Cocokkan dengan n³: 2 = 1³+1, 10 = 2³+2, 30 = 3³+3, 68 = 4³+4, 130 = 5³+5. Langkah 2: Suku ke-6 = 6³ + 6 = 216 + 6 = 222. (Cek via selisih bertingkat: d1 = 8, 20, 38, 62; d2 = 12, 18, 24 → next d2 = 30, next d1 = 62+30 = 92, 130+92 = 222).",
      kenapaPengecohTerdekatSalah:
        "Opsi A (216) adalah 6³ murni tanpa +6, sedangkan B (220) salah menambahkan +4.",
      trik: "Jika lonjakan angka sangat cepat mendekati 1, 8, 27, 64, 125, hampir pasti melibatkan pola kubik n³.",
    },
    materiId: "deret-angka",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "deret-angka-08",
    subtes: "TIU",
    topik: "Deret angka",
    subtopik: "Deret operasi bergantian (× dan -)",
    tipeInteraksi: "isian-ketik",
    kesulitan: "sulit",
    pertanyaan: "Tentukan angka berikutnya dari deret: 4, 12, 9, 27, 24, 72, 69, ...",
    jawabanDiterima: ["207"],
    jenisKeyboard: "numerik",
    placeholder: "Ketik suku berikutnya",
    pembahasan:
      "Pola operasi bergantian antara ×3 dan -3: 4 × 3 = 12, 12 - 3 = 9, 9 × 3 = 27, 27 - 3 = 24, 24 × 3 = 72, 72 - 3 = 69. Operasi berikutnya adalah ×3, sehingga 69 × 3 = 207.",
    trik: "Pasangkan suku berdekatan yang lonjakannya besar (4→12, 9→27, 24→72); semuanya tepat ×3.",
    estimasiDetik: 55,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Tertukar giliran operasi sehingga mengurangkan 3 lagi (69 - 3 = 66) atau salah mengalikan 69 × 3.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Identifikasi pasangan operasi: 4 (×3)→ 12 (-3)→ 9 (×3)→ 27 (-3)→ 24 (×3)→ 72 (-3)→ 69. Langkah 2: Karena langkah terakhir adalah -3, langkah berikutnya adalah ×3. Langkah 3: 69 × 3 = (70 - 1) × 3 = 210 - 3 = 207.",
      kenapaPengecohTerdekatSalah:
        "Jawaban 204 muncul jika lupa mengalikan 9 × 3 dengan benar atau langsung mengurangi 3 terlalu cepat.",
      trik: "Hitung 69 × 3 dengan pendekatan (70 × 3) - 3 = 207 agar bebas salah simpan.",
    },
    materiId: "deret-angka",
    babMateriId: "strategi-analisis",
  },
  {
    id: "deret-angka-09",
    subtes: "TIU",
    topik: "Deret angka",
    subtopik: "Deret 3 larik (lompat dua suku)",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan:
      "Tentukan dua angka berikutnya dari deret: 3, 5, 9, 6, 10, 13, 12, 15, 17, 24, ..., ...",
    opsi: {
      A: "20 dan 21",
      B: "20 dan 22",
      C: "25 dan 21",
      D: "48 dan 20",
      E: "20 dan 25",
    },
    kunciJawaban: "A",
    pembahasan:
      "Deret terbagi menjadi 3 larik lompat dua suku. Larik 1 (3, 6, 12, 24) berpola ×2; Larik 2 (5, 10, 15, ...) berpola +5 → 20; Larik 3 (9, 13, 17, ...) berpola +4 → 21. Jadi dua angka berikutnya 20 dan 21.",
    trik: "Jika deret panjang (≥ 9 suku) dan 2 larik gagal, kelompokkan per 3 angka: (3,5,9) | (6,10,13) | (12,15,17) | (24, ?, ?).",
    estimasiDetik: 75,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering mengira angka setelah 24 adalah lanjutan larik 1 (48), padahal 24 sudah berada di posisi ke-10 (awal blok keempat).",
      kenapaJawabanBenarTepat:
        "Langkah 1: Bagi menjadi blok berisi 3 suku: [3, 5, 9], [6, 10, 13], [12, 15, 17], [24, X, Y]. Langkah 2: Elemen pertama tiap blok (3, 6, 12, 24) berpola ×2. Langkah 3: Elemen kedua (5, 10, 15, X) berpola +5 → X = 20. Langkah 4: Elemen ketiga (9, 13, 17, Y) berpola +4 → Y = 21.",
      kenapaPengecohTerdekatSalah:
        "Opsi D (48 dan 20) salah posisi karena melanjutkan larik 1 lagi, sedangkan B (20 dan 22) salah menambah +5 pada larik 3.",
      trik: "Menuliskan deret dalam bentuk tabel 3 kolom langsung membuka pola tiap kolom secara visual.",
    },
    materiId: "deret-angka",
    babMateriId: "strategi-analisis",
  },
  {
    id: "deret-angka-10",
    subtes: "TIU",
    topik: "Deret angka",
    subtopik: "Deret kali-tambah progresif",
    tipeInteraksi: "isian-ketik",
    kesulitan: "HOTS",
    pertanyaan: "Tentukan angka berikutnya dari deret: 2, 5, 12, 27, 58, 121, ...",
    jawabanDiterima: ["248"],
    jenisKeyboard: "numerik",
    placeholder: "Ketik suku berikutnya",
    pembahasan:
      "Pola deret adalah dikali 2 lalu ditambah bilangan asli berurutan: ×2+1, ×2+2, ×2+3, ×2+4, ×2+5. Maka suku berikutnya adalah 121 × 2 + 6 = 242 + 6 = 248.",
    trik: "Cek sisa tiap suku terhadap 2 kali suku sebelumnya: 5-4=1, 12-10=2, 27-24=3, 58-54=4, 121-116=5 → berikutnya +6.",
    estimasiDetik: 75,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Keliru mengira penambahannya tetap +5 seperti langkah sebelumnya (121 × 2 + 5 = 247) atau salah hitung selisih bertingkat.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Uji pola terhadap 2 × suku sebelumnya: 2×2+1 = 5; 5×2+2 = 12; 12×2+3 = 27; 27×2+4 = 58; 58×2+5 = 121. Langkah 2: Langkah ke-6 adalah ×2 + 6. Langkah 3: 121 × 2 + 6 = 242 + 6 = 248.",
      kenapaPengecohTerdekatSalah:
        "Jawaban 247 terjadi jika lupa menaikkan penambah dari +5 menjadi +6.",
      trik: "Jika pola ×2 + c tidak konstan, periksa apakah nilai c membentuk deret aritmetika sederhana (1, 2, 3, ...).",
    },
    materiId: "deret-angka",
    babMateriId: "strategi-analisis",
  },

  // =========================================================================
  // TOPIK 3: PERBANDINGAN KUANTITATIF (10 SOAL: 7 PG, 3 ISIAN-KETIK SIMBOL)
  // Kesulitan: 1 mudah, 3 sedang, 4 sulit, 2 HOTS
  // =========================================================================
  {
    id: "perbandingan-kuantitatif-01",
    subtes: "TIU",
    topik: "Perbandingan kuantitatif",
    subtopik: "Perbandingan pecahan dan persen",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "mudah",
    pertanyaan:
      "Jika x = 3/5 dari 125 dan y = 40% dari 180, maka hubungan antara x dan y adalah ...",
    opsi: {
      A: "x > y",
      B: "x < y",
      C: "x = y",
      D: "2x = 3y",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    kunciJawaban: "A",
    pembahasan:
      "Hitung nilai masing-masing: x = (3/5) × 125 = 3 × 25 = 75, sedangkan y = 40% × 180 = 0,4 × 180 = 72. Karena 75 > 72, maka x > y.",
    trik: "Ubah 40% menjadi 2/5, lalu langsung bandingkan 3 × 25 = 75 dengan 2 × 36 = 72.",
    estimasiDetik: 35,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Salah memperkirakan tanpa menghitung karena melihat angka 180 jauh lebih besar daripada 125.",
      kenapaJawabanBenarTepat:
        "Langkah 1: x = (3/5) × 125 = 3 × (125 ÷ 5) = 3 × 25 = 75. Langkah 2: y = (40/100) × 180 = 4 × 18 = 72. Langkah 3: Karena 75 > 72, maka x > y.",
      kenapaPengecohTerdekatSalah:
        "Opsi B (x < y) muncul jika tertukar posisi x dan y atau salah menghitung 4 × 18 = 76.",
      trik: "Selalu hitung nilai pastinya bila selisih angka terlihat berdekatan; jangan mengandalkan taksiran kasar.",
    },
    materiId: "perbandingan-kuantitatif",
    babMateriId: "konsep-inti",
  },
  {
    id: "perbandingan-kuantitatif-02",
    subtes: "TIU",
    topik: "Perbandingan kuantitatif",
    subtopik: "Selisih dua pecahan satuan",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Diketahui x = 1/15 - 1/20 dan y = 1/12 - 1/18. Hubungan yang tepat antara x dan y adalah ...",
    opsi: {
      A: "x > y",
      B: "x < y",
      C: "x = y",
      D: "x = 2y",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    kunciJawaban: "B",
    pembahasan:
      "Samakan penyebut masing-masing: x = (4 - 3)/60 = 1/60 dan y = (3 - 2)/36 = 1/36. Karena pembilangnya sama (1) dan 60 > 36, maka 1/60 < 1/36 sehingga x < y.",
    trik: "Untuk pembilang sama (sama-sama 1), pecahan dengan penyebut lebih besar nilainya lebih kecil.",
    estimasiDetik: 45,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Terbalik memahami konsep pecahan: menganggap penyebut 60 lebih besar daripada 36 berarti 1/60 > 1/36.",
      kenapaJawabanBenarTepat:
        "Langkah 1: x = 1/15 - 1/20 = 4/60 - 3/60 = 1/60. Langkah 2: y = 1/12 - 1/18 = 3/36 - 2/36 = 1/36. Langkah 3: Bandingkan 1/60 dengan 1/36 → kali silang 36 < 60, sehingga x < y.",
      kenapaPengecohTerdekatSalah:
        "Opsi A (x > y) terjadi akibat membandingkan penyebut secara langsung tanpa membalik tanda.",
      trik: "Gunakan perkalian silang pada dua pecahan positif a/b dan c/d: cukup bandingkan a×d dengan b×c.",
    },
    materiId: "perbandingan-kuantitatif",
    babMateriId: "konsep-inti",
  },
  {
    id: "perbandingan-kuantitatif-03",
    subtes: "TIU",
    topik: "Perbandingan kuantitatif",
    subtopik: "Perbandingan persen dan akar kuadrat",
    tipeInteraksi: "isian-ketik",
    kesulitan: "sedang",
    pertanyaan:
      "Bandingkan nilai P dan Q dengan memilih simbol yang tepat (<, >, atau =):\nP = 25% × 160 + 18\nQ = √(3.364)",
    jawabanDiterima: ["="],
    jenisKeyboard: "simbol",
    placeholder: "Pilih <, >, atau =",
    pembahasan:
      "Nilai P = (1/4 × 160) + 18 = 40 + 18 = 58. Sementara itu 58² = 3.364 sehingga Q = √(3.364) = 58. Jadi P = Q.",
    trik: "Daripada menarik akar 3.364, langsung kuadratkan P = 58: 58² = (60 - 2)² = 3.600 - 240 + 4 = 3.364.",
    estimasiDetik: 50,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Salah menebak √(3.364) sebagai 52 (hanya melihat digit terakhir 4 berasal dari 2² tanpa mengecek kuadratnya).",
      kenapaJawabanBenarTepat:
        "Langkah 1: Hitung P = 25% × 160 + 18 = 40 + 18 = 58. Langkah 2: Bandingkan P² dengan Q²: P² = 58² = 3.364 dan Q² = 3.364. Langkah 3: Karena keduanya positif dan kuadratnya sama, maka P = Q.",
      kenapaPengecohTerdekatSalah:
        "Simbol '>' muncul jika mengira √(3.364) = 52 (padahal 52² = 2.704).",
      trik: "Saat membandingkan bilangan positif dengan bentuk akar, kuadratkan saja kedua ruas.",
    },
    materiId: "perbandingan-kuantitatif",
    babMateriId: "kerangka-utama",
  },
  {
    id: "perbandingan-kuantitatif-04",
    subtes: "TIU",
    topik: "Perbandingan kuantitatif",
    subtopik: "Sistem persamaan linear dua variabel",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Jika 3p + 2q = 29 dan p - q = 3, serta diketahui x = p + q dan y = 11, maka hubungan antara x dan y adalah ...",
    opsi: {
      A: "x > y",
      B: "x < y",
      C: "x = y",
      D: "x = 2y - 10",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    kunciJawaban: "C",
    pembahasan:
      "Dari p - q = 3 diperoleh p = q + 3. Substitusikan ke 3p + 2q = 29: 3(q + 3) + 2q = 29 → 5q = 20 → q = 4 dan p = 7. Maka x = 7 + 4 = 11 = y.",
    trik: "Tambahkan 2 kali persamaan kedua ke persamaan pertama: (3p+2q) + (2p-2q) = 29 + 6 → 5p = 35 → p = 7.",
    estimasiDetik: 55,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan tanda saat substitusi p = q + 3 atau lupa menjumlahkan p + q setelah menemukan nilai p = 7.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Kalikan p - q = 3 dengan 2 menjadi 2p - 2q = 6. Langkah 2: Jumlahkan dengan 3p + 2q = 29 → 5p = 35 → p = 7. Langkah 3: Substitusi ke p - q = 3 → 7 - q = 3 → q = 4. Langkah 4: x = p + q = 7 + 4 = 11, sehingga x = y.",
      kenapaPengecohTerdekatSalah:
        "Opsi B (x < y) muncul jika tertukar mengambil x = p = 7 saja.",
      trik: "Eliminasi variabel yang koefisiennya bertanda berlawanan (+2q dan -2q) agar lebih minim salah tanda.",
    },
    materiId: "perbandingan-kuantitatif",
    babMateriId: "kerangka-utama",
  },
  {
    id: "perbandingan-kuantitatif-05",
    subtes: "TIU",
    topik: "Perbandingan kuantitatif",
    subtopik: "Persamaan kuadrat dengan dua akar",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Diketahui x² - 5x - 14 = 0 dan y = 5. Hubungan yang tepat antara x dan y adalah ...",
    opsi: {
      A: "x > y",
      B: "x < y",
      C: "x = y",
      D: "x + y = 12",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    kunciJawaban: "E",
    pembahasan:
      "Faktorkan persamaan kuadrat: (x - 7)(x + 2) = 0, sehingga x = 7 atau x = -2. Jika x = 7 maka x > y (7 > 5), tetapi jika x = -2 maka x < y (-2 < 5). Karena menghasilkan dua hubungan berbeda, hubungan x dan y tidak dapat ditentukan.",
    trik: "Waspadai persamaan kuadrat tanpa syarat x > 0; selalu cek SEMUA akarnya terhadap y.",
    estimasiDetik: 55,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Hanya mengambil akar positif x = 7 lalu menyimpulkan x > y, padahal soal tidak membatasi x harus positif.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Faktorkan x² - 5x - 14 = 0 menjadi (x - 7)(x + 2) = 0. Langkah 2: Diperoleh dua solusi sah, yaitu x₁ = 7 dan x₂ = -2. Langkah 3: Bandingkan dengan y = 5: untuk x = 7 berlaku x > y, sedangkan untuk x = -2 berlaku x < y. Langkah 4: Karena tidak tunggal, hubungan x dan y tidak dapat ditentukan.",
      kenapaPengecohTerdekatSalah:
        "Opsi A (x > y) dan D (x + y = 12) hanya benar untuk x = 7 dan gagal untuk x = -2.",
      trik: "Jika salah satu akar lebih besar dari y dan akar lainnya lebih kecil dari y, jawabannya pasti 'tidak dapat ditentukan'.",
    },
    materiId: "perbandingan-kuantitatif",
    babMateriId: "strategi-analisis",
  },
  {
    id: "perbandingan-kuantitatif-06",
    subtes: "TIU",
    topik: "Perbandingan kuantitatif",
    subtopik: "Perbandingan identitas aljabar dan eksponen",
    tipeInteraksi: "isian-ketik",
    kesulitan: "sulit",
    pertanyaan:
      "Bandingkan nilai P dan Q dengan memilih simbol yang tepat (<, >, atau =):\nP = (125² - 115²) ÷ 40\nQ = 3⁴ - 25",
    jawabanDiterima: [">"],
    jenisKeyboard: "simbol",
    placeholder: "Pilih <, >, atau =",
    pembahasan:
      "Dengan identitas selisih kuadrat, P = (125 - 115)(125 + 115) ÷ 40 = (10 × 240) ÷ 40 = 60. Sementara itu Q = 81 - 25 = 56. Karena 60 > 56, maka P > Q.",
    trik: "Faktorkan P menjadi (10 × 240) / 40 = 10 × 6 = 60, lalu bandingkan dengan 81 - 25 = 56.",
    estimasiDetik: 55,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Salah menghitung 3⁴ = 64 atau 3⁴ = 27, atau salah menyederhanakan 240 ÷ 40.",
      kenapaJawabanBenarTepat:
        "Langkah 1: P = (125 - 115)(125 + 115) ÷ 40 = (10 × 240) ÷ 40 = 2.400 ÷ 40 = 60. Langkah 2: Q = 3⁴ - 25 = 81 - 25 = 56. Langkah 3: Karena 60 > 56, simbol yang tepat adalah >.",
      kenapaPengecohTerdekatSalah:
        "Simbol '<' muncul jika keliru menghitung 3⁴ = 91 atau keliru membagi 2.400 ÷ 40 = 40.",
      trik: "Ingat 3⁴ = (3²)² = 9² = 81, jauh lebih aman daripada mengalikan 3 × 3 × 3 × 3 secara terburu-buru.",
    },
    materiId: "perbandingan-kuantitatif",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "perbandingan-kuantitatif-07",
    subtes: "TIU",
    topik: "Perbandingan kuantitatif",
    subtopik: "Perbandingan luas bangun datar",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Sebuah persegi memiliki keliling 48 cm. Sebuah persegi panjang memiliki panjang 16 cm dan lebar 8 cm. Jika x adalah luas persegi tersebut dan y adalah luas persegi panjang tersebut, maka ...",
    opsi: {
      A: "x < y",
      B: "x = y",
      C: "x > y",
      D: "y = 2x",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    kunciJawaban: "C",
    pembahasan:
      "Keliling persegi 48 cm berarti sisinya 48 ÷ 4 = 12 cm, sehingga luas x = 12 × 12 = 144 cm². Luas persegi panjang y = 16 × 8 = 128 cm². Maka x > y.",
    trik: "Untuk keliling yang sama (keduanya berkeliling 48 cm!), persegi SELALU memiliki luas paling maksimum dibanding persegi panjang bukan persegi.",
    estimasiDetik: 50,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Mengira keliling sama (48 cm dan 2×(16+8) = 48 cm) berarti luasnya juga sama sehingga memilih x = y.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Sisi persegi s = 48 ÷ 4 = 12 cm, maka luas x = 12² = 144 cm². Langkah 2: Luas persegi panjang y = 16 × 8 = 128 cm². Langkah 3: Karena 144 > 128, maka x > y.",
      kenapaPengecohTerdekatSalah:
        "Opsi B (x = y) adalah jebakan klasik yang menyamakan keliling sama dengan luas sama.",
      trik: "Prinsip optimasi: di antara semua persegi panjang berkeliling sama, bentuk persegi (s = s) menghasilkan luas terbesar.",
    },
    materiId: "perbandingan-kuantitatif",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "perbandingan-kuantitatif-08",
    subtes: "TIU",
    topik: "Perbandingan kuantitatif",
    subtopik: "Analisis rentang pertidaksamaan",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Jika -4 < a < -1 dan 2 < b < 5, serta x = a × b dan y = a + b, maka hubungan yang pasti benar antara x dan y adalah ...",
    opsi: {
      A: "x > y",
      B: "x < y",
      C: "x = y",
      D: "x + y > 0",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    kunciJawaban: "B",
    pembahasan:
      "Cari batas rentang masing-masing. Karena a negatif (-4 < a < -1) dan b positif (2 < b < 5), hasil kali x = a × b berada pada rentang -20 < x < -2. Sementara penjumlahan y = a + b berada pada rentang (-4 + 2) < y < (-1 + 5), yaitu -2 < y < 4. Karena x < -2 < y, pasti berlaku x < y.",
    trik: "Bandingkan nilai maksimum x dengan nilai minimum y: maks(x) mendekati (-1)(2) = -2 dan min(y) mendekati -4 + 2 = -2 tanpa saling menyentuh.",
    estimasiDetik: 70,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Menganggap pertidaksamaan dengan dua variabel tak tentu otomatis jawabannya 'tidak dapat ditentukan' tanpa mengecek batas rentang atas dan bawah.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Rentang x = a × b: karena a < -1 dan b > 2, nilai terbesar x kurang dari (-1) × 2 = -2 (rentang -20 < x < -2). Langkah 2: Rentang y = a + b: jumlahkan batas bawah (-4 + 2 = -2) dan batas atas (-1 + 5 = 4), sehingga -2 < y < 4. Langkah 3: Semua nilai x lebih kecil dari -2, sedangkan semua nilai y lebih besar dari -2, jadi pasti x < y.",
      kenapaPengecohTerdekatSalah:
        "Opsi E (tidak dapat ditentukan) sangat menggoda jika hanya menguji sembarang angka tanpa membuktikan batas rentangnya tidak tumpang tindih.",
      trik: "Untuk soal rentang, selalu tentukan interval (min, maks) dari x dan y lalu cek apakah keduanya terpisah total.",
    },
    materiId: "perbandingan-kuantitatif",
    babMateriId: "strategi-analisis",
  },
  {
    id: "perbandingan-kuantitatif-09",
    subtes: "TIU",
    topik: "Perbandingan kuantitatif",
    subtopik: "Pengujian kasus bilangan real negatif dan nol",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan:
      "Diketahui bilangan real a dan b memenuhi a > b > -2. Jika x = a² dan y = b², maka hubungan antara x dan y adalah ...",
    opsi: {
      A: "x > y",
      B: "x < y",
      C: "x = y",
      D: "x ≥ y",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    kunciJawaban: "E",
    pembahasan:
      "Uji dua kasus yang memenuhi a > b > -2. Jika a = 3 dan b = 1, maka x = 9 > y = 1. Namun jika a = 0 dan b = -1, maka x = 0 < y = 1. Karena hubungan berubah bergantung pada tanda a dan b, hubungan x dan y tidak dapat ditentukan.",
    trik: "Begitu rentang melewati bilangan negatif dan nol (b > -2), langsung uji pasangan bilangan positif vs pasangan negatif/nol.",
    estimasiDetik: 65,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Mengasumsikan sifat a > b selalu berakibat a² > b², padahal sifat itu hanya berlaku jika kedua bilangan non-negatif.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Kasus 1, pilih a = 3, b = 1 (memenuhi 3 > 1 > -2) → x = 3² = 9, y = 1² = 1 (x > y). Langkah 2: Kasus 2, pilih a = 0, b = -1 (memenuhi 0 > -1 > -2) → x = 0² = 0, y = (-1)² = 1 (x < y). Langkah 3: Karena bisa x > y maupun x < y (bahkan x = y saat a = 1, b = -1), hubungan tidak dapat ditentukan.",
      kenapaPengecohTerdekatSalah:
        "Opsi A (x > y) dan D (x ≥ y) salah karena lupa menguji nilai negatif pada interval (-2, 0).",
      trik: "Selalu uji angka 'pengacau' klasik di TIU: bilangan negatif (-1), nol (0), pecahan (1/2), dan positif besar (3).",
    },
    materiId: "perbandingan-kuantitatif",
    babMateriId: "strategi-analisis",
  },
  {
    id: "perbandingan-kuantitatif-10",
    subtes: "TIU",
    topik: "Perbandingan kuantitatif",
    subtopik: "Perbandingan bilangan berpangkat besar",
    tipeInteraksi: "isian-ketik",
    kesulitan: "HOTS",
    pertanyaan:
      "Bandingkan nilai P dan Q dengan memilih simbol yang tepat (<, >, atau =):\nP = 2³⁰\nQ = 3²⁰",
    jawabanDiterima: ["<"],
    jenisKeyboard: "simbol",
    placeholder: "Pilih <, >, atau =",
    pembahasan:
      "Samakan pangkat kedua bilangan menggunakan FPB dari 30 dan 20, yaitu 10. Diperoleh P = (2³)¹⁰ = 8¹⁰ dan Q = (3²)¹⁰ = 9¹⁰. Karena 8 < 9, maka 8¹⁰ < 9¹⁰ sehingga P < Q.",
    trik: "Cari FPB kedua eksponen (FPB 30 dan 20 = 10), lalu bandingkan basis barunya: 2³ = 8 vs 3² = 9.",
    estimasiDetik: 55,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Terkecoh oleh pangkat 30 yang terlihat lebih besar daripada 20, sehingga langsung menebak 2³⁰ > 3²⁰.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Cari FPB(30, 20) = 10. Langkah 2: Tulis ulang P = 2^(3×10) = (2³)¹⁰ = 8¹⁰. Langkah 3: Tulis ulang Q = 3^(2×10) = (3²)¹⁰ = 9¹⁰. Langkah 4: Karena pangkat sudah sama (10 > 0) dan 8 < 9, maka P < Q.",
      kenapaPengecohTerdekatSalah:
        "Simbol '>' muncul jika menganggap eksponen lebih besar selalu menghasilkan nilai lebih besar tanpa memperhitungkan basisnya.",
      trik: "Sifat (aᵐ)ᵏ = aᵐᵏ adalah kunci utama membandingkan pangkat raksasa tanpa kalkulator.",
    },
    materiId: "perbandingan-kuantitatif",
    babMateriId: "strategi-analisis",
  },

  // =========================================================================
  // TOPIK 4: SOAL CERITA (10 SOAL: 7 PG, 3 ISIAN-KETIK)
  // Kesulitan: 1 mudah, 3 sedang, 4 sulit, 2 HOTS
  // =========================================================================
  {
    id: "soal-cerita-01",
    subtes: "TIU",
    topik: "Soal cerita",
    subtopik: "Perbandingan senilai (logistik bansos)",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "mudah",
    pertanyaan:
      "Dinas Sosial menyalurkan 420 paket bantuan sembako ke Desa Makmur dan Desa Sejahtera dengan perbandingan 3 : 4. Banyak paket sembako yang diterima Desa Sejahtera adalah ...",
    opsi: {
      A: "180 paket",
      B: "210 paket",
      C: "240 paket",
      D: "260 paket",
      E: "280 paket",
    },
    kunciJawaban: "C",
    pembahasan:
      "Jumlah bagian perbandingan adalah 3 + 4 = 7 bagian. Nilai 1 bagian = 420 ÷ 7 = 60 paket. Desa Sejahtera mendapat 4 bagian, yaitu 4 × 60 = 240 paket.",
    trik: "Langsung hitung (rasio ditanya / jumlah rasio) × total = (4/7) × 420 = 4 × 60 = 240.",
    estimasiDetik: 40,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Tertukar mengambil rasio Desa Makmur (3 bagian = 180 paket) atau lupa menjumlahkan 3 + 4 sebagai penyebut.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Jumlahkan angka perbandingan: 3 + 4 = 7. Langkah 2: Cari nilai 1 bagian: 420 ÷ 7 = 60 paket. Langkah 3: Kalikan dengan porsi Desa Sejahtera (4 bagian): 4 × 60 = 240 paket.",
      kenapaPengecohTerdekatSalah:
        "Opsi A (180 paket) adalah jatah Desa Makmur, bukan Desa Sejahtera.",
      trik: "Garis bawahi subjek yang ditanyakan di kalimat terakhir soal agar tidak tertukar.",
    },
    materiId: "soal-cerita",
    babMateriId: "konsep-inti",
  },
  {
    id: "soal-cerita-02",
    subtes: "TIU",
    topik: "Soal cerita",
    subtopik: "Diskon dan persentase keuntungan (produksi koperasi)",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Koperasi UMKM memproduksi tas kain dengan biaya produksi Rp80.000 per buah. Koperasi menetapkan harga jual Rp120.000, lalu memberikan diskon 15% saat pameran daerah. Persentase keuntungan bersih koperasi per tas adalah ...",
    opsi: {
      A: "22,5%",
      B: "27,5%",
      C: "25%",
      D: "30%",
      E: "35%",
    },
    kunciJawaban: "B",
    pembahasan:
      "Harga setelah diskon = 85% × Rp120.000 = Rp102.000. Keuntungan bersih = Rp102.000 - Rp80.000 = Rp22.000. Persentase untung terhadap modal = (22.000 / 80.000) × 100% = 27,5%.",
    trik: "Hitung diskon 15% dari 120 ribu = 18 ribu (10% = 12 ribu, 5% = 6 ribu), lalu bagi laba 22 ribu dengan modal 80 ribu.",
    estimasiDetik: 55,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Sering keliru mengurangkan persentase untung awal (50%) langsung dengan diskon (15%) menjadi 35%, padahal basis persennya berbeda (modal vs harga jual).",
      kenapaJawabanBenarTepat:
        "Langkah 1: Diskon = 15% × Rp120.000 = Rp18.000. Langkah 2: Harga jual bersih = Rp120.000 - Rp18.000 = Rp102.000. Langkah 3: Laba = Rp102.000 - Rp80.000 = Rp22.000. Langkah 4: % Laba = (22.000 / 80.000) × 100% = 220/8 % = 27,5%.",
      kenapaPengecohTerdekatSalah:
        "Opsi E (35%) adalah jebakan mengurangkan 50% - 15% secara langsung tanpa menghitung harga bersih.",
      trik: "Diskon selalu dihitung dari harga jual (label), sedangkan persentase untung selalu dibagi dengan harga beli/modal.",
    },
    materiId: "soal-cerita",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "soal-cerita-03",
    subtes: "TIU",
    topik: "Soal cerita",
    subtopik: "Kecepatan, jarak, dan waktu berpapasan",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Dua mobil logistik berangkat dari Kota A dan Kota B yang berjarak 270 km pada pukul 07.30 WIB secara bersamaan dan saling mendekat. Mobil pertama melaju 60 km/jam dan mobil kedua 75 km/jam. Pukul berapa kedua mobil tersebut berpapasan?",
    opsi: {
      A: "09.00 WIB",
      B: "09.15 WIB",
      C: "09.45 WIB",
      D: "09.30 WIB",
      E: "10.00 WIB",
    },
    kunciJawaban: "D",
    pembahasan:
      "Karena berangkat bersamaan dan saling mendekat, kecepatan keduanya dijumlahkan: v = 60 + 75 = 135 km/jam. Waktu berpapasan t = 270 ÷ 135 = 2 jam. Jadi mereka berpapasan pada 07.30 + 2 jam = 09.30 WIB.",
    trik: "Berpapasan berangkat bersamaan → t = Jarak / (v₁ + v₂).",
    estimasiDetik: 45,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Keliru memakai rata-rata kecepatan (67,5 km/jam) sehingga mendapat 4 jam, atau salah menjumlahkan 60 + 75.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Hitung kecepatan relatif mendekat: v = 60 + 75 = 135 km/jam. Langkah 2: Hitung waktu tempuh: t = 270 km ÷ 135 km/jam = 2 jam. Langkah 3: Tambahkan ke jam berangkat: 07.30 + 02.00 = 09.30 WIB.",
      kenapaPengecohTerdekatSalah:
        "Opsi B (09.15) dan C (09.45) muncul akibat salah menambahkan menit pada pukul 07.30.",
      trik: "Ingat dua rumus cepat: saling mendekat (berpapasan) kecepatan DIJUMLAH, saling mengejar (menyusul) kecepatan DIKURANG.",
    },
    materiId: "soal-cerita",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "soal-cerita-04",
    subtes: "TIU",
    topik: "Soal cerita",
    subtopik: "Perbandingan berbalik nilai (proyek jalan desa)",
    tipeInteraksi: "isian-ketik",
    kesulitan: "sedang",
    pertanyaan:
      "Proyek pengaspalan jalan desa direncanakan selesai dalam 24 hari oleh 15 pekerja. Agar proyek selesai 6 hari lebih cepat, berapa tambahan pekerja yang dibutuhkan?",
    jawabanDiterima: ["5"],
    jenisKeyboard: "numerik",
    placeholder: "Ketik jumlah tambahan pekerja",
    satuan: "orang",
    pembahasan:
      "Target waktu baru = 24 - 6 = 18 hari. Total beban kerja = 24 × 15 = 360 hari-orang. Pekerja yang dibutuhkan = 360 ÷ 18 = 20 orang, sehingga tambahan pekerja = 20 - 15 = 5 orang.",
    trik: "Perbandingan berbalik nilai: pekerja baru = (24 × 15) / 18 = 20, lalu jangan lupa kurangi 15 untuk mencari TAMBAHAN.",
    estimasiDetik: 50,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Jebakan tersering adalah langsung menjawab 20 (total pekerja), padahal yang ditanyakan adalah TAMBAHAN pekerja.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Hitung total beban kerja = 24 hari × 15 pekerja = 360 hari-orang. Langkah 2: Waktu target = 24 - 6 = 18 hari. Langkah 3: Total pekerja diperlukan = 360 ÷ 18 = 20 orang. Langkah 4: Tambahan pekerja = 20 - 15 = 5 orang.",
      kenapaPengecohTerdekatSalah:
        "Jawaban 20 adalah total pekerja akhir, bukan jumlah pekerja tambahan.",
      trik: "Atau pakai rasio cepat: waktu berkurang 6/24 = 1/4 bagian (sisa 3/4), maka pekerja naik menjadi 4/3 kali → tambah 1/3 × 15 = 5 orang.",
    },
    materiId: "soal-cerita",
    babMateriId: "kerangka-utama",
  },
  {
    id: "soal-cerita-05",
    subtes: "TIU",
    topik: "Soal cerita",
    subtopik: "Bunga tunggal (koperasi simpan pinjam)",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Bu Rina menabung Rp6.000.000 di koperasi pegawai dengan bunga tunggal 8% per tahun. Setelah beberapa bulan, jumlah tabungannya menjadi Rp6.360.000. Lama Bu Rina menabung adalah ...",
    opsi: {
      A: "6 bulan",
      B: "8 bulan",
      C: "9 bulan",
      D: "10 bulan",
      E: "12 bulan",
    },
    kunciJawaban: "C",
    pembahasan:
      "Bunga yang diperoleh = Rp6.360.000 - Rp6.000.000 = Rp360.000. Bunga selama 1 tahun (12 bulan) = 8% × Rp6.000.000 = Rp480.000. Maka lama menabung = (360.000 / 480.000) × 12 bulan = (3/4) × 12 = 9 bulan.",
    trik: "Hitung bunga per tahun (Rp480.000), bagi 12 untuk bunga per bulan (Rp40.000), lalu Rp360.000 ÷ Rp40.000 = 9 bulan.",
    estimasiDetik: 55,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Lupa mengonversi satuan tahun ke bulan atau salah menghitung 8% × 6.000.000.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Total bunga diterima = Rp6.360.000 - Rp6.000.000 = Rp360.000. Langkah 2: Bunga 1 tahun = 8% × Rp6.000.000 = Rp480.000. Langkah 3: Bunga per bulan = Rp480.000 ÷ 12 = Rp40.000. Langkah 4: Lama menabung = Rp360.000 ÷ Rp40.000 = 9 bulan.",
      kenapaPengecohTerdekatSalah:
        "Opsi B (8 bulan) muncul jika keliru membagi 360 dengan 45, sedangkan D (10 bulan) jika keliru menganggap bunga per bulan Rp36.000.",
      trik: "Mencari bunga per bulan (Rp40.000) membuat pembagian terhadap total bunga jauh lebih intuitif.",
    },
    materiId: "soal-cerita",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "soal-cerita-06",
    subtes: "TIU",
    topik: "Soal cerita",
    subtopik: "Persentase bertingkat (alokasi anggaran desa)",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Dana desa dialokasikan 35% untuk infrastruktur jalan, lalu 40% dari sisanya untuk layanan kesehatan posyandu. Jika dana yang masih tersisa setelah kedua alokasi tersebut adalah Rp234.000.000, maka total dana desa mula-mula adalah ...",
    opsi: {
      A: "Rp600.000.000",
      B: "Rp585.000.000",
      C: "Rp520.000.000",
      D: "Rp650.000.000",
      E: "Rp720.000.000",
    },
    kunciJawaban: "A",
    pembahasan:
      "Sisa setelah infrastruktur = 100% - 35% = 65%. Setelah dipakai 40% dari sisanya, bagian yang masih tersisa adalah 60% × 65% = 39%. Maka total dana mula-mula = Rp234.000.000 ÷ 39% = Rp600.000.000.",
    trik: "Langsung kalikan persentase SISA: 0,65 × 0,60 = 0,39, lalu 234 ÷ 39 = 6 → Rp600 juta.",
    estimasiDetik: 65,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Menjumlahkan langsung 35% + 40% = 75% (sisa 25%), padahal 40% dihitung dari SISA dana, bukan dari total awal.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Sisa tahap 1 = 100% - 35% = 65% = 0,65 dari total. Langkah 2: Dipakai 40% dari sisa, berarti tersisa 60% dari tahap 1: 0,60 × 0,65 = 0,39 (39% dari total). Langkah 3: 39% × Total = Rp234.000.000 → Total = Rp234.000.000 ÷ 0,39 = Rp600.000.000.",
      kenapaPengecohTerdekatSalah:
        "Opsi B (Rp585 juta) dan D (Rp650 juta) muncul jika salah mengalikan persentase sisa.",
      trik: "Saat bertemu frasa 'dari sisanya', selalu kalikan komplemen persentasenya: (1 - p₁)(1 - p₂).",
    },
    materiId: "soal-cerita",
    babMateriId: "strategi-analisis",
  },
  {
    id: "soal-cerita-07",
    subtes: "TIU",
    topik: "Soal cerita",
    subtopik: "Laju kerja gabungan (renovasi gedung sekolah)",
    tipeInteraksi: "isian-ketik",
    kesulitan: "sulit",
    pertanyaan:
      "Tim A dapat menyelesaikan pengecatan gedung sekolah dalam 12 hari, sedangkan Tim B dapat menyelesaikannya dalam 18 hari. Jika kedua tim bekerja bersama selama 4 hari lalu Tim A dipindahkan ke proyek lain, berapa hari lagi Tim B harus bekerja sendiri untuk menuntaskan sisanya?",
    jawabanDiterima: ["8"],
    jenisKeyboard: "numerik",
    placeholder: "Ketik jumlah hari",
    satuan: "hari",
    pembahasan:
      "Laju gabungan Tim A dan B = 1/12 + 1/18 = 5/36 bagian per hari. Dalam 4 hari bersama, pekerjaan selesai 4 × 5/36 = 20/36 = 5/9 bagian, sehingga tersisa 4/9 bagian. Tim B (laju 1/18 per hari) menuntaskannya dalam (4/9) ÷ (1/18) = 8 hari.",
    trik: "Gunakan KPK(12, 18) = 36 unit kerja: Tim A = 3 unit/hari, Tim B = 2 unit/hari. Dalam 4 hari selesai 4 × 5 = 20 unit, sisa 16 unit ÷ 2 unit/hari = 8 hari.",
    estimasiDetik: 70,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan sering terjadi saat menjumlahkan pecahan 1/12 + 1/18 atau lupa bahwa yang ditanyakan adalah waktu TAMBAHAN Tim B saja (bukan total 4 + 8 = 12 hari).",
      kenapaJawabanBenarTepat:
        "Langkah 1: Misalkan total pekerjaan = KPK(12, 18) = 36 unit. Laju Tim A = 36/12 = 3 unit/hari, Tim B = 36/18 = 2 unit/hari. Langkah 2: Bersama selama 4 hari = 4 × (3 + 2) = 20 unit selesai. Langkah 3: Sisa pekerjaan = 36 - 20 = 16 unit. Langkah 4: Waktu Tim B sendiri = 16 ÷ 2 = 8 hari.",
      kenapaPengecohTerdekatSalah:
        "Jawaban 12 adalah total hari seluruh proyek (4 + 8), bukan hari tambahan yang dibutuhkan Tim B.",
      trik: "Metode KPK unit kerja menghilangkan pecahan dan jauh lebih cepat serta minim kesalahan hitung.",
    },
    materiId: "soal-cerita",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "soal-cerita-08",
    subtes: "TIU",
    topik: "Soal cerita",
    subtopik: "Rata-rata gabungan (distribusi beras Bulog)",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Gudang Bulog menerima kiriman beras dari Kelompok Tani Utara dengan rata-rata 45 kg per karung dan dari Kelompok Tani Selatan dengan rata-rata 55 kg per karung. Jika rata-rata keseluruhan dari 50 karung yang diterima adalah 49 kg per karung, maka banyak karung dari Kelompok Tani Selatan adalah ...",
    opsi: {
      A: "15 karung",
      B: "20 karung",
      C: "25 karung",
      D: "30 karung",
      E: "35 karung",
    },
    kunciJawaban: "B",
    pembahasan:
      "Gunakan selisih silang terhadap rata-rata gabungan (49): perbandingan Utara : Selatan = (55 - 49) : (49 - 45) = 6 : 4 = 3 : 2. Maka banyak karung Kelompok Tani Selatan = (2/5) × 50 = 20 karung.",
    trik: "Metode jembatan selisih: jarak rata-rata gabungan ke Utara = 4 dan ke Selatan = 6, tukar posisinya → rasio Utara : Selatan = 6 : 4.",
    estimasiDetik: 60,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Tertukar rasio Utara dan Selatan sehingga menjawab 30 karung (padahal rata-rata gabungan 49 lebih dekat ke 45, artinya karung Utara lebih banyak).",
      kenapaJawabanBenarTepat:
        "Langkah 1: Misalkan S = banyak karung Selatan, maka Utara = 50 - S. Langkah 2: 45(50 - S) + 55S = 49 × 50 → 2.250 + 10S = 2.450. Langkah 3: 10S = 200 → S = 20 karung.",
      kenapaPengecohTerdekatSalah:
        "Opsi D (30 karung) adalah banyak karung dari Kelompok Tani Utara, bukan Selatan.",
      trik: "Cek logika cepat: karena 49 lebih dekat ke 45 daripada ke 55, jumlah karung Selatan (55 kg) pasti kurang dari separuh (< 25).",
    },
    materiId: "soal-cerita",
    babMateriId: "strategi-analisis",
  },
  {
    id: "soal-cerita-09",
    subtes: "TIU",
    topik: "Soal cerita",
    subtopik: "Proyek terhenti, tambahan pekerja, dan biaya upah",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan:
      "Pembangunan jembatan desa ditargetkan selesai dalam 30 hari oleh 20 pekerja dengan upah Rp150.000 per orang per hari. Setelah bekerja selama 12 hari, pekerjaan terhenti 6 hari akibat banjir. Agar jembatan tetap selesai tepat waktu, kontraktor mendatangkan pekerja tambahan dengan upah lembur Rp180.000 per orang per hari (pekerja lama tetap Rp150.000/hari dan hari terhenti tidak dibayar). Total biaya upah seluruh proyek adalah ...",
    opsi: {
      A: "Rp90.000.000",
      B: "Rp91.800.000",
      C: "Rp97.200.000",
      D: "Rp93.600.000",
      E: "Rp100.800.000",
    },
    kunciJawaban: "D",
    pembahasan:
      "Total beban kerja = 30 × 20 = 600 hari-orang. Setelah 12 hari (240 hari-orang), sisa beban 360 hari-orang harus selesai dalam 30 - 12 - 6 = 12 hari, sehingga perlu 360 ÷ 12 = 30 pekerja (10 tambahan). Biaya 20 pekerja lama (24 hari kerja) = 20 × 24 × Rp150.000 = Rp72.000.000, sedangkan 10 pekerja tambahan (12 hari) = 10 × 12 × Rp180.000 = Rp21.600.000; total = Rp93.600.000.",
    trik: "Hitung upah dasar 600 × Rp150.000 = Rp90 juta, lalu tambahkan selisih upah Rp30.000 hanya untuk 10 pekerja baru × 12 hari = Rp3,6 juta → Rp93,6 juta.",
    estimasiDetik: 90,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Lupa bahwa hanya 10 pekerja tambahan yang dibayar Rp180.000/hari, atau mengira total biaya tetap Rp90.000.000 karena total hari-orang tetap 600.",
      kenapaJawabanBenarTepat:
        "Langkah 1: Total beban = 30 × 20 = 600 hari-orang. Selesai 12 hari = 240 hari-orang, sisa = 360 hari-orang. Langkah 2: Sisa waktu = 30 - 12 - 6 = 12 hari → butuh 360 ÷ 12 = 30 pekerja (20 lama + 10 tambahan). Langkah 3: Upah pekerja lama = 20 × (12 + 12) × Rp150.000 = 480 × Rp150.000 = Rp72.000.000. Langkah 4: Upah pekerja tambahan = 10 × 12 × Rp180.000 = Rp21.600.000. Total = Rp72.000.000 + Rp21.600.000 = Rp93.600.000.",
      kenapaPengecohTerdekatSalah:
        "Opsi A (Rp90 juta) lupa selisih upah lembur pekerja baru, sedangkan E (Rp100,8 juta) keliru memberi upah Rp180.000 kepada seluruh 30 pekerja di 12 hari terakhir.",
      trik: "Metode selisih upah (Rp90 juta + 120 × Rp30.000) memotong setengah waktu hitung dan langsung menampakkan angka Rp93,6 juta.",
    },
    materiId: "soal-cerita",
    babMateriId: "strategi-analisis",
  },
  {
    id: "soal-cerita-10",
    subtes: "TIU",
    topik: "Soal cerita",
    subtopik: "Kecepatan menyusul dengan jeda berhenti (pengiriman vaksin)",
    tipeInteraksi: "isian-ketik",
    kesulitan: "HOTS",
    pertanyaan:
      "Truk pendingin vaksin berangkat dari gudang provinsi pukul 06.00 WIB dengan kecepatan tetap 50 km/jam. Pukul 07.30 WIB, mobil pengawal menyusul dari tempat dan rute yang sama dengan kecepatan 75 km/jam. Sebelum menyusul truk, mobil pengawal sempat berhenti 30 menit untuk mengisi BBM, lalu melanjutkan dengan kecepatan tetap 75 km/jam. Pada jarak berapa kilometer dari gudang provinsi mobil pengawal tepat menyusul truk?",
    jawabanDiterima: ["300", "300.0", "300,0"],
    jenisKeyboard: "numerik",
    placeholder: "Ketik jarak dalam km",
    satuan: "km",
    pembahasan:
      "Total keterlambatan efektif mobil pengawal adalah 1,5 jam (selisih berangkat) + 0,5 jam (berhenti) = 2 jam, sehingga keunggulan jarak efektif truk = 2 × 50 = 100 km. Dengan selisih kecepatan 75 - 50 = 25 km/jam, mobil pengawal butuh waktu gerak aktif 100 ÷ 25 = 4 jam. Maka jarak susul = 4 × 75 = 300 km.",
    trik: "Gabungkan selisih waktu berangkat (1,5 jam) dan durasi berhenti (0,5 jam) menjadi total waktu 'rugi' 2 jam, lalu gunakan rumus susul biasa.",
    estimasiDetik: 85,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Lupa memasukkan waktu berhenti 30 menit ke dalam perhitungan sehingga hanya memakai selisih 1,5 jam (menghasilkan 225 km).",
      kenapaJawabanBenarTepat:
        "Langkah 1: Misalkan t = lama perjalanan truk (dalam jam) sejak 06.00 hingga tersusul. Waktu gerak aktif mobil pengawal = t - 1,5 - 0,5 = t - 2 jam. Langkah 2: Saat tersusul, jarak keduanya sama: 50t = 75(t - 2). Langkah 3: Bagi kedua ruas dengan 25 → 2t = 3t - 6 → t = 6 jam. Langkah 4: Jarak dari gudang = 50 × 6 = 300 km (verifikasi mobil pengawal: 4 jam aktif × 75 km/jam = 300 km).",
      kenapaPengecohTerdekatSalah:
        "Jawaban 225 km muncul jika mengabaikan waktu berhenti 30 menit mobil pengawal.",
      trik: "Setiap jeda berhenti pengejar secara matematis setara dengan menambah keterlambatan waktu berangkatnya.",
    },
    materiId: "soal-cerita",
    babMateriId: "strategi-analisis",
  },
];
