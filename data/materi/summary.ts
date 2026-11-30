import type { Subtes, TopikResmi2026 } from "@/types/syllabus";

export interface MaterialSummary {
  id: string;
  subtes: Subtes;
  topik: TopikResmi2026;
  judul: string;
  estimasiMenitBaca: number;
  tujuanBelajar: string;
  babCount: number;
  rangkumanSatuMenit: string;
  babs: { id: string; subjudul: string }[];
}

export const MATERIAL_SUMMARIES: MaterialSummary[] = [
  {
    "id": "nasionalisme",
    "subtes": "TWK",
    "topik": "Nasionalisme",
    "judul": "Nasionalisme Indonesia: Kesadaran Kebangsaan dan Pengabdian ASN",
    "estimasiMenitBaca": 12,
    "tujuanBelajar": "Setelah mempelajari materi ini, peserta mampu memahami hakikat nasionalisme Indonesia yang berakar pada Pancasila, membedakan sikap nasionalisme yang sehat dari penyimpangan seperti chauvinisme atau primordialisme sempit, serta menganalisis penerapan nilai nasionalisme dalam kasus pelayanan publik dan kebijakan Aparatur Sipil Negara (ASN) sesuai kisi-kisi Tes Wawasan Kebangsaan KepmenPANRB Nomor 674 Tahun 2026.",
    "babCount": 4,
    "rangkumanSatuMenit": "Nasionalisme Indonesia adalah kesadaran kebangsaan yang berlandaskan Pancasila dan Pembukaan UUD NRI Tahun 1945 untuk mewujudkan kepentingan nasional tanpa menghilangkan keberagaman. Sikap ini berbeda tegas dari chauvinisme (mengagungkan bangsa sendiri sambil merendahkan bangsa lain) maupun primordialisme sempit (mengutamakan suku atau golongan sendiri). Dalam konteks SKD CPNS 2026, nasionalisme ASN diuji melalui studi kasus pelayanan publik yang non-diskriminatif, dukungan terhadap kemandirian ekonomi dan budaya dalam negeri, netralitas dari polarisasi SARA, serta kemampuan menyerap kemajuan global tanpa kehilangan jati diri bangsa.",
    "babs": [
      {
        "id": "konsep-inti",
        "subjudul": "Hakikat Nasionalisme Indonesia dan Dasar Kebangsaan"
      },
      {
        "id": "kerangka-utama",
        "subjudul": "Nasionalisme Sehat vs Penyimpangan Paham Kebangsaan"
      },
      {
        "id": "penerapan-kasus",
        "subjudul": "Penerapan Nasionalisme dalam Tugas dan Peran ASN"
      },
      {
        "id": "strategi-analisis",
        "subjudul": "Strategi Menganalisis Soal HOTS Nasionalisme di CAT BKN"
      }
    ]
  },
  {
    "id": "integritas",
    "subtes": "TWK",
    "topik": "Integritas",
    "judul": "Integritas ASN: Kejujuran, Antikorupsi, dan Konsistensi Moral",
    "estimasiMenitBaca": 12,
    "tujuanBelajar": "Setelah mempelajari materi ini, peserta mampu memahami makna integritas secara utuh dalam penyelenggaraan pemerintahan, menguasai 9 nilai antikorupsi beserta delik tindak pidana korupsi utama, membedakan gratifikasi dari suap dan pemerasan, serta menyelesaikan soal studi kasus dilema etika birokrasi sesuai standar TWK KepmenPANRB Nomor 674 Tahun 2026.",
    "babCount": 4,
    "rangkumanSatuMenit": "Integritas adalah kesatuan utuh antara pikiran, ucapan, dan tindakan yang selaras dengan kejujuran, ketangguhan, komitmen, konsistensi, serta aturan hukum. Dalam SKD CPNS 2026, penguasaan materi Integritas mencakup 9 nilai antikorupsi KPK, pemahaman perbedaan antara suap, pemerasan, dan gratifikasi (wajib lapor maksimal 30 hari kerja ke KPK), penanganan konflik kepentingan melalui pengungkapan dan pengunduran diri dari pengambilan keputusan, serta keberanian menolak perintah yang melanggar hukum melalui jalur prosedural yang santun dan resmi.",
    "babs": [
      {
        "id": "konsep-inti",
        "subjudul": "Makna Integritas dan Kedudukannya dalam SKD 2026"
      },
      {
        "id": "kerangka-utama",
        "subjudul": "Sembilan Nilai Antikorupsi dan Jenis Tindak Pidana Korupsi"
      },
      {
        "id": "penerapan-kasus",
        "subjudul": "Menghadapi Dilema Etika, Konflik Kepentingan, dan Whistleblowing"
      },
      {
        "id": "strategi-analisis",
        "subjudul": "Strategi Menjawab Soal Dilema Integritas secara Presisi"
      }
    ]
  },
  {
    "id": "bela-negara",
    "subtes": "TWK",
    "topik": "Bela negara",
    "judul": "Bela Negara: Kesadaran Konstitusional, Ancaman Nonmiliter, dan Pengabdian Profesi",
    "estimasiMenitBaca": 12,
    "tujuanBelajar": "Setelah mempelajari materi ini, peserta mampu menjelaskan landasan hukum bela negara dalam UUD NRI Tahun 1945 dan undang-undang pertahanan, mengidentifikasi lima nilai dasar bela negara, membedakan ancaman militer dan nonmiliter beserta komponen pertahanan negara, serta menerapkan konsep bela negara sesuai profesi ASN dalam soal studi kasus TWK 2026.",
    "babCount": 4,
    "rangkumanSatuMenit": "Bela negara adalah tekad, sikap, dan tindakan warga negara untuk menjaga kedaulatan, keutuhan wilayah, dan keselamatan bangsa dari ancaman militer maupun nonmiliter. Landasan utamanya adalah Pasal 27 ayat (3) dan Pasal 30 ayat (1)–(2) UUD NRI Tahun 1945, UU Nomor 3 Tahun 2002, serta UU Nomor 23 Tahun 2019. Lima nilai dasar bela negara meliputi cinta tanah air, sadar berbangsa dan bernegara, setia pada Pancasila, rela berkorban, dan kemampuan awal bela negara. Bagi ASN, bentuk bela negara paling nyata adalah pengabdian sesuai profesi untuk menjaga ketahanan nasional di bidang pelayanan, kesehatan, pendidikan, ekonomi, dan keamanan siber.",
    "babs": [
      {
        "id": "konsep-inti",
        "subjudul": "Konsep Bela Negara dan Landasan Konstitusionalnya"
      },
      {
        "id": "kerangka-utama",
        "subjudul": "Lima Nilai Dasar Bela Negara dan Jenis Ancaman Kontemporer"
      },
      {
        "id": "penerapan-kasus",
        "subjudul": "Bela Negara dalam Pengabdian Profesi dan Ketahanan Nasional"
      },
      {
        "id": "strategi-analisis",
        "subjudul": "Strategi Membedakan Bela Negara dengan Nasionalisme dan Integritas"
      }
    ]
  },
  {
    "id": "empat-konsensus-kebangsaan",
    "subtes": "TWK",
    "topik": "Empat konsensus kebangsaan",
    "judul": "Empat Konsensus Kebangsaan: Pancasila, UUD NRI 1945, NKRI, dan Bhinneka Tunggal Ika",
    "estimasiMenitBaca": 14,
    "tujuanBelajar": "Setelah mempelajari materi ini, peserta mampu memahami kedudukan dan keterkaitan empat konsensus dasar berbangsa dan bernegara (Pancasila, UUD NRI Tahun 1945, NKRI, dan Bhinneka Tunggal Ika), memetakan pengamalan sila-sila Pancasila serta pasal-pasal strategis UUD NRI Tahun 1945 pasca-amendemen, dan mengaplikasikannya dalam analisis soal TWK KepmenPANRB Nomor 674 Tahun 2026.",
    "babCount": 4,
    "rangkumanSatuMenit": "Empat konsensus kebangsaan terdiri atas Pancasila (dasar negara dan ideologi terbuka), UUD NRI Tahun 1945 (hukum dasar tertinggi dengan Pembukaan yang tetap dan batang tubuh hasil 4 kali amendemen), NKRI (bentuk negara kesatuan yang tidak dapat diubah sesuai Pasal 37 ayat (5) dengan otonomi daerah di luar 6 urusan absolut pusat), serta Bhinneka Tunggal Ika (semboyan persatuan dalam kemajemukan pada Pasal 36A). Penguasaan pembedaan sila Pancasila, kewenangan lembaga negara (terutama MA vs MK), dan batas kewenangan pusat-daerah menjadi kunci menaklukkan soal TWK bertopik ini.",
    "babs": [
      {
        "id": "konsep-inti",
        "subjudul": "Pengertian dan Kedudukan Empat Konsensus Kebangsaan"
      },
      {
        "id": "kerangka-utama",
        "subjudul": "Peta Sila Pancasila, Lambang, dan Pasal Kunci UUD NRI 1945"
      },
      {
        "id": "penerapan-kasus",
        "subjudul": "Sinergi NKRI, Otonomi Daerah, dan Bhinneka Tunggal Ika"
      },
      {
        "id": "strategi-analisis",
        "subjudul": "Strategi Bedah Soal Empat Konsensus Kebangsaan"
      }
    ]
  },
  {
    "id": "bahasa-indonesia",
    "subtes": "TWK",
    "topik": "Bahasa Indonesia",
    "judul": "Bahasa Indonesia: Kaidah Ejaan, Kalimat Efektif, dan Pemahaman Wacana Dinas",
    "estimasiMenitBaca": 12,
    "tujuanBelajar": "Setelah mempelajari materi ini, peserta mampu memahami kedudukan bahasa Indonesia dalam konstitusi dan undang-undang, menerapkan kaidah ejaan (PUEBI/EYD V) dan kosakata baku sesuai KBBI, menyusun serta mengoreksi kalimat efektif, serta menentukan ide pokok dan simpulan paragraf secara cepat untuk menjawab soal TWK sesuai KepmenPANRB Nomor 674 Tahun 2026.",
    "babCount": 4,
    "rangkumanSatuMenit": "Bahasa Indonesia berkedudukan sebagai bahasa persatuan (Sumpah Pemuda 1928) sekaligus bahasa resmi kenegaraan (Pasal 36 UUD NRI 1945 dan UU Nomor 24 Tahun 2009). Dalam SKD CPNS 2026, materi Bahasa Indonesia menguji penguasaan kaidah PUEBI/EYD V (huruf kapital, kata depan vs imbuhan, tanda baca), kosakata baku KBBI (analisis, praktik, risiko, izin, hierarki, asas, mengubah), kalimat efektif (bersubjek-predikat jelas, hemat kata, sejajar, dan logis), serta kemampuan menangkap ide pokok dan simpulan paragraf secara cermat tanpa terkecoh informasi di luar teks.",
    "babs": [
      {
        "id": "konsep-inti",
        "subjudul": "Kedudukan Bahasa Indonesia dan Ruang Lingkup Uji TWK 2026"
      },
      {
        "id": "kerangka-utama",
        "subjudul": "Kaidah Ejaan (PUEBI/EYD V) dan Kosakata Baku KBBI"
      },
      {
        "id": "penerapan-kasus",
        "subjudul": "Syarat Kalimat Efektif dan Analisis Paragraf Dinas"
      },
      {
        "id": "strategi-analisis",
        "subjudul": "Strategi Cepat Menaklukkan Soal Bahasa Indonesia di CAT BKN"
      }
    ]
  },
  {
    "id": "silogisme",
    "subtes": "TIU",
    "topik": "Silogisme",
    "judul": "Silogisme: Penarikan Kesimpulan Deduktif yang Sahih",
    "estimasiMenitBaca": 8,
    "tujuanBelajar": "Menguasai kaidah penarikan kesimpulan deduktif berbasis premis kategoris, implikasi kondisional, kuantor universal-eksistensial, dan negasi majemuk agar mampu menentukan kesimpulan yang 100% sahih sesuai kisi-kisi TIU Verbal KepmenPANRB Nomor 674 Tahun 2026.",
    "babCount": 4,
    "rangkumanSatuMenit": "Silogisme menguji kesahihan bentuk penarikan kesimpulan deduktif, bukan opini faktual. Kuasai kuantor ('sebagian' = minimal satu), patuhi aturan kualitas-kuantitas (ada premis partikular → simpulan partikular; ada negatif → simpulan negatif), dan gunakan hukum Modus Ponens, Modus Tollens, Silogisme Transitif, Disjungtif, serta Kontraposisi (P → Q ≡ ¬Q → ¬P). Hindari membalik implikasi atau mengingkari anteseden, dan selalu verifikasi bahwa tidak ada konsep baru di luar premis.",
    "babs": [
      {
        "id": "konsep-inti",
        "subjudul": "Hakikat Penalaran Deduktif dan Struktur Premis"
      },
      {
        "id": "kerangka-utama",
        "subjudul": "Hukum Silogisme: Modus Ponens, Tollens, Transitif, dan Ekuivalensi"
      },
      {
        "id": "penerapan-kasus",
        "subjudul": "Penerapan pada Premis Bertingkat dan Kalimat Kompleks"
      },
      {
        "id": "strategi-analisis",
        "subjudul": "Strategi Cepat Eliminasi Opsi di Layar CAT BKN"
      }
    ]
  },
  {
    "id": "penalaran-induktif",
    "subtes": "TIU",
    "topik": "Penalaran induktif",
    "judul": "Penalaran Induktif: Generalisasi, Pola Hubungan, dan Evaluasi Argumen",
    "estimasiMenitBaca": 8,
    "tujuanBelajar": "Mampu menyimpulkan pola umum dari fakta khusus, mengenali hubungan kausalitas dan kesamaan relasi antarkonsep, serta mengevaluasi kekuatan argumen (penguat, pelemah, asumsi tersembunyi) secara objektif sesuai kisi-kisi TIU Verbal SKD 2026.",
    "babCount": 4,
    "rangkumanSatuMenit": "Penalaran induktif menarik kecenderungan umum, hubungan kausal, atau evaluasi kekuatan argumen dari fakta-fakta spesifik. Kesimpulan induktif yang baik selalu proporsional terhadap sampel dan menghindari klaim absolut. Dalam mengevaluasi argumen kausal, bedakan korelasi dari sebab-akibat murni: pelemah terkuat memunculkan variabel perancu atau kausalitas terbalik, sedangkan penguat terkuat menyingkirkan faktor alternatif atau menghadirkan kelompok kontrol.",
    "babs": [
      {
        "id": "konsep-inti",
        "subjudul": "Perbedaan Penalaran Induktif dan Deduktif dalam SKD 2026"
      },
      {
        "id": "kerangka-utama",
        "subjudul": "Kerangka Evaluasi Kekuatan Argumen dan Kausalitas"
      },
      {
        "id": "penerapan-kasus",
        "subjudul": "Penerapan pada Pola Data, Induksi Relasional, dan Teks Kebijakan"
      },
      {
        "id": "strategi-analisis",
        "subjudul": "Strategi Cepat Memilih Jawaban Paling Didukung Bukti"
      }
    ]
  },
  {
    "id": "analitis",
    "subtes": "TIU",
    "topik": "Analitis",
    "judul": "Penalaran Analitis: Pemetaan Urutan, Posisi, dan Kendala",
    "estimasiMenitBaca": 8,
    "tujuanBelajar": "Menguasai teknik pemodelan visual (garis urutan, diagram melingkar, matriks distribusi, dan cabang syarat) untuk memecahkan soal penalaran analitis multi-kendala secara akurat dan cepat di ujian CAT SKD 2026.",
    "babCount": 4,
    "rangkumanSatuMenit": "Penalaran analitis adalah permainan memetakan syarat ke dalam diagram yang tepat: garis slot untuk urutan linear, lingkaran untuk meja bundar, dan matriks untuk penugasan/jadwal. Eksekusi syarat dari yang paling kaku (posisi pasti dan blok berdekatan) hingga syarat larangan, bedakan tegas antara 'sebelum' dan 'tepat sebelum', serta gunakan eliminasi per syarat untuk soal pilihan susunan lengkap.",
    "babs": [
      {
        "id": "konsep-inti",
        "subjudul": "Karakteristik Soal Analitis dan Prinsip Tidak Menghafal di Kepala"
      },
      {
        "id": "kerangka-utama",
        "subjudul": "Notasi Simbolik Standar untuk Menghemat Waktu"
      },
      {
        "id": "penerapan-kasus",
        "subjudul": "Menangani Percabangan Kasus dan Syarat Negatif"
      },
      {
        "id": "strategi-analisis",
        "subjudul": "Strategi Eliminasi Cepat untuk Soal Pilihan Ganda"
      }
    ]
  },
  {
    "id": "berhitung",
    "subtes": "TIU",
    "topik": "Berhitung",
    "judul": "Kemampuan Berhitung: Operasi Bilangan, Pecahan, Persen, dan Aljabar Cepat",
    "estimasiMenitBaca": 9,
    "tujuanBelajar": "Menguasai urutan operasi hitung, konversi pecahan-desimal-persen istimewa, sifat distributif dan identitas aljabar, serta teknik estimasi angka satuan agar mampu menyelesaikan soal berhitung TIU Numerik dengan cepat dan nol kesalahan hitung.",
    "babCount": 4,
    "rangkumanSatuMenit": "Kunci berhitung cepat di TIU Numerik bukan kecepatan coret-coretan manual, melainkan ketajaman mengenali pola: patuhi urutan operasi Kabataku, ubah persen istimewa ke pecahan (per-8, per-6, per-3), manfaatkan sifat distributif a(b+c) serta selisih kuadrat (a-b)(a+b), geser koma secara seimbang pada pembagian desimal, dan gunakan cek digit satuan serta estimasi untuk menghemat waktu.",
    "babs": [
      {
        "id": "konsep-inti",
        "subjudul": "Urutan Operasi Hitung dan Konversi Pecahan-Persen Istimewa"
      },
      {
        "id": "kerangka-utama",
        "subjudul": "Sifat Distributif, Identitas Aljabar, Pangkat, dan Akar"
      },
      {
        "id": "penerapan-kasus",
        "subjudul": "Teknik Manipulasi Desimal, Persen Bolak-Balik, dan Penyederhanaan"
      },
      {
        "id": "strategi-analisis",
        "subjudul": "Teknik Estimasi, Digit Satuan, dan Pembulatan Aman"
      }
    ]
  },
  {
    "id": "deret-angka",
    "subtes": "TIU",
    "topik": "Deret angka",
    "judul": "Deret Angka: Mengenali Pola Lapis Tunggal, Bertingkat, dan Larik",
    "estimasiMenitBaca": 8,
    "tujuanBelajar": "Mampu mengidentifikasi pola barisan aritmetika, geometri, bertingkat dua lapis, selang-seling (larik), Fibonacci, kuadrat/kubik, serta kombinasi operasi secara sistematis dan cepat sesuai kisi-kisi TIU Numerik SKD 2026.",
    "babCount": 4,
    "rangkumanSatuMenit": "Menaklukkan deret angka dimulai dari memindai kontur pertumbuhan: naik pelan (aritmetika/bertingkat), melonjak cepat (geometri/pangkat/kombinasi), atau naik-turun panjang (larik 2–3). Tulis selisih lapis pertama dan kedua, kuasai bilangan kuadrat-kubik-prima, pisahkan pembilang-penyebut pada pecahan, dan selalu verifikasi pola pada seluruh transisi yang tersedia.",
    "babs": [
      {
        "id": "konsep-inti",
        "subjudul": "Prinsip Pembacaan Pola Barisan Bilangan"
      },
      {
        "id": "kerangka-utama",
        "subjudul": "Rumus Barisan dan Teknik Bedah Lapis Bertingkat"
      },
      {
        "id": "penerapan-kasus",
        "subjudul": "Menangani Deret Rumpang di Tengah dan Deret Campuran Huruf-Angka"
      },
      {
        "id": "strategi-analisis",
        "subjudul": "Algoritma Pencarian Pola 20 Detik di Kertas Buram"
      }
    ]
  },
  {
    "id": "perbandingan-kuantitatif",
    "subtes": "TIU",
    "topik": "Perbandingan kuantitatif",
    "judul": "Perbandingan Kuantitatif: Relasi X dan Y, Pertidaksamaan, dan Rasio",
    "estimasiMenitBaca": 8,
    "tujuanBelajar": "Menguasai teknik membandingkan dua besaran kuantitatif (X dan Y atau P dan Q) menggunakan sifat pertidaksamaan, perbandingan senilai-berbalik nilai, serta pengujian batas domain bilangan agar tidak terjebak pada kasus hubungan yang tidak dapat ditentukan.",
    "babCount": 4,
    "rangkumanSatuMenit": "Perbandingan kuantitatif berfokus pada relasi X dan Y tanpa wajib menghitung penuh. Sederhanakan kedua sisi seperti timbangan, gunakan kali silang untuk pecahan positif, balik tanda jika dikali bilangan negatif, dan bedakan perbandingan senilai (kali silang) dari berbalik nilai (kali lurus). Selalu periksa syarat domain dan uji empat zona bilangan (positif > 1, pecahan 0–1, nol, negatif) agar tidak terjebak melupakan akar negatif atau kasus hubungan tidak dapat ditentukan.",
    "babs": [
      {
        "id": "konsep-inti",
        "subjudul": "Esensi Perbandingan Kuantitatif: Membandingkan, Bukan Selalu Menghitung Penuh"
      },
      {
        "id": "kerangka-utama",
        "subjudul": "Hukum Pertidaksamaan, Perbandingan Senilai, dan Berbalik Nilai"
      },
      {
        "id": "penerapan-kasus",
        "subjudul": "Teknik Uji Zona Bilangan dan Pembandingan Tanpa Hitung Penuh"
      },
      {
        "id": "strategi-analisis",
        "subjudul": "Strategi Cepat Verifikasi Hubungan X dan Y"
      }
    ]
  },
  {
    "id": "soal-cerita",
    "subtes": "TIU",
    "topik": "Soal cerita",
    "judul": "Soal Cerita Numerik: Pemodelan Aritmetika Sosial, Gerak, Rata-Rata, dan Kerja",
    "estimasiMenitBaca": 9,
    "tujuanBelajar": "Mampu menerjemahkan soal cerita kontekstual ke dalam model matematika yang tepat mencakup kecepatan-jarak-waktu, rata-rata gabungan, aritmetika sosial (untung-rugi, diskon ganda, bunga sederhana), serta proyek pekerjaan bersama dengan cepat dan akurat.",
    "babCount": 4,
    "rangkumanSatuMenit": "Kunci soal cerita TIU Numerik adalah menyamakan satuan sejak awal, membaca target pertanyaan dengan jeli (total vs tambahan), dan memakai rumus strategis: berpapasan (jumlah kecepatan), menyusul (selisih kecepatan), untung/rugi (selalu per harga beli), diskon ganda (kalikan persentase bayar), rata-rata gabungan (metode jungkat-jungkit), serta proyek terhenti ((pekerja × hari henti) ÷ sisa hari). Selalu lakukan uji kewajaran sebelum memilih jawaban.",
    "babs": [
      {
        "id": "konsep-inti",
        "subjudul": "Seni Menerjemahkan Narasi ke Model Matematika"
      },
      {
        "id": "kerangka-utama",
        "subjudul": "Kumpulan Rumus Lengkap Soal Cerita Numerik"
      },
      {
        "id": "penerapan-kasus",
        "subjudul": "Penerapan Rumus Cepat pada Kasus Proyek Terhenti dan Rata-Rata"
      },
      {
        "id": "strategi-analisis",
        "subjudul": "Strategi Estimasi, Uji Kewajaran, dan Substitusi Opsi"
      }
    ]
  },
  {
    "id": "serial",
    "subtes": "TIU",
    "topik": "Serial",
    "judul": "Figural Serial: Membaca Pola Perubahan Berkelanjutan",
    "estimasiMenitBaca": 8,
    "tujuanBelajar": "Setelah mempelajari materi ini, peserta mampu mengidentifikasi kaidah transformasi visual dalam deret gambar berurutan—meliputi rotasi, refleksi, penambahan atau pengurangan elemen, perubahan arsir atau warna, pergeseran posisi, hingga kombinasi dua aturan sekaligus—serta memprediksi gambar berikutnya secara sistematis dan akurat sesuai standar TIU Figural pada KepmenPANRB Nomor 674 Tahun 2026.",
    "babCount": 4,
    "rangkumanSatuMenit": "Figural Serial menguji kemampuan membaca aturan perubahan berkelanjutan dari satu kotak ke kotak berikutnya. Kunci keberhasilannya adalah memecah gambar menjadi atribut terpisah—arsir (solid, outline, striped, half), orientasi (rotasi dan refleksi), posisi spasial, jumlah elemen, serta kombinasi dua aturan sekaligus—lalu melacaknya satu per satu dengan urutan cepat A-O-P-J. Selalu uji konsistensi perubahan dari Kotak 1 hingga Kotak 4, waspadai perbedaan rotasi 180° dengan refleksi, dan segera periksa pola lompat (1-3-5) apabila transisi bersebelahan tampak tidak beraturan.",
    "babs": [
      {
        "id": "konsep-inti",
        "subjudul": "Hakikat Penalaran Figural Serial dalam TIU 2026"
      },
      {
        "id": "kerangka-utama",
        "subjudul": "Enam Jenis Transformasi Utama dalam Figural Serial"
      },
      {
        "id": "penerapan-kasus",
        "subjudul": "Penerapan Kasus: Melacak Multi-Elemen dan Pergeseran Posisi"
      },
      {
        "id": "strategi-analisis",
        "subjudul": "Prosedur 25 Detik dan Eliminasi Opsi pada CAT BKN"
      }
    ]
  },
  {
    "id": "analogi",
    "subtes": "TIU",
    "topik": "Analogi",
    "judul": "Figural Analogi: Memetakan Relasi Transformasi Antar-Pasangan",
    "estimasiMenitBaca": 8,
    "tujuanBelajar": "Setelah mempelajari materi ini, peserta mampu mengekstrak aturan transformasi dari pasangan gambar acuan (A → B) dan menerapkannya secara persis dan proporsional pada gambar target (C → ?) untuk seluruh jenis operasi visual—rotasi, refleksi, penambahan/pengurangan elemen, pembalikan arsir, pergeseran posisi, hingga transformasi gabungan—sesuai kisi-kisi TIU Figural pada KepmenPANRB Nomor 674 Tahun 2026.",
    "babCount": 4,
    "rangkumanSatuMenit": "Figural Analogi (A : B :: C : ?) menuntut peserta mengekstrak operator transformasi dari pasangan pertama lalu menerapkannya secara persis ke gambar ketiga. Kunci ketepatannya adalah merumuskan perubahan secara netral—baik rotasi, refleksi, penambahan/pengurangan elemen, perubahan arsir (solid, outline, striped, half), pergeseran posisi, maupun gabungan dua aturan sekaligus—sambil memperhatikan aspek invarian yang tidak berubah. Bila jalur horizontal A → B terasa ambigu, gunakan uji silang vertikal A → C untuk mengunci jawaban tunggal yang valid.",
    "babs": [
      {
        "id": "konsep-inti",
        "subjudul": "Prinsip Penalaran Proporsional dalam Figural Analogi"
      },
      {
        "id": "kerangka-utama",
        "subjudul": "Klasifikasi Operator Transformasi pada Pasangan A → B"
      },
      {
        "id": "penerapan-kasus",
        "subjudul": "Penerapan Kasus: Membedah Transformasi Ganda dan Aspek Invarian"
      },
      {
        "id": "strategi-analisis",
        "subjudul": "Strategi Verbalisasi Operator dan Eliminasi Terarah"
      }
    ]
  },
  {
    "id": "penalaran-matriks",
    "subtes": "TIU",
    "topik": "Penalaran matriks",
    "judul": "Penalaran Matriks 3×3: Dekomposisi Aturan Baris, Kolom, dan Logika Visual",
    "estimasiMenitBaca": 9,
    "tujuanBelajar": "Setelah mempelajari materi ini, peserta mampu menganalisis kisi gambar 3×3 secara sistematis melalui pembacaan baris, kolom, dan diagonal—mencakup distribusi bentuk/arsir, progresi rotasi dan refleksi, penambahan/pengurangan elemen, pergeseran posisi, operasi gabungan (superposisi/XOR), serta kombinasi dua aturan independen—untuk menentukan sel ke-9 secara akurat sesuai standar TIU Figural pada KepmenPANRB Nomor 674 Tahun 2026.",
    "babCount": 4,
    "rangkumanSatuMenit": "Penalaran Matriks 3×3 menguji kemampuan menemukan aturan dua dimensi (baris dan kolom) untuk melengkapi sel ke-9. Strategi paling andal adalah melakukan dekomposisi fitur—memisahkan distribusi bentuk/arsir (solid, outline, striped, half), rotasi dan refleksi, penambahan/pengurangan elemen, pergeseran posisi, hingga superposisi (OR/XOR)—lalu mengujinya melalui Protokol 4-Pintu. Setiap hipotesis dari Baris 1 wajib diverifikasi pada Baris 2 dan diuji silang dengan Kolom 3 agar jawaban akhir bebas dari jebakan pengecoh.",
    "babs": [
      {
        "id": "konsep-inti",
        "subjudul": "Arsitektur Kognitif Penalaran Matriks 3×3 dalam TIU 2026"
      },
      {
        "id": "kerangka-utama",
        "subjudul": "Taksonomi Aturan dan Enam Transformasi pada Matriks 3×3"
      },
      {
        "id": "penerapan-kasus",
        "subjudul": "Penerapan Kasus: Membongkar Matriks Multi-Aturan (Rotasi + Posisi + Arsir)"
      },
      {
        "id": "strategi-analisis",
        "subjudul": "Protokol Pemindaian Matriks 3×3 di Bawah Tekanan Waktu"
      }
    ]
  },
  {
    "id": "pelayanan-publik",
    "subtes": "TKP",
    "topik": "Pelayanan publik",
    "judul": "Pelayanan Publik: Pola Pikir ASN Solutif, Ramah, dan Taat Prosedur",
    "estimasiMenitBaca": 10,
    "tujuanBelajar": "Setelah mempelajari materi ini, Anda mampu memahami hakikat pelayanan publik berdasarkan UU Nomor 25 Tahun 2009 dan KepmenPANRB Nomor 674 Tahun 2026, membedakan secara presisi respons bernilai 5 hingga 1 pada skenario layanan ASN, serta memilih tindakan yang proaktif, solutif, inklusif, dan tetap berada di koridor regulasi resmi.",
    "babCount": 4,
    "rangkumanSatuMenit": "Pelayanan publik dalam TKP SKD 2026 menguji keselarasan antara keramahtamahan, empati, kepatuhan pada SOP (UU Nomor 25 Tahun 2009), dan tindakan solutif sesuai Core Values Berorientasi Pelayanan (UU Nomor 20 Tahun 2023). Poin 5 selalu dipegang oleh ASN yang proaktif menyelesaikan kebutuhan warga secara legal, transparan, adil, dan ramah terhadap kelompok rentan—bukan yang sekadar sopan namun pasif (poin 4), apalagi yang melanggar aturan demi jalan pintas (poin 1–2).",
    "babs": [
      {
        "id": "konsep-inti",
        "subjudul": "Hakikat Pelayanan Publik dalam SKD CPNS 2026"
      },
      {
        "id": "kerangka-utama",
        "subjudul": "Peta Pola Pikir Poin 5, 4, 3, 2, dan 1 pada Pelayanan Publik"
      },
      {
        "id": "penerapan-kasus",
        "subjudul": "Penerapan pada Kasus Nyata Layanan Pemerintahan"
      },
      {
        "id": "strategi-analisis",
        "subjudul": "Strategi Analisis Cepat Membedakan Opsi Poin 5 dan Poin 4"
      }
    ]
  },
  {
    "id": "jejaring-kerja",
    "subtes": "TKP",
    "topik": "Jejaring kerja",
    "judul": "Jejaring Kerja: Kolaborasi Lintas Unit, Sinergi, dan Kemitraan Berdampak",
    "estimasiMenitBaca": 10,
    "tujuanBelajar": "Setelah mempelajari materi ini, Anda mampu memahami indikator Jejaring kerja sesuai KepmenPANRB Nomor 674 Tahun 2026 dan Core Values Kolaboratif ASN, membedakan respons poin 5 hingga 1 dalam situasi kerja tim maupun kemitraan lintas instansi, serta memilih strategi kolaborasi yang inklusif, transparan, dan berorientasi tujuan organisasi.",
    "babCount": 4,
    "rangkumanSatuMenit": "Jejaring kerja dalam TKP SKD 2026 menilai kemampuan ASN membangun relasi profesional, berkolaborasi lintas unit maupun lintas sektor, dan menghapus ego sektoral sesuai nilai Kolaboratif BerAKHLAK (UU Nomor 20 Tahun 2023). Poin 5 selalu diraih melalui inisiatif komunikasi yang terbuka, inklusif, solutif, dan berorientasi pada tujuan bersama tanpa melanggar etika atau regulasi—mengungguli sikap pasif menunggu arahan (poin 4) maupun kerja individualistis (poin 3).",
    "babs": [
      {
        "id": "konsep-inti",
        "subjudul": "Makna Jejaring Kerja dalam Birokrasi Modern dan SKD 2026"
      },
      {
        "id": "kerangka-utama",
        "subjudul": "Gradasi Pola Pikir Poin 5, 4, 3, 2, dan 1 pada Jejaring Kerja"
      },
      {
        "id": "penerapan-kasus",
        "subjudul": "Penerapan Jejaring Kerja dalam Berbagai Situasi ASN"
      },
      {
        "id": "strategi-analisis",
        "subjudul": "Strategi Membedakan Opsi Poin 5 vs Poin 4 pada Jejaring Kerja"
      }
    ]
  },
  {
    "id": "sosial-budaya",
    "subtes": "TKP",
    "topik": "Sosial budaya",
    "judul": "Sosial Budaya: Kepekaan Multikultural, Inklusivitas, dan Perekat Bangsa",
    "estimasiMenitBaca": 10,
    "tujuanBelajar": "Setelah mempelajari materi ini, Anda mampu memahami peran ASN sebagai perekat dan pemersatu bangsa dalam masyarakat majemuk sesuai KepmenPANRB Nomor 674 Tahun 2026 dan UU Nomor 20 Tahun 2023, membedakan pola respons poin 5 hingga 1 dalam dinamika keberagaman di tempat kerja maupun masyarakat, serta memilih sikap adaptif, empatik, dan non-diskriminatif.",
    "babCount": 4,
    "rangkumanSatuMenit": "Sosial budaya dalam TKP SKD 2026 menguji peran ASN sebagai perekat dan pemersatu bangsa (UU Nomor 20 Tahun 2023) yang mampu bekerja efektif di tengah masyarakat majemuk. Poin 5 dicapai melalui inklusivitas aktif: tulus menghargai perbedaan, proaktif mempelajari budaya setempat, meredam stereotip secara santun, dan melayani seluruh lapisan masyarakat secara setara tanpa melanggar regulasi—bukan sekadar toleran pasif (poin 4) atau memilih zona nyaman sesama kelompok (poin 3).",
    "babs": [
      {
        "id": "konsep-inti",
        "subjudul": "ASN sebagai Perekat Bangsa dalam Keberagaman Indonesia"
      },
      {
        "id": "kerangka-utama",
        "subjudul": "Peta Pola Pikir Poin 5, 4, 3, 2, dan 1 pada Sosial Budaya"
      },
      {
        "id": "penerapan-kasus",
        "subjudul": "Penerapan Kepekaan Sosial Budaya di Lingkungan Kerja ASN"
      },
      {
        "id": "strategi-analisis",
        "subjudul": "Strategi Analisis Cepat Soal TKP Sosial Budaya"
      }
    ]
  },
  {
    "id": "adaptasi-tik",
    "subtes": "TKP",
    "topik": "Adaptasi terhadap perkembangan teknologi informasi dan komunikasi",
    "judul": "Adaptasi terhadap Perkembangan TIK: Transformasi Digital, SPBE, dan Keamanan Data ASN",
    "estimasiMenitBaca": 11,
    "tujuanBelajar": "Setelah mempelajari materi ini, Anda mampu memahami tuntutan kompetensi Adaptasi terhadap perkembangan teknologi informasi dan komunikasi berdasarkan KepmenPANRB Nomor 674 Tahun 2026 dan Perpres SPBE Nomor 95 Tahun 2018, membedakan respons poin 5 hingga 1 dalam adopsi sistem digital pemerintahan, serta menerapkan prinsip efektivitas kerja, kolaborasi digital, dan keamanan informasi secara seimbang.",
    "babCount": 4,
    "rangkumanSatuMenit": "Adaptasi terhadap perkembangan teknologi informasi dan komunikasi dalam TKP SKD 2026 (KepmenPANRB Nomor 674 Tahun 2026) menilai kesiapan ASN mendukung transformasi digital dan SPBE (Perpres Nomor 95 Tahun 2018). Skor 5 diraih oleh ASN yang proaktif mempelajari dan memanfaatkan teknologi resmi untuk meningkatkan kinerja, sabar mendampingi rekan yang mengalami kesenjangan digital tanpa mengambil alih akunnya, melaporkan kendala teknis melalui kanal resmi, serta teguh menjaga keamanan data dan etika digital.",
    "babs": [
      {
        "id": "konsep-inti",
        "subjudul": "Mengapa Adaptasi TIK Menjadi Kompetensi Kunci ASN 2026"
      },
      {
        "id": "kerangka-utama",
        "subjudul": "Gradasi Pola Pikir Poin 5, 4, 3, 2, dan 1 pada Adaptasi TIK"
      },
      {
        "id": "penerapan-kasus",
        "subjudul": "Penerapan Adaptasi TIK dalam Skenario Digital Pemerintahan"
      },
      {
        "id": "strategi-analisis",
        "subjudul": "Strategi Jitu Memilih Poin 5 pada Soal Adaptasi TIK"
      }
    ]
  },
  {
    "id": "profesionalisme",
    "subtes": "TKP",
    "topik": "Profesionalisme",
    "judul": "Profesionalisme: Integritas Kinerja, Tanggung Jawab, dan Manajemen Prioritas ASN",
    "estimasiMenitBaca": 10,
    "tujuanBelajar": "Setelah mempelajari materi ini, Anda mampu memahami indikator Profesionalisme sesuai KepmenPANRB Nomor 674 Tahun 2026 dan nilai Akuntabel serta Kompeten pada UU Nomor 20 Tahun 2023, membedakan respons poin 5 hingga 1 dalam situasi tekanan kerja maupun konflik kepentingan, serta mengambil keputusan kerja yang disiplin, objektif, tuntas, dan bertanggung jawab.",
    "babCount": 4,
    "rangkumanSatuMenit": "Profesionalisme dalam TKP SKD 2026 menguji konsistensi ASN menjalankan tugas jabatan secara tuntas, bermutu, disiplin, objektif, dan berintegritas sesuai Core Values Akuntabel serta Kompeten (UU Nomor 20 Tahun 2023). Skor 5 diraih ketika Anda mampu mengatur prioritas di bawah tekanan, memisahkan kepentingan pribadi dari kewajiban dinas, jujur memperbaiki kesalahan tanpa mencari alasan, terbuka terhadap evaluasi, serta berani menolak pelanggaran aturan secara santun dan tegas.",
    "babs": [
      {
        "id": "konsep-inti",
        "subjudul": "Hakikat Profesionalisme ASN dalam SKD CPNS 2026"
      },
      {
        "id": "kerangka-utama",
        "subjudul": "Peta Pola Pikir Poin 5, 4, 3, 2, dan 1 pada Profesionalisme"
      },
      {
        "id": "penerapan-kasus",
        "subjudul": "Penerapan Profesionalisme pada Dilema Kerja ASN"
      },
      {
        "id": "strategi-analisis",
        "subjudul": "Strategi Membedakan Poin 5 dan Poin 4 pada Soal Profesionalisme"
      }
    ]
  },
  {
    "id": "anti-radikalisme",
    "subtes": "TKP",
    "topik": "Anti radikalisme",
    "judul": "Anti Radikalisme: Keteguhan Ideologi Pancasila, Deteksi Dini, dan Pencegahan Terukur",
    "estimasiMenitBaca": 11,
    "tujuanBelajar": "Setelah mempelajari materi ini, Anda mampu memahami indikator Anti radikalisme sesuai KepmenPANRB Nomor 674 Tahun 2026, UU Nomor 5 Tahun 2018, dan UU Nomor 20 Tahun 2023, membedakan respons poin 5 hingga 1 dalam menghadapi paparan paham intoleran/ekstremis di lingkungan kerja maupun ruang digital, serta memilih langkah pencegahan yang tegas, bijak, taat hukum, dan menyejukkan.",
    "babCount": 4,
    "rangkumanSatuMenit": "Anti radikalisme dalam TKP SKD 2026 mengukur keteguhan ASN terhadap Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika (UU Nomor 20 Tahun 2023) serta kepekaan deteksi dini sesuai semangat pencegahan dalam UU Nomor 5 Tahun 2018. Poin 5 diraih melalui sikap yang tegas menolak intoleransi dan ekstremisme, objektif tidak asal menuduh, proaktif memberikan edukasi atau kontra-narasi yang menyejukkan, serta melaporkan indikasi nyata melalui pimpinan atau aparat berwenang secara taat hukum.",
    "babs": [
      {
        "id": "konsep-inti",
        "subjudul": "Makna Anti Radikalisme dan Ketahanan Ideologi ASN 2026"
      },
      {
        "id": "kerangka-utama",
        "subjudul": "Peta Pola Pikir Poin 5, 4, 3, 2, dan 1 pada Anti Radikalisme"
      },
      {
        "id": "penerapan-kasus",
        "subjudul": "Penerapan Sikap Anti Radikalisme di Lingkungan Kerja dan Ruang Digital"
      },
      {
        "id": "strategi-analisis",
        "subjudul": "Strategi Analisis Cepat Soal TKP Anti Radikalisme"
      }
    ]
  }
];

export const MATERIAL_SUMMARY_BY_ID: Record<string, MaterialSummary> = Object.fromEntries(
  MATERIAL_SUMMARIES.map((m) => [m.id, m])
);

export function getMaterialAndBabSummary(materiId: string, babMateriId: string) {
  const materi = MATERIAL_SUMMARY_BY_ID[materiId];
  const bab = materi?.babs.find((b) => b.id === babMateriId);
  return { materi, bab };
}
