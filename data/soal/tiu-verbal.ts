import type { Question } from "@/types/question";

export const SOAL_TIU_VERBAL: Question[] = [
  // =========================================================================
  // TOPIK 1: SILOGISME (10 soal: 7 PG, 1 drag-pasangkan, 2 benar-salah-cepat)
  // Kesulitan: 1 mudah, 3 sedang, 4 sulit, 2 HOTS
  // =========================================================================
  {
    id: "silogisme-01",
    subtes: "TIU",
    topik: "Silogisme",
    subtopik: "Silogisme Kuantor Semua–Sebagian",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "mudah",
    pertanyaan:
      "Premis 1: Semua peserta pelatihan arsip digital wajib membawa kartu identitas.\nPremis 2: Sebagian pegawai bidang keuangan adalah peserta pelatihan arsip digital.\n\nKesimpulan yang paling sah dari kedua premis tersebut adalah ...",
    opsi: {
      A: "Semua pegawai bidang keuangan wajib membawa kartu identitas.",
      B: "Sebagian pegawai bidang keuangan wajib membawa kartu identitas.",
      C: "Semua yang membawa kartu identitas adalah pegawai bidang keuangan.",
      D: "Sebagian peserta pelatihan arsip digital tidak membawa kartu identitas.",
      E: "Tidak ada pegawai bidang keuangan yang membawa kartu identitas.",
    },
    kunciJawaban: "B",
    pembahasan:
      "Premis 1 menyatakan semua peserta pelatihan arsip digital (P) wajib membawa kartu identitas (K), sedangkan Premis 2 menyatakan sebagian pegawai bidang keuangan (U) termasuk dalam P. Karena irisan U dan P masuk sepenuhnya ke dalam K, maka sebagian pegawai bidang keuangan pasti wajib membawa kartu identitas. Kesimpulan yang sah mengikuti kuantor paling lemah, yakni 'sebagian'.",
    trik: "Semua + Sebagian selalu menghasilkan kesimpulan berkuantor Sebagian; coret term tengah (peserta pelatihan arsip digital).",
    estimasiDetik: 45,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan umum terjadi saat menggeneralisasi kuantor 'sebagian' menjadi 'semua' atau membalik arah implikasi dari akibat ke sebab.",
      kenapaJawabanBenarTepat:
        "Dari pola P -> K dan sebagian U adalah P, hanya irisan U yang merupakan P yang dijamin memiliki sifat K, sehingga 'sebagian pegawai bidang keuangan wajib membawa kartu identitas' sah secara deduktif.",
      kenapaPengecohTerdekatSalah:
        "Opsi A salah karena melompat dari 'sebagian' menjadi 'semua'; premis tidak memberi informasi apa pun tentang pegawai bidang keuangan yang bukan peserta pelatihan.",
      trik: "Gunakan aturan kuantor: jika ada satu premis 'sebagian', kesimpulan tidak boleh berkuantor 'semua'.",
    },
    materiId: "silogisme",
    babMateriId: "konsep-inti",
  },
  {
    id: "silogisme-02",
    subtes: "TIU",
    topik: "Silogisme",
    subtopik: "Modus Tollens",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Premis 1: Jika anggaran kegiatan telah disetujui inspektorat, maka panitia segera menerbitkan surat undangan resmi.\nPremis 2: Panitia belum menerbitkan surat undangan resmi.\n\nKesimpulan yang sah berdasarkan kedua premis di atas adalah ...",
    opsi: {
      A: "Anggaran kegiatan telah disetujui inspektorat, tetapi panitia menunda undangan.",
      B: "Inspektorat menolak seluruh proposal kegiatan pada tahun berjalan.",
      C: "Anggaran kegiatan belum disetujui inspektorat.",
      D: "Surat undangan resmi tidak diperlukan apabila anggaran belum dicairkan.",
      E: "Tidak dapat ditarik kesimpulan yang sah.",
    },
    kunciJawaban: "C",
    pembahasan:
      "Premis 1 berbentuk implikasi P -> Q (anggaran disetujui -> undangan diterbitkan). Premis 2 menyatakan negasi akibat, yakni ~Q (undangan belum diterbitkan). Berdasarkan kaidah Modus Tollens, dari P -> Q dan ~Q dapat disimpulkan secara sah ~P, yaitu anggaran kegiatan belum disetujui inspektorat.",
    trik: "Kenali pola Modus Tollens: P -> Q dan ~Q pasti menghasilkan ~P.",
    estimasiDetik: 50,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering tertukar antara Modus Tollens (yang sah) dengan sesat pikir penolakan anteseden (~P tidak menghasilkan ~Q), sehingga memilih 'tidak dapat disimpulkan'.",
      kenapaJawabanBenarTepat:
        "Dalam logika proposisional, jika P pasti memicu Q sementara Q tidak terjadi, mustahil P telah terjadi; jadi ~P (anggaran belum disetujui) adalah kesimpulan mutlak.",
      kenapaPengecohTerdekatSalah:
        "Opsi E salah karena penarikan kesimpulan melalui Modus Tollens sepenuhnya sah; sementara opsi B terlalu jauh menyimpulkan penolakan seluruh proposal.",
      trik: "Ubah P -> Q menjadi kontraposisinya (~Q -> ~P) agar langsung terlihat cocok dengan premis kedua.",
    },
    materiId: "silogisme",
    babMateriId: "kerangka-utama",
  },
  {
    id: "silogisme-03",
    subtes: "TIU",
    topik: "Silogisme",
    subtopik: "Silogisme 3 Premis Universal Negatif",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Premis 1: Semua dokumen bertanda rahasia disimpan di lemari besi lantai tiga.\nPremis 2: Tidak ada dokumen yang disimpan di lemari besi lantai tiga boleh dipindai tanpa izin kepala biro.\nPremis 3: Berkas evaluasi tender adalah dokumen bertanda rahasia.\n\nKesimpulan yang paling tepat adalah ...",
    opsi: {
      A: "Berkas evaluasi tender tidak boleh dipindai tanpa izin kepala biro.",
      B: "Sebagian berkas evaluasi tender boleh dipindai di lantai tiga tanpa izin.",
      C: "Semua dokumen di lemari besi lantai tiga adalah berkas evaluasi tender.",
      D: "Kepala biro menyimpan semua berkas evaluasi tender di ruang kerjanya.",
      E: "Berkas evaluasi tender hanya boleh dibaca secara langsung oleh kepala biro.",
    },
    kunciJawaban: "A",
    pembahasan:
      "Rantai implikasi dari ketiga premis adalah: Berkas evaluasi tender -> dokumen bertanda rahasia -> disimpan di lemari besi lantai tiga -> tidak boleh dipindai tanpa izin kepala biro. Dengan silogisme transitif, sifat larangan memindai tanpa izin berlaku penuh pada berkas evaluasi tender.",
    trik: "Susun rantai panah dari objek spesifik (berkas evaluasi tender) hingga predikat akhir; satu premis negatif membuat kesimpulan negatif.",
    estimasiDetik: 55,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan muncul ketika membaca premis terpisah atau menambahkan asumsi di luar teks seperti siapa yang boleh membaca berkas.",
      kenapaJawabanBenarTepat:
        "Karena berkas evaluasi tender termasuk dokumen rahasia, ia pasti berada di lemari besi lantai tiga, sehingga aturan larangan pemindaian tanpa izin kepala biro otomatis berlaku padanya.",
      kenapaPengecohTerdekatSalah:
        "Opsi E adalah pengecoh terdekat karena terdengar wajar secara konteks kantor, padahal premis hanya mengatur larangan memindai, bukan larangan membaca.",
      trik: "Jangan pernah menambahkan kata kerja baru (seperti 'membaca') yang tidak ada dalam premis.",
    },
    materiId: "silogisme",
    babMateriId: "kerangka-utama",
  },
  {
    id: "silogisme-04",
    subtes: "TIU",
    topik: "Silogisme",
    subtopik: "Term Tengah Tidak Terdistribusi",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Premis 1: Semua pegawai yang lolos seleksi widyaiswara memiliki sertifikat metodologi pengajaran.\nPremis 2: Sebagian penyuluh lapangan memiliki sertifikat metodologi pengajaran.\n\nKesimpulan yang sah dari kedua premis tersebut adalah ...",
    opsi: {
      A: "Sebagian penyuluh lapangan lolos seleksi widyaiswara.",
      B: "Semua penyuluh lapangan yang bersertifikat lolos seleksi widyaiswara.",
      C: "Sebagian pegawai yang lolos seleksi widyaiswara adalah penyuluh lapangan.",
      D: "Tidak ada penyuluh lapangan yang lolos seleksi widyaiswara.",
      E: "Tidak dapat ditarik kesimpulan yang sah mengenai hubungan penyuluh lapangan dan seleksi widyaiswara.",
    },
    kunciJawaban: "E",
    pembahasan:
      "Premis 1 menyatakan W -> S dan Premis 2 menyatakan sebagian L termasuk S. Term tengah S (memiliki sertifikat metodologi pengajaran) hanya menjadi predikat di kedua premis dan tidak terdistribusi. Himpunan W dan irisan L di dalam S bisa saling beririsan atau sama sekali terpisah, sehingga tidak ada kesimpulan sah yang dapat ditarik.",
    trik: "Jika pola premis berbentuk A -> B dan C -> B (panah sama-sama menuju B), hubungan A dan C tidak dapat disimpulkan.",
    estimasiDetik: 65,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Banyak peserta langsung mencoret term yang sama ('sertifikat metodologi pengajaran') tanpa memeriksa arah implikasi, lalu terjebak menyimpulkan 'sebagian penyuluh lapangan lolos seleksi'.",
      kenapaJawabanBenarTepat:
        "Dengan diagram Venn, lingkaran W berada di dalam S, sedangkan lingkaran L memotong S. Bagian L yang masuk S bisa saja berada di luar W sepenuhnya, sehingga hubungan L dan W tidak pasti.",
      kenapaPengecohTerdekatSalah:
        "Opsi A merupakan jebakan klasik sesat pikir term tengah tidak terdistribusi (undistributed middle); ia mungkin benar secara kebetulan, tetapi tidak sah secara logika.",
      trik: "Gambar cepat dua lingkaran kecil di dalam lingkaran besar B: jika keduanya bisa tidak bersentuhan, maka tidak dapat ditarik kesimpulan.",
    },
    materiId: "silogisme",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "silogisme-05",
    subtes: "TIU",
    topik: "Silogisme",
    subtopik: "Silogisme 3 Premis dengan Negasi dan Sebagian",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Premis 1: Semua auditor senior menguasai analisis forensik digital.\nPremis 2: Sebagian pegawai tim pengawasan tidak menguasai analisis forensik digital.\nPremis 3: Setiap pegawai tim pengawasan yang bukan auditor senior wajib mengikuti bimbingan teknis lanjutan.\n\nKesimpulan yang paling sah dari ketiga premis tersebut adalah ...",
    opsi: {
      A: "Semua pegawai tim pengawasan wajib mengikuti bimbingan teknis lanjutan.",
      B: "Sebagian auditor senior wajib mengikuti bimbingan teknis lanjutan.",
      C: "Semua pegawai yang menguasai analisis forensik digital adalah auditor senior.",
      D: "Sebagian pegawai tim pengawasan wajib mengikuti bimbingan teknis lanjutan.",
      E: "Tidak ada pegawai tim pengawasan yang merupakan auditor senior.",
    },
    kunciJawaban: "D",
    pembahasan:
      "Dari Premis 1 (Auditor senior -> Forensik digital), kontraposisinya adalah tidak menguasai forensik digital -> bukan auditor senior. Dikombinasikan dengan Premis 2, diperoleh bahwa sebagian pegawai tim pengawasan bukan auditor senior. Mengacu pada Premis 3, sebagian pegawai tim pengawasan tersebut wajib mengikuti bimbingan teknis lanjutan.",
    trik: "Ubah premis 'Semua A adalah B' menjadi kontraposisi 'Bukan B -> Bukan A' saat bertemu premis negatif.",
    estimasiDetik: 75,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta kerap bingung menghubungkan negasi 'tidak menguasai' pada Premis 2 dengan syarat 'bukan auditor senior' pada Premis 3.",
      kenapaJawabanBenarTepat:
        "Pegawai tim pengawasan yang tidak menguasai forensik digital (minimal sebagian) pasti bukan auditor senior (kontraposisi Premis 1), sehingga mereka terkena kewajiban Premis 3.",
      kenapaPengecohTerdekatSalah:
        "Opsi A salah karena Premis 2 hanya menyebut 'sebagian', sehingga pegawai tim pengawasan lain yang mungkin auditor senior tidak diketahui status kewajibannya.",
      trik: "Lacak satu kelompok irisan saja: 'tim pengawasan & ~forensik' -> 'tim pengawasan & ~auditor senior' -> 'tim pengawasan & wajib bimtek'.",
    },
    materiId: "silogisme",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "silogisme-06",
    subtes: "TIU",
    topik: "Silogisme",
    subtopik: "Silogisme Disjungtif dan Hukum De Morgan",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan:
      "Premis 1: Jika server utama mengalami gangguan atau listrik gedung padam, maka layanan loket terpadu dialihkan ke mode luring.\nPremis 2: Jika layanan loket terpadu dialihkan ke mode luring, maka waktu tunggu pemohon melebihi 30 menit.\nPremis 3: Hari ini waktu tunggu pemohon tidak melebihi 30 menit.\n\nKesimpulan yang paling tepat adalah ...",
    opsi: {
      A: "Hari ini server utama tidak mengalami gangguan, tetapi listrik gedung padam.",
      B: "Hari ini server utama tidak mengalami gangguan dan listrik gedung tidak padam.",
      C: "Layanan loket terpadu tetap dialihkan ke mode luring meskipun waktu tunggu singkat.",
      D: "Server utama mengalami gangguan ringan sehingga layanan tetap berjalan daring.",
      E: "Tidak dapat ditarik kesimpulan mengenai kondisi listrik gedung hari ini.",
    },
    kunciJawaban: "B",
    pembahasan:
      "Dari Premis 1 dan 2 diperoleh rantai: (G atau P) -> L -> W. Karena Premis 3 menyatakan ~W, dengan Modus Tollens diperoleh ~(G atau P). Menurut Hukum De Morgan, negasi dari disjungsi ~(G atau P) setara dengan (~G dan ~P), yakni server utama tidak mengalami gangguan dan listrik gedung tidak padam.",
    trik: "Ingat Hukum De Morgan: negasi dari 'A atau B' adalah 'bukan A DAN bukan B'.",
    estimasiDetik: 85,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan sering terjadi saat menegasikan kalimat 'atau', atau gagal melihat bahwa tidak terjadinya akibat akhir (~W) meniadakan seluruh pemicu alternatif di awal rantai.",
      kenapaJawabanBenarTepat:
        "Jika salah satu saja terjadi (server terganggu ATAU listrik padam), mode luring aktif dan waktu tunggu pasti >30 menit. Karena waktu tunggu tidak >30 menit, keduanya pasti tidak terjadi.",
      kenapaPengecohTerdekatSalah:
        "Opsi E sering dipilih oleh peserta yang mengira kondisi listrik tidak bisa dipastikan dari kalimat 'atau', padahal logika disjungsi justru menjamin keduanya tidak terjadi saat akibatnya salah.",
      trik: "Tulis simbol (G v P) -> W, lalu balik menjadi ~W -> (~G ^ ~P) untuk memastikan kata hubungnya berubah menjadi 'dan'.",
    },
    materiId: "silogisme",
    babMateriId: "strategi-analisis",
  },
  {
    id: "silogisme-07",
    subtes: "TIU",
    topik: "Silogisme",
    subtopik: "Rantai Kontraposisi dengan Kuantor Eksistensial",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan:
      "Premis 1: Tidak ada berkas permohonan izin yang disetujui tanpa verifikasi lapangan.\nPremis 2: Semua berkas yang melalui verifikasi lapangan dicatat dalam buku register biru.\nPremis 3: Sebagian berkas yang masuk minggu ini tidak dicatat dalam buku register biru.\n\nKesimpulan yang paling sah dari ketiga premis tersebut adalah ...",
    opsi: {
      A: "Semua berkas yang masuk minggu ini tidak disetujui.",
      B: "Sebagian berkas yang dicatat dalam buku register biru pasti disetujui.",
      C: "Sebagian berkas yang masuk minggu ini tidak disetujui.",
      D: "Sebagian berkas yang masuk minggu ini disetujui tanpa verifikasi lapangan.",
      E: "Semua berkas yang tidak dicatat dalam buku register biru berasal dari minggu ini.",
    },
    kunciJawaban: "C",
    pembahasan:
      "Premis 1 setara dengan implikasi: Disetujui -> Verifikasi lapangan. Bersama Premis 2 (Verifikasi lapangan -> Register biru), terbentuk rantai: Disetujui -> Register biru, dengan kontraposisi: Tidak dicatat di register biru -> Tidak disetujui. Karena sebagian berkas minggu ini tidak dicatat di register biru (Premis 3), maka sebagian berkas yang masuk minggu ini tidak disetujui.",
    trik: "Ubah kalimat 'Tidak ada A tanpa B' menjadi implikasi positif 'Semua A pasti B' sebelum merangkai silogisme.",
    estimasiDetik: 85,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kalimat negatif ganda ('tidak ada ... tanpa ...') sering membingungkan arah panah implikasi sehingga peserta mengira 'dicatat di register biru -> disetujui'.",
      kenapaJawabanBenarTepat:
        "Syarat perlu untuk disetujui adalah verifikasi lapangan, yang otomatis masuk register biru. Jadi berkas tanpa catatan register biru mustahil lolos verifikasi dan mustahil disetujui.",
      kenapaPengecohTerdekatSalah:
        "Opsi B adalah kesalahan konversi: semua berkas disetujui memang masuk register biru, tetapi berkas di register biru belum tentu disetujui (bisa saja ditolak setelah verifikasi).",
      trik: "Terjemahkan 'tanpa' sebagai syarat wajib: Disetujui -> Verifikasi -> Register Biru, lalu baca mundur untuk premis negatif.",
    },
    materiId: "silogisme",
    babMateriId: "strategi-analisis",
  },
  {
    id: "silogisme-08",
    subtes: "TIU",
    topik: "Silogisme",
    subtopik: "Pencocokan Pola Premis dan Kesimpulan Sah",
    tipeInteraksi: "drag-pasangkan",
    kesulitan: "sulit",
    pertanyaan:
      "Pasangkan setiap rangkaian premis di sebelah kiri dengan kesimpulan yang paling sah secara logis di sebelah kanan.",
    pasangan: [
      {
        id: "sil-p1",
        kiri: "Semua arsiparis terlatih. Sebagian staf baru adalah arsiparis.",
        kanan: "Sebagian staf baru terlatih.",
      },
      {
        id: "sil-p2",
        kiri: "Jika sistem mati, layanan tertunda. Layanan tidak tertunda.",
        kanan: "Sistem tidak mati.",
      },
      {
        id: "sil-p3",
        kiri: "Semua analis berijazah S1. Semua pengawas berijazah S1.",
        kanan: "Tidak dapat ditarik kesimpulan hubungan analis dan pengawas.",
      },
      {
        id: "sil-p4",
        kiri: "Semua pegawai tetap ikut koperasi. Tidak ada anggota koperasi yang magang.",
        kanan: "Tidak ada pegawai tetap yang magang.",
      },
    ],
    pembahasan:
      "Pasangan 1 menerapkan silogisme kuantor semua-sebagian (hasilnya sebagian). Pasangan 2 menerapkan Modus Tollens (~Q -> ~P). Pasangan 3 memiliki term tengah 'berijazah S1' yang tidak terdistribusi sehingga tak bisa disimpulkan, sedangkan Pasangan 4 menerapkan silogisme transitif universal negatif (A -> B dan B -> ~C menghasilkan A -> ~C).",
    trik: "Identifikasi dulu mana yang Modus Tollens dan mana yang term tengahnya sama-sama di posisi predikat (tidak dapat disimpulkan).",
    estimasiDetik: 80,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan sering terjadi saat menyamakan pola 'Semua A adalah B; Semua C adalah B' dengan silogisme transitif biasa.",
      kenapaJawabanBenarTepat:
        "Setiap pasangan mengikuti hukum deduksi formal: kuantor lemah menang pada sil-p1, kontraposisi pada sil-p2, kegagalan distribusi term tengah pada sil-p3, dan transitivitas negatif pada sil-p4.",
      kenapaPengecohTerdekatSalah:
        "Menukar kesimpulan sil-p3 dan sil-p4 keliru karena pada sil-p3 kedua himpunan hanya berbagi sifat yang sama (S1), sedangkan pada sil-p4 anggota koperasi terpisah total dari peserta magang.",
      trik: "Periksa posisi kata yang berulang: hanya jika satu di subjek dan satu di predikat, keduanya bisa langsung disambungkan.",
    },
    materiId: "silogisme",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "silogisme-09",
    subtes: "TIU",
    topik: "Silogisme",
    subtopik: "Validitas Penolakan Anteseden",
    tipeInteraksi: "benar-salah-cepat",
    kesulitan: "sedang",
    pertanyaan:
      "Tentukan apakah penarikan kesimpulan silogisme berikut SAH (Benar) atau TIDAK SAH (Salah).",
    pernyataan:
      "Premis 1: Jika curah hujan tinggi, maka debit sungai meningkat. Premis 2: Curah hujan tidak tinggi. Kesimpulan: Debit sungai tidak meningkat.",
    nilaiBenar: false,
    pembahasan:
      "Kesimpulan tersebut TIDAK SAH karena melakukan sesat pikir penolakan anteseden (denying the antecedent). Dari P -> Q dan ~P, kita tidak dapat menyimpulkan ~Q, sebab debit sungai tetap dapat meningkat akibat faktor lain seperti pembukaan pintu bendungan.",
    trik: "Hati-hati: ~P pada implikasi P -> Q TIDAK pernah menghasilkan ~Q; hanya ~Q yang menghasilkan ~P.",
    estimasiDetik: 35,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Secara percakapan sehari-hari, kalimat 'jika tidak A maka tidak B' terasa masuk akal, padahal secara logika formal itu melanggar aturan implikasi searah.",
      kenapaJawabanBenarTepat:
        "Implikasi 'jika hujan tinggi -> debit meningkat' tidak menyatakan hujan tinggi sebagai satu-satunya penyebab kenaikan debit, sehingga saat hujan tidak tinggi, debit sungai bisa meningkat atau tidak.",
      kenapaPengecohTerdekatSalah:
        "Menjawab Benar terjadi karena menyamakan implikasi (jika... maka...) dengan biimplikasi (jika dan hanya jika).",
      trik: "Uji dengan penyebab alternatif: bisakah Q terjadi tanpa P? Jika ya, kesimpulan ~Q pasti salah.",
    },
    materiId: "silogisme",
    babMateriId: "kerangka-utama",
  },
  {
    id: "silogisme-10",
    subtes: "TIU",
    topik: "Silogisme",
    subtopik: "Validitas Negasi Ganda pada Implikasi",
    tipeInteraksi: "benar-salah-cepat",
    kesulitan: "sulit",
    pertanyaan:
      "Tentukan apakah penarikan kesimpulan silogisme berikut SAH (Benar) atau TIDAK SAH (Salah).",
    pernyataan:
      "Premis 1: Tidak ada laporan yang diterima jika lampirannya tidak lengkap. Premis 2: Laporan Rina diterima. Kesimpulan: Lampiran laporan Rina lengkap.",
    nilaiBenar: true,
    pembahasan:
      "Premis 1 bermakna: jika lampiran tidak lengkap (~L), maka laporan tidak diterima (~D). Kontraposisinya yang setara adalah: jika laporan diterima (D), maka lampiran lengkap (L). Karena laporan Rina diterima (Premis 2), kesimpulan bahwa lampiran laporan Rina lengkap adalah SAH.",
    trik: "Ubah '~L -> ~D' menjadi kontraposisi positif 'D -> L' agar verifikasi langsung jelas.",
    estimasiDetik: 45,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Dua kata negasi ('tidak ada' dan 'tidak lengkap') membuat peserta ragu dan mengira terjadi pembalikan logika.",
      kenapaJawabanBenarTepat:
        "Secara ekuivalensi logis, (~L -> ~D) identik dengan (D -> L). Dengan Modus Ponens terhadap D (laporan Rina diterima), diperoleh L (lampiran lengkap).",
      kenapaPengecohTerdekatSalah:
        "Menjawab Salah terjadi jika peserta salah menerjemahkan Premis 1 menjadi 'jika lengkap maka pasti diterima', padahal teks hanya mensyaratkan kelengkapan sebagai syarat wajib agar bisa diterima.",
      trik: "Coret negasi ganda dengan membalik arah panah: (~A -> ~B) selalu sama dengan (B -> A).",
    },
    materiId: "silogisme",
    babMateriId: "strategi-analisis",
  },

  // =========================================================================
  // TOPIK 2: PENALARAN INDUKTIF (10 soal: 7 PG, 2 drag-pasangkan, 1 benar-salah-cepat)
  // Kesulitan: 1 mudah, 3 sedang, 4 sulit, 2 HOTS
  // =========================================================================
  {
    id: "penalaran-induktif-01",
    subtes: "TIU",
    topik: "Penalaran induktif",
    subtopik: "Generalisasi Induktif Proporsional",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "mudah",
    pertanyaan:
      "Di Kecamatan A, penerapan sistem antrean daring menurunkan waktu tunggu loket kependudukan sebesar 42%. Di Kecamatan B, sistem serupa memangkas waktu tunggu 38%. Di Kecamatan C, waktu tunggu berkurang 45% setelah antrean daring diterapkan.\n\nGeneralisasi induktif yang paling tepat berdasarkan data tersebut adalah ...",
    opsi: {
      A: "Penerapan antrean daring pasti menghapus seluruh antrean di semua instansi pemerintah di Indonesia.",
      B: "Penerapan sistem antrean daring cenderung efektif menurunkan waktu tunggu layanan kependudukan di tingkat kecamatan.",
      C: "Kecamatan C memiliki kualitas pegawai paling tinggi dibandingkan Kecamatan A dan B.",
      D: "Masyarakat di Kecamatan B kurang antusias menggunakan aplikasi antrean daring.",
      E: "Tanpa sistem antrean daring, pelayanan kependudukan di kecamatan tidak mungkin berjalan.",
    },
    kunciJawaban: "B",
    pembahasan:
      "Ketiga kasus khusus di Kecamatan A, B, dan C menunjukkan pola konsisten berupa penurunan waktu tunggu signifikan (38%–45%) setelah antrean daring diterapkan. Generalisasi induktif yang baik merangkum pola tersebut secara proporsional menggunakan penanda probabilistik ('cenderung efektif') tanpa melampaui lingkup data.",
    trik: "Dalam generalisasi induktif, pilih pernyataan yang selaras dengan cakupan sampel dan hindari kata mutlak seperti 'pasti semua' atau 'tidak mungkin'.",
    estimasiDetik: 45,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering memilih kalimat yang terdengar paling tegas ('pasti menghapus seluruh'), padahal penalaran induktif bersifat probabilistik.",
      kenapaJawabanBenarTepat:
        "Opsi B mempertahankan cakupan data (layanan kependudukan tingkat kecamatan) dan menyimpulkan kecenderungan efektivitas secara akurat tanpa melebih-lebihkan.",
      kenapaPengecohTerdekatSalah:
        "Opsi A melampaui cakupan sampel (dari 3 kecamatan ke seluruh instansi di Indonesia) dan mengklaim penghapusan total antrean, padahal data hanya mencatat penurunan 38%–45%.",
      trik: "Waspadai kata ekstrem ('pasti', 'seluruh', 'paling', 'tidak mungkin') pada kesimpulan induktif.",
    },
    materiId: "penalaran-induktif",
    babMateriId: "konsep-inti",
  },
  {
    id: "penalaran-induktif-02",
    subtes: "TIU",
    topik: "Penalaran induktif",
    subtopik: "Kesetaraan Pola Hubungan Kalimat",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Perhatikan kalimat acuan berikut:\n\"Arsitek merancang cetak biru gedung sebelum kontraktor membangun fisiknya.\"\n\nManakah kalimat yang memiliki pola hubungan logis paling setara dengan kalimat acuan tersebut?",
    opsi: {
      A: "Hakim menjatuhkan vonis setelah jaksa membacakan tuntutan di persidangan.",
      B: "Petani memanen padi di sawah lalu menjual gabahnya ke koperasi desa.",
      C: "Dokter meresepkan obat penurun panas karena pasien mengeluhkan demam.",
      D: "Komponis menyusun partitur lagu sebelum orkestra memainkannya di panggung.",
      E: "Penulis mencetak bukunya secara mandiri agar biaya penerbitan lebih hemat.",
    },
    kunciJawaban: "D",
    pembahasan:
      "Kalimat acuan memiliki pola: [Perancang] membuat [dokumen rancangan] sebelum [Pelaksana] mewujudkannya dalam bentuk nyata. Kalimat D memiliki struktur identik: komponis (perancang) menyusun partitur (rancangan) sebelum orkestra (pelaksana) memainkannya secara nyata.",
    trik: "Abstraksikan peran setiap unsur (Perancang -> Rancangan -> Pelaksana -> Realisasi) dan pastikan urutan waktunya sama.",
    estimasiDetik: 55,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering hanya mencocokkan keberadaan kata sambung waktu ('sebelum'/'setelah') tanpa memeriksa kesamaan relasi peran antarpelaku.",
      kenapaJawabanBenarTepat:
        "Partitur terhadap pertunjukan orkestra memiliki fungsi yang sama persis dengan cetak biru terhadap pembangunan gedung oleh kontraktor.",
      kenapaPengecohTerdekatSalah:
        "Opsi A juga melibatkan dua profesi berurutan, tetapi tuntutan jaksa bukanlah rancangan teknis yang direalisasikan oleh hakim, dan kata hubungnya terbalik ('setelah').",
      trik: "Cek tiga hal sekaligus: jumlah pelaku, jenis relasi objek, dan urutan waktu.",
    },
    materiId: "penalaran-induktif",
    babMateriId: "kerangka-utama",
  },
  {
    id: "penalaran-induktif-03",
    subtes: "TIU",
    topik: "Penalaran induktif",
    subtopik: "Hipotesis Penjelas Fenomena",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Dalam empat bulan terakhir, jumlah laporan kerusakan jalan melalui aplikasi pengaduan warga meningkat 70%. Namun, hasil survei lapangan dinas pekerjaan umum menunjukkan bahwa kondisi fisik jalan tidak memburuk dibandingkan semester sebelumnya.\n\nHipotesis induktif yang paling masuk akal untuk menjelaskan perbedaan kedua data tersebut adalah ...",
    opsi: {
      A: "Tingkat kesadaran atau kemudahan warga mengakses aplikasi pengaduan meningkat signifikan dalam empat bulan terakhir.",
      B: "Curah hujan ekstrem merusak hampir seluruh ruas jalan utama selama empat bulan terakhir.",
      C: "Dinas pekerjaan umum sengaja memalsukan seluruh laporan survei kondisi jalan.",
      D: "Jumlah kendaraan pribadi menurun drastis sehingga warga lebih sering berjalan kaki.",
      E: "Aplikasi pengaduan warga mengalami gangguan server berkepanjangan selama empat bulan.",
    },
    kunciJawaban: "A",
    pembahasan:
      "Kenaikan angka pelaporan tanpa disertai perburukan kondisi riil menunjukkan adanya perubahan pada perilaku atau akses pelaporan, bukan pada objek yang dilaporkan. Jika aplikasi makin dikenal atau makin mudah digunakan, kerusakan lama yang sebelumnya tidak dilaporkan kini tercatat sehingga jumlah laporan melonjak.",
    trik: "Saat data 'laporan' dan 'kondisi riil' bertolak belakang, cari faktor pada mekanisme pencatatan atau partisipasi pelapor.",
    estimasiDetik: 55,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta kerap memilih alasan yang langsung menuduh salah satu data salah atau memilih faktor cuaca tanpa melihat kontradiksinya dengan premis.",
      kenapaJawabanBenarTepat:
        "Opsi A mendamaikan kedua fakta tanpa menyangkal satu pun: kondisi jalan tetap, tetapi proporsi kerusakan yang dilaporkan naik karena akses/kesadaran penggunaan aplikasi meningkat.",
      kenapaPengecohTerdekatSalah:
        "Opsi C adalah spekulasi tuduhan tanpa dasar; dalam penalaran induktif, penjelasan yang mengasumsikan kedua data valid secara faktual selalu lebih kuat daripada asumsi pemalsuan.",
      trik: "Hipotesis terbaik harus mampu membuat kedua fakta yang tampak kontradiktif menjadi sama-sama benar.",
    },
    materiId: "penalaran-induktif",
    babMateriId: "kerangka-utama",
  },
  {
    id: "penalaran-induktif-04",
    subtes: "TIU",
    topik: "Penalaran induktif",
    subtopik: "Memperlemah Argumen Kausal",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Pada tahun 2025, Instansi X mewajibkan pelatihan keamanan siber bagi seluruh pegawai. Pada akhir tahun, insiden kebocoran data di Instansi X turun 60% dibandingkan tahun 2024. Manajemen menyimpulkan bahwa pelatihan keamanan siber merupakan penyebab utama penurunan insiden kebocoran data tersebut.\n\nFakta tambahan manakah yang paling kuat MEMPERLEMAH kesimpulan manajemen?",
    opsi: {
      A: "Sebagian pegawai menilai durasi pelatihan keamanan siber terlalu menyita jam kerja.",
      B: "Instansi Y yang tidak menyelenggarakan pelatihan serupa justru mengalami kenaikan insiden kebocoran data.",
      C: "Pada awal tahun 2025, Instansi X juga memindahkan seluruh data ke server terenkripsi otomatis yang memblokir akses ilegal.",
      D: "Biaya penyelenggaraan pelatihan keamanan siber tahun 2025 melebihi pagu anggaran awal.",
      E: "Seluruh peserta pelatihan memperoleh sertifikat elektronik setelah menyelesaikan evaluasi akhir.",
    },
    kunciJawaban: "C",
    pembahasan:
      "Argumen manajemen mengklaim hubungan sebab-akibat langsung antara pelatihan (X) dan penurunan kebocoran data (Y). Cara paling ampuh memperlemah klaim kausal adalah menghadirkan penyebab alternatif yang terjadi pada waktu bersamaan. Penggantian sistem ke server terenkripsi otomatis pada awal 2025 (opsi C) dapat menjadi faktor utama penurunan insiden, bukan pelatihannya.",
    trik: "Untuk MEMPERLEMAH kesimpulan sebab-akibat, cari 'penyebab alternatif' (faktor pengganggu) yang muncul pada periode yang sama.",
    estimasiDetik: 70,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering memilih fakta bernada negatif tentang pelatihan (durasi panjang atau biaya mahal), padahal keluhan teknis tidak membuktikan pelatihan gagal menurunkan kebocoran data.",
      kenapaJawabanBenarTepat:
        "Keberadaan server terenkripsi otomatis yang aktif bersamaan pada awal 2025 langsung menggoyahkan klaim bahwa pelatihanlah penyebab utama penurunan 60% tersebut.",
      kenapaPengecohTerdekatSalah:
        "Opsi B justru MEMPERKUAT kesimpulan manajemen karena berfungsi sebagai kelompok pembanding tanpa pelatihan; peserta yang kurang teliti sering terbalik antara memperkuat dan memperlemah.",
      trik: "Tandai kata kunci 'MEMPERLEMAH' dengan mental note: cari variabel lain yang bisa menjelaskan hasil yang sama.",
    },
    materiId: "penalaran-induktif",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "penalaran-induktif-05",
    subtes: "TIU",
    topik: "Penalaran induktif",
    subtopik: "Memperkuat Argumen Kausal",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Sekolah dasar di Kabupaten M yang menerapkan program sarapan bergizi gratis mencatat kenaikan rata-rata nilai literasi sebesar 12 poin dalam satu semester. Pengamat pendidikan menyimpulkan bahwa asupan gizi pagi meningkatkan konsentrasi belajar siswa.\n\nBukti tambahan manakah yang paling MEMPERKUAT kesimpulan pengamat tersebut?",
    opsi: {
      A: "Menu sarapan bergizi gratis disusun bersama ahli gizi dari dinas kesehatan daerah.",
      B: "Pada semester yang sama, seluruh sekolah di Kabupaten M juga menerima bantuan buku bacaan baru.",
      C: "Orang tua siswa merasa terbantu karena pengeluaran konsumsi rumah tangga berkurang.",
      D: "Sebagian siswa penerima program tetap membawa bekal tambahan dari rumah.",
      E: "Sekolah dasar lain di Kabupaten M dengan kurikulum serupa yang belum menerima program sarapan gratis tidak mengalami kenaikan nilai literasi pada semester yang sama.",
    },
    kunciJawaban: "E",
    pembahasan:
      "Untuk memperkuat klaim sebab-akibat induktif, dibutuhkan pembanding (kelompok kontrol) yang memiliki kondisi setara kecuali pada variabel perlakuan. Opsi E menunjukkan bahwa tanpa program sarapan gratis, sekolah serupa di wilayah yang sama tidak mengalami kenaikan nilai, sehingga makin menguatkan peran program sarapan tersebut.",
    trik: "Untuk MEMPERKUAT argumen kausal, cari kelompok pembanding (tanpa perlakuan -> tanpa hasil) atau bukti yang menyingkirkan faktor lain.",
    estimasiDetik: 70,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering memilih detail positif tentang kualitas program (disusun ahli gizi), padahal hal itu belum membuktikan bahwa kenaikan nilai memang berasal dari sarapan.",
      kenapaJawabanBenarTepat:
        "Opsi E mengisolasi variabel sarapan gratis dengan membandingkan sekolah berkarakteristik sama pada waktu yang sama, sehingga menutup kemungkinan faktor musiman atau kurikulum umum.",
      kenapaPengecohTerdekatSalah:
        "Opsi B justru memperlemah kesimpulan karena bantuan buku bacaan baru menjadi faktor pengganggu yang bisa menjelaskan kenaikan nilai literasi.",
      trik: "Ingat metode perbedaan induktif: ada sebab -> ada akibat; tidak ada sebab -> tidak ada akibat.",
    },
    materiId: "penalaran-induktif",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "penalaran-induktif-06",
    subtes: "TIU",
    topik: "Penalaran induktif",
    subtopik: "Bias Sampel dalam Generalisasi",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan:
      "Sebuah survei daring yang disebarkan melalui akun media sosial resmi pemerintah kota menanyakan kepuasan warga terhadap layanan transportasi publik. Dari 1.200 responden, 84% menyatakan puas. Pemerintah kota kemudian menyimpulkan bahwa mayoritas seluruh warga kota—termasuk kelompok lansia dan warga pinggiran—puas terhadap layanan transportasi publik.\n\nKelemahan metodologis paling mendasar dari penalaran induktif tersebut adalah ...",
    opsi: {
      A: "Jumlah 1.200 responden terlalu kecil secara mutlak untuk survei tingkat kota.",
      B: "Sampel responden tidak representatif karena survei daring melalui media sosial mengecualikan kelompok warga yang tidak aktif di platform tersebut.",
      C: "Angka 84% belum mencapai 100% sehingga tidak layak disebut sebagai mayoritas.",
      D: "Pemerintah kota seharusnya hanya menyurvei pegawai negeri, bukan warga umum.",
      E: "Survei hanya mengukur satu sektor layanan publik sehingga datanya tidak dapat diolah.",
    },
    kunciJawaban: "B",
    pembahasan:
      "Kualitas generalisasi induktif sangat bergantung pada keterwakilan (representativitas) sampel, bukan semata jumlah responden. Karena survei hanya disebarkan lewat media sosial, kelompok lansia dan warga pinggiran yang kurang terpapar media sosial pemerintah kota cenderung tidak terwakili, sehingga kesimpulan atas seluruh warga kota mengalami bias seleksi sampel.",
    trik: "Bedakan ukuran sampel dengan keterwakilan sampel: sampel besar tetap cacat jika cara pengambilannya menyaring kelompok tertentu.",
    estimasiDetik: 75,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering mengira angka 1.200 responden terlalu kecil untuk satu kota, padahal dalam statistika survei, 1.200 responden acak sudah sangat memadai jika representatif.",
      kenapaJawabanBenarTepat:
        "Saluran distribusi survei (media sosial resmi) menciptakan bias seleksi karena hanya menjangkau pengguna internet aktif yang mengikuti akun pemerintah, bukan seluruh populasi kota.",
      kenapaPengecohTerdekatSalah:
        "Opsi A tampak ilmiah, tetapi keliru secara metodologi; kelemahan utamanya bukan pada angka 1.200, melainkan pada cara sampling yang tidak merata.",
      trik: "Selalu cek kecocokan antara 'siapa yang disurvei' dan 'siapa yang disimpulkan'.",
    },
    materiId: "penalaran-induktif",
    babMateriId: "strategi-analisis",
  },
  {
    id: "penalaran-induktif-07",
    subtes: "TIU",
    topik: "Penalaran induktif",
    subtopik: "Sintesis Pola Kausal Multi-Kasus",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan:
      "Pengamatan terhadap empat unit pelayanan perizinan menghasilkan data berikut:\n- Unit 1: Jam buka diperpanjang, staf ditambah, loket digital aktif -> Keluhan turun drastis.\n- Unit 2: Jam buka normal, staf tetap, loket digital aktif -> Keluhan turun drastis.\n- Unit 3: Jam buka diperpanjang, staf ditambah, loket digital tidak aktif -> Keluhan tetap tinggi.\n- Unit 4: Jam buka normal, staf ditambah, loket digital aktif -> Keluhan turun drastis.\n\nBerdasarkan pola data tersebut, kesimpulan induktif yang paling kuat adalah ...",
    opsi: {
      A: "Keberadaan loket digital aktif merupakan faktor paling konsisten yang berkaitan dengan penurunan keluhan warga.",
      B: "Penambahan jumlah staf adalah syarat mutlak agar keluhan warga dapat turun drastis.",
      C: "Perpanjangan jam buka lebih berpengaruh daripada aktivasi loket digital.",
      D: "Kombinasi perpanjangan jam buka dan penambahan staf pasti menurunkan keluhan warga.",
      E: "Tidak ada satu pun faktor yang menunjukkan pola hubungan dengan tingkat keluhan.",
    },
    kunciJawaban: "A",
    pembahasan:
      "Pada Unit 1, 2, dan 4 yang mengalami penurunan keluhan drastis, satu-satunya faktor yang selalu hadir adalah loket digital aktif. Sebaliknya, pada Unit 3 yang memiliki perpanjangan jam buka sekaligus penambahan staf tetapi tanpa loket digital, keluhan tetap tinggi. Dengan metode persesuaian dan perbedaan induktif, loket digital aktif adalah faktor paling konsisten.",
    trik: "Cari satu kolom variabel yang selalu 'Ya' saat hasil berhasil dan 'Tidak' saat hasil gagal.",
    estimasiDetik: 85,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta yang membaca cepat sering terkecoh oleh frekuensi 'staf ditambah' yang muncul tiga kali, tanpa memeriksa bahwa di Unit 3 penambahan staf gagal menurunkan keluhan.",
      kenapaJawabanBenarTepat:
        "Unit 2 membuktikan bahwa tanpa jam buka tambahan maupun staf baru, loket digital aktif sudah diikuti penurunan keluhan; Unit 3 mengonfirmasi ketiadaannya membuat keluhan tetap tinggi.",
      kenapaPengecohTerdekatSalah:
        "Opsi B gugur oleh Unit 2 (staf tetap tapi keluhan turun) dan Unit 3 (staf ditambah tapi keluhan tetap tinggi).",
      trik: "Bandingkan dua baris yang hasilnya berlawanan (Unit 1 vs Unit 3): faktor yang berbeda di antara keduanya adalah kandidat terkuat.",
    },
    materiId: "penalaran-induktif",
    babMateriId: "strategi-analisis",
  },
  {
    id: "penalaran-induktif-08",
    subtes: "TIU",
    topik: "Penalaran induktif",
    subtopik: "Pola Hubungan Konsep",
    tipeInteraksi: "drag-pasangkan",
    kesulitan: "sedang",
    pertanyaan:
      "Pasangkan setiap pasangan konsep di sebelah kiri dengan pasangan konsep di sebelah kanan yang memiliki pola hubungan paling setara.",
    pasangan: [
      {
        id: "ind-p1",
        kiri: "Termometer : Suhu",
        kanan: "Barometer : Tekanan udara",
      },
      {
        id: "ind-p2",
        kiri: "Benih : Pohon",
        kanan: "Kepompong : Kupu-kupu",
      },
      {
        id: "ind-p3",
        kiri: "Vaksin : Kekebalan",
        kanan: "Pupuk : Kesuburan",
      },
      {
        id: "ind-p4",
        kiri: "Hutan : Pohon",
        kanan: "Perpustakaan : Buku",
      },
    ],
    pembahasan:
      "Termometer–Suhu dan Barometer–Tekanan udara sama-sama berpola alat ukur : besaran yang diukur. Benih–Pohon dan Kepompong–Kupu-kupu berpola tahap awal : bentuk dewasa. Vaksin–Kekebalan dan Pupuk–Kesuburan berpola pemicu : kondisi yang ditingkatkan, sedangkan Hutan–Pohon dan Perpustakaan–Buku berpola keseluruhan : unsur penyusun utama.",
    trik: "Buat satu kalimat penghubung singkat untuk pasangan kiri, lalu uji apakah kalimat yang sama cocok persis pada pasangan kanan.",
    estimasiDetik: 60,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan terjadi bila hanya mengandalkan kemiripan tema (misalnya sama-sama tentang tumbuhan antara Benih:Pohon dan Hutan:Pohon) tanpa memeriksa jenis relasinya.",
      kenapaJawabanBenarTepat:
        "Keempat pasangan dipetakan berdasarkan jenis relasi fungsional yang tepat: alat ukur, perkembangan biologis, stimulan-efek, dan koleksi-elemen.",
      kenapaPengecohTerdekatSalah:
        "Tertukarnya Benih:Pohon dengan Hutan:Pohon terjadi karena keduanya memuat kata 'pohon', padahal yang pertama adalah proses tumbuh sedangkan yang kedua adalah hubungan kumpulan dan bagian.",
      trik: "Abaikan kesamaan topik/bidang ilmu; fokus murni pada pola hubungan antarkonsepnya.",
    },
    materiId: "penalaran-induktif",
    babMateriId: "kerangka-utama",
  },
  {
    id: "penalaran-induktif-09",
    subtes: "TIU",
    topik: "Penalaran induktif",
    subtopik: "Evaluasi Pola Penalaran Empiris",
    tipeInteraksi: "drag-pasangkan",
    kesulitan: "sulit",
    pertanyaan:
      "Pasangkan setiap temuan observasi di sebelah kiri dengan evaluasi penalaran induktif yang paling tepat di sebelah kanan.",
    pasangan: [
      {
        id: "ind2-p1",
        kiri: "Empat desa dengan irigasi tetes panen dua kali lipat; satu desa tanpa irigasi tetes panen stagnan.",
        kanan: "Indikasi kuat efektivitas irigasi tetes terhadap peningkatan panen.",
      },
      {
        id: "ind2-p2",
        kiri: "Penjualan es krim dan angka insiden tenggelam sama-sama melonjak setiap musim kemarau.",
        kanan: "Korelasi semu akibat faktor ketiga (suhu panas), bukan sebab-akibat langsung.",
      },
      {
        id: "ind2-p3",
        kiri: "Mewawancarai tiga pengunjung puas di pintu keluar lalu menyimpulkan seluruh warga puas.",
        kanan: "Generalisasi tergesa-gesa akibat ukuran sampel terlalu sempit.",
      },
      {
        id: "ind2-p4",
        kiri: "Setiap kali tarif parkir dinaikkan di tiga kota, penumpang bus kota meningkat 15%–20%.",
        kanan: "Pola hubungan berbanding terbalik antara biaya kendaraan pribadi dan minat angkutan umum.",
      },
    ],
    pembahasan:
      "Observasi 1 menggunakan pola pembandingan kasus berperlakuan dan tanpa perlakuan. Observasi 2 adalah contoh klasik korelasi semu karena keduanya dipicu suhu panas. Observasi 3 melompat ke kesimpulan umum dari tiga sampel saja, sementara Observasi 4 memperlihatkan tren konsisten kenaikan biaya parkir yang diikuti peralihan ke angkutan umum.",
    trik: "Bedakan empat konsep inti induksi: pembandingan kausal, korelasi semu, generalisasi tergesa-gesa, dan pola tren lintas kasus.",
    estimasiDetik: 75,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering menyamakan korelasi semu dengan generalisasi tergesa-gesa karena keduanya sama-sama merupakan kelemahan penalaran.",
      kenapaJawabanBenarTepat:
        "Korelasi semu dicirikan oleh dua hal yang naik bersamaan karena pemicu eksternal ketiga, sedangkan generalisasi tergesa-gesa dicirikan oleh jumlah sampel yang terlalu minim untuk mewakili populasi.",
      kenapaPengecohTerdekatSalah:
        "Tertukarnya ind2-p1 dan ind2-p4 dapat dihindari dengan melihat ada tidaknya kelompok tanpa perlakuan (desa tanpa irigasi tetes) dibanding pola perubahan dua variabel (tarif vs penumpang).",
      trik: "Cari kata kunci pembeda: 'tiga pengunjung' -> sampel sempit; 'musim kemarau' -> faktor ketiga.",
    },
    materiId: "penalaran-induktif",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "penalaran-induktif-10",
    subtes: "TIU",
    topik: "Penalaran induktif",
    subtopik: "Bias Penyintas (Survivorship Bias)",
    tipeInteraksi: "benar-salah-cepat",
    kesulitan: "sulit",
    pertanyaan:
      "Tentukan apakah penarikan kesimpulan induktif berikut KUAT DAN SAH (Benar) atau CACAT LOGIKA (Salah).",
    pernyataan:
      "Dari 100 perusahaan rintisan yang masih bertahan setelah lima tahun, 80% memiliki pendiri yang bekerja lebih dari 70 jam per minggu. Oleh karena itu, bekerja lebih dari 70 jam per minggu terbukti menjamin perusahaan rintisan bertahan lima tahun.",
    nilaiBenar: false,
    pembahasan:
      "Kesimpulan tersebut CACAT LOGIKA karena mengandung bias penyintas (survivorship bias) dan klaim kepastian berlebihan ('menjamin'). Data hanya mengamati perusahaan yang berhasil bertahan tanpa memeriksa berapa banyak perusahaan yang bangkrut padahal pendirinya juga bekerja lebih dari 70 jam per minggu.",
    trik: "Jika data hanya meneliti kelompok 'yang berhasil' tanpa membandingkan dengan kelompok 'yang gagal', klaim kausalnya cacat (survivorship bias).",
    estimasiDetik: 45,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Angka persentase tinggi (80% dari 100 perusahaan) sering membuat peserta langsung percaya bahwa pola tersebut membuktikan jaminan keberhasilan.",
      kenapaJawabanBenarTepat:
        "Tanpa mengetahui persentase pekerja >70 jam pada perusahaan yang gagal, kita tidak bisa menyimpulkan jam kerja panjang sebagai penjamin keberhasilan; selain itu, induksi tidak menghasilkan jaminan mutlak.",
      kenapaPengecohTerdekatSalah:
        "Menjawab Benar terjadi karena mengabaikan data yang hilang (perusahaan yang tutup) dan melewatkan kata ekstrem 'terbukti menjamin'.",
      trik: "Tanyakan selalu: 'Bagaimana nasib kelompok yang gagal dengan ciri yang sama?'",
    },
    materiId: "penalaran-induktif",
    babMateriId: "strategi-analisis",
  },

  // =========================================================================
  // TOPIK 3: ANALITIS (10 soal: 7 PG, 3 drag-urutkan)
  // Kesulitan: 1 mudah, 3 sedang, 4 sulit, 2 HOTS
  // =========================================================================
  {
    id: "analitis-01",
    subtes: "TIU",
    topik: "Analitis",
    subtopik: "Posisi Duduk Berderet",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "mudah",
    pertanyaan:
      "Lima peserta pelatihan—Andi, Budi, Citra, Dodi, dan Eka—duduk berderet pada kursi nomor 1 (paling kiri) hingga nomor 5 (paling kanan) dengan ketentuan:\n1. Citra duduk di kursi nomor 3.\n2. Andi duduk tepat di sebelah kiri Citra.\n3. Eka duduk di salah satu kursi ujung.\n4. Budi duduk di antara Citra dan Eka.\n\nSiapakah yang duduk di kursi nomor 1?",
    opsi: {
      A: "Andi",
      B: "Budi",
      C: "Citra",
      D: "Dodi",
      E: "Eka",
    },
    kunciJawaban: "D",
    pembahasan:
      "Citra berada di kursi 3, sehingga Andi (tepat di kiri Citra) berada di kursi 2. Karena Budi duduk di antara Citra (3) dan Eka (ujung), Eka tidak mungkin di kursi 1 sebab kursi 2 sudah ditempati Andi; maka Eka di kursi 5 dan Budi di kursi 4. Kursi nomor 1 yang tersisa ditempati oleh Dodi.",
    trik: "Mulai dari syarat paling pasti (posisi tetap Citra = 3), lalu isi posisi yang langsung menempel dengannya.",
    estimasiDetik: 50,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta kadang langsung menempatkan Eka di kursi 1 karena disebut 'salah satu ujung', tanpa mengecek bahwa Budi harus berada di antara Citra dan Eka.",
      kenapaJawabanBenarTepat:
        "Urutan tunggal yang memenuhi keempat syarat adalah 1: Dodi, 2: Andi, 3: Citra, 4: Budi, 5: Eka, sehingga Dodi pasti di kursi 1.",
      kenapaPengecohTerdekatSalah:
        "Opsi E (Eka) salah karena jika Eka di kursi 1, kursi di antara Eka (1) dan Citra (3) adalah kursi 2 yang sudah diisi Andi.",
      trik: "Buat lima garis kosong _ _ _ _ _ dan tuliskan syarat posisi pasti terlebih dahulu.",
    },
    materiId: "analitis",
    babMateriId: "konsep-inti",
  },
  {
    id: "analitis-02",
    subtes: "TIU",
    topik: "Analitis",
    subtopik: "Penjadwalan Harian Berurutan",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Lima berkas proyek (P, Q, R, S, dan T) diperiksa berurutan dari Senin hingga Jumat, masing-masing satu berkas per hari, dengan syarat:\n1. P diperiksa sebelum R, tetapi setelah T.\n2. Q diperiksa tepat sehari sebelum S.\n3. T tidak diperiksa pada hari Senin.\n4. R diperiksa pada hari Jumat.\n\nBerkas manakah yang diperiksa pada hari Rabu?",
    opsi: {
      A: "P",
      B: "Q",
      C: "R",
      D: "S",
      E: "T",
    },
    kunciJawaban: "E",
    pembahasan:
      "Hari Jumat diisi R. Pada hari Senin, R tidak mungkin (Jumat), T tidak boleh (syarat 3), P tidak mungkin (karena setelah T), dan S tidak mungkin (karena setelah Q); jadi Senin pasti Q. Akibatnya Selasa diisi S (tepat setelah Q), lalu sisa Rabu dan Kamis diisi T dan P secara berurutan (T < P), sehingga Rabu adalah T.",
    trik: "Eliminasi siapa saja yang tidak mungkin menempati hari pertama (Senin) untuk langsung mengunci blok berurutan Q–S.",
    estimasiDetik: 60,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering mencoba-coba meletakkan T di Selasa sehingga blok Q–S tidak mendapat dua hari berurutan yang tersisa.",
      kenapaJawabanBenarTepat:
        "Hanya Q yang sah di hari Senin, sehingga S otomatis di Selasa; karena R di Jumat, urutan T lalu P mengisi Rabu dan Kamis secara unik (Q–S–T–P–R).",
      kenapaPengecohTerdekatSalah:
        "Opsi A (P) keliru karena menukar urutan T dan P; syarat 1 menyatakan P setelah T (T lebih dulu dari P).",
      trik: "Tulis simbol blok rapat [Q, S] dan rantai T < P < R agar langsung terlihat posisi mana yang muat.",
    },
    materiId: "analitis",
    babMateriId: "kerangka-utama",
  },
  {
    id: "analitis-03",
    subtes: "TIU",
    topik: "Analitis",
    subtopik: "Posisi Meja Bundar",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Enam pegawai (Fajar, Gita, Hadi, Intan, Joko, dan Mira) duduk melingkar menghadap pusat meja bundar dengan jarak antar kursi sama besar:\n1. Fajar duduk tepat berhadapan dengan Intan.\n2. Gita duduk tepat di sebelah kanan Fajar.\n3. Joko duduk tepat berhadapan dengan Gita.\n4. Hadi tidak duduk bersebelahan dengan Fajar.\n\nSiapakah yang duduk tepat berhadapan dengan Hadi?",
    opsi: {
      A: "Fajar",
      B: "Gita",
      C: "Mira",
      D: "Intan",
      E: "Joko",
    },
    kunciJawaban: "C",
    pembahasan:
      "Tempatkan Fajar di posisi 1 dan Intan berhadapan di posisi 4 (searah jarum jam 1–6). Gita di sebelah kanan Fajar menempati posisi 6, sehingga Joko yang berhadapan dengan Gita menempati posisi 3. Tersisa posisi 2 dan 5; karena Hadi tidak bersebelahan dengan Fajar (1), Hadi menempati posisi 5 dan Mira di posisi 2, tepat berhadapan dengan Hadi.",
    trik: "Pada meja bundar 6 kursi, pasangan berhadapan adalah (1–4), (2–5), dan (3–6); kunci dua pasang berhadapan terlebih dahulu.",
    estimasiDetik: 65,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering bingung menentukan posisi berhadapan pada lingkaran karena tidak memberi nomor kursi 1 sampai 6.",
      kenapaJawabanBenarTepat:
        "Setelah pasangan (Fajar–Intan) dan (Gita–Joko) terkunci, hanya tersisa satu pasangan berhadapan yang kosong untuk Hadi dan Mira, sehingga Hadi pasti berhadapan dengan Mira.",
      kenapaPengecohTerdekatSalah:
        "Opsi E (Joko) salah karena Joko sudah berpasangan berhadapan dengan Gita sesuai syarat 3.",
      trik: "Jika dua pasang berhadapan sudah diketahui dari 6 orang, dua orang yang tersisa OTOMATIS saling berhadapan!",
    },
    materiId: "analitis",
    babMateriId: "kerangka-utama",
  },
  {
    id: "analitis-04",
    subtes: "TIU",
    topik: "Analitis",
    subtopik: "Seleksi Tim Bersyarat",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Dari enam auditor (A, B, C, D, E, dan F), akan dipilih tepat empat orang untuk membentuk tim audit lapangan dengan ketentuan:\n1. Jika A dipilih, maka B harus dipilih.\n2. C dan D tidak boleh dipilih bersamaan.\n3. Jika E tidak dipilih, maka F juga tidak dipilih.\n4. Minimal satu di antara B atau E harus dipilih.\n5. D wajib dipilih untuk memimpin verifikasi aset.\n\nSelain D, siapakah auditor yang PASTI terpilih dalam tim?",
    opsi: {
      A: "A dan B",
      B: "B dan E",
      C: "E dan F",
      D: "A dan E",
      E: "B dan F",
    },
    kunciJawaban: "B",
    pembahasan:
      "Karena D wajib dipilih (syarat 5), maka C pasti tidak dipilih (syarat 2). Dari lima orang tersisa (A, B, D, E, F) harus dipilih empat orang, artinya tepat satu orang di antara A, B, E, F tidak dipilih. B tidak bisa dikeluarkan (jika B keluar, A juga harus keluar sehingga kurang orang) dan E tidak bisa dikeluarkan (jika E keluar, F juga keluar); jadi hanya A atau F yang bisa tidak dipilih, sehingga B dan E pasti terpilih.",
    trik: "Saat memilih 4 dari 5 kandidat tersisa, uji siapa yang TIDAK boleh dibuang karena memicu keluarnya orang lain (efek domino).",
    estimasiDetik: 80,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering hanya mencari satu contoh tim yang sah (misalnya A, B, D, E) lalu langsung mengira A pasti terpilih, padahal komposisi B, D, E, F juga sah.",
      kenapaJawabanBenarTepat:
        "Hanya ada dua komposisi sah: {B, D, E, F} dan {A, B, D, E}. Irisan kedua komposisi selain D adalah B dan E.",
      kenapaPengecohTerdekatSalah:
        "Opsi A salah karena A tidak wajib dipilih bila F yang masuk; opsi C salah karena F tidak wajib dipilih bila A yang masuk.",
      trik: "Ubah syarat 'jika X tidak dipilih -> Y tidak dipilih' menjadi kontraposisi 'Y -> X' agar terlihat siapa yang menjadi penopang utama.",
    },
    materiId: "analitis",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "analitis-05",
    subtes: "TIU",
    topik: "Analitis",
    subtopik: "Penempatan Ruang Bertingkat",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Sebuah gedung lima lantai (Lantai 1 hingga Lantai 5) ditempati oleh lima bidang—Hukum, Keuangan, Perencanaan, SDM, dan Umum—masing-masing satu lantai dengan ketentuan:\n1. Bidang Keuangan berada dua lantai di atas Bidang Umum.\n2. Bidang Hukum tidak berada di Lantai 1 maupun Lantai 5.\n3. Bidang SDM berada tepat di bawah Bidang Perencanaan.\n4. Bidang Umum tidak berada di Lantai 1.\n5. Bidang Perencanaan tidak berada di Lantai 5.\n\nBidang apakah yang menempati Lantai 4?",
    opsi: {
      A: "Hukum",
      B: "Keuangan",
      C: "Perencanaan",
      D: "SDM",
      E: "Umum",
    },
    kunciJawaban: "A",
    pembahasan:
      "Dari syarat 1 dan 4, Umum hanya mungkin di Lantai 2 (Keuangan = 4) atau Lantai 3 (Keuangan = 5). Jika Umum = 2 dan Keuangan = 4, lantai tersisa adalah 1, 3, dan 5 yang tidak memiliki dua lantai berurutan untuk blok SDM–Perencanaan (syarat 3). Maka Umum = 3 dan Keuangan = 5, lantai 1–2 diisi SDM dan Perencanaan secara berurutan, sehingga Lantai 4 ditempati Bidang Hukum.",
    trik: "Uji pasangan berjarak tetap (Keuangan = Umum + 2) lalu cek apakah lantai tersisa masih menyediakan dua slot berurutan untuk blok SDM–Perencanaan.",
    estimasiDetik: 80,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan terjadi bila lupa bahwa SDM dan Perencanaan membutuhkan dua lantai yang benar-benar bersebelahan (selisih 1 lantai).",
      kenapaJawabanBenarTepat:
        "Susunan tunggal dari Lantai 1 ke 5 adalah SDM (1), Perencanaan (2), Umum (3), Hukum (4), Keuangan (5), yang memenuhi seluruh lima syarat tanpa terkecuali.",
      kenapaPengecohTerdekatSalah:
        "Opsi B (Keuangan) muncul jika peserta meletakkan Umum di Lantai 2 dan Keuangan di Lantai 4, lalu gagal menyadari tidak ada lagi dua lantai bersebelahan yang kosong.",
      trik: "Tulis angka 1–5 vertikal dari bawah ke atas agar hubungan 'di atas' dan 'di bawah' tidak terbalik.",
    },
    materiId: "analitis",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "analitis-06",
    subtes: "TIU",
    topik: "Analitis",
    subtopik: "Penjadwalan Dua Dimensi (Hari dan Sesi)",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan:
      "Enam narasumber (K, L, M, N, O, dan P) dijadwalkan tampil dalam seminar tiga hari (Senin, Selasa, Rabu), masing-masing hari terdiri atas sesi Pagi dan sesi Siang:\n1. K berbicara pada sesi Pagi.\n2. M dan N berbicara pada hari yang sama, dengan M tampil sebelum N.\n3. L berbicara tepat sehari sebelum P, keduanya pada sesi Siang.\n4. O tidak berbicara pada hari Selasa.\n5. K dan P tidak berbicara pada hari yang sama.\n\nPasangan narasumber yang berbicara pada hari Selasa (sesi Pagi dan sesi Siang) adalah ...",
    opsi: {
      A: "M pada sesi Pagi dan N pada sesi Siang",
      B: "K pada sesi Pagi dan P pada sesi Siang",
      C: "O pada sesi Pagi dan L pada sesi Siang",
      D: "K pada sesi Pagi dan L pada sesi Siang",
      E: "M pada sesi Pagi dan L pada sesi Siang",
    },
    kunciJawaban: "D",
    pembahasan:
      "Karena M (Pagi) dan N (Siang) di hari sama serta L dan P keduanya di sesi Siang, seluruh sesi Siang pasti diisi {N, L, P}, sehingga sesi Pagi diisi {K, M, O}. Karena O bukan Selasa, O di Senin Pagi atau Rabu Pagi. Jika O = Senin Pagi, blok (M, N) harus di Rabu (agar L–P tetap berurutan di Senin–Selasa Siang), tetapi ini memaksa K di Selasa Pagi sehingga K dan P satu hari (melanggar syarat 5). Maka O = Rabu Pagi, (M, N) di Senin, L = Selasa Siang, P = Rabu Siang, dan K = Selasa Pagi.",
    trik: "Pisahkan dulu penghuni baris Pagi dan baris Siang; setelah ketiganya terpetakan, uji dua cabang posisi O.",
    estimasiDetik: 95,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering berhenti pada percobaan pertama (O = Senin Pagi) tanpa memeriksa kembali syarat 5 bahwa K dan P dilarang berada di hari yang sama.",
      kenapaJawabanBenarTepat:
        "Jadwal tunggal yang valid adalah Senin (M Pagi, N Siang), Selasa (K Pagi, L Siang), dan Rabu (O Pagi, P Siang).",
      kenapaPengecohTerdekatSalah:
        "Opsi B (K Pagi, P Siang) secara langsung melanggar syarat 5; opsi A keliru karena jika M–N di Selasa, slot Siang tersisa (Senin dan Rabu) tidak lagi berurutan untuk L dan P.",
      trik: "Buat matriks 2 baris (Pagi/Siang) × 3 kolom (Sen/Sel/Rab) dan selalu verifikasi syarat larangan terakhir.",
    },
    materiId: "analitis",
    babMateriId: "strategi-analisis",
  },
  {
    id: "analitis-07",
    subtes: "TIU",
    topik: "Analitis",
    subtopik: "Pemeringkatan dengan Multi-Model Valid",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan:
      "Lima instansi (V, W, X, Y, dan Z) memperoleh peringkat 1 (tertinggi) hingga 5 (terendah) tanpa ada nilai sama dalam evaluasi sistem pemerintahan berbasis elektronik:\n1. Peringkat W lebih tinggi daripada X, tetapi lebih rendah daripada Y.\n2. Selisih peringkat antara V dan Z tepat dua tingkat.\n3. X tidak berada di peringkat 5.\n4. Z berada di peringkat lebih rendah daripada W.\n5. V tidak berada di peringkat 1.\n\nBerdasarkan informasi tersebut, pernyataan manakah yang PASTI benar?",
    opsi: {
      A: "V berada di peringkat 3.",
      B: "Z berada di peringkat 5.",
      C: "X berada di peringkat 4.",
      D: "V memperoleh peringkat lebih tinggi daripada X.",
      E: "Z memperoleh peringkat lebih rendah daripada X.",
    },
    kunciJawaban: "C",
    pembahasan:
      "Dari syarat 1 dan 3, Y > W > X dan X bukan peringkat 5, sehingga peringkat 5 hanya bisa diisi V atau Z. Jika Z = 5, maka V = 3 (syarat 2) dan sisa peringkat 1, 2, 4 diisi Y, W, X. Jika V = 5, maka Z = 3 dan sisa peringkat 1, 2, 4 juga diisi Y, W, X (Z = 3 tetap lebih rendah daripada W = 2). Pada kedua kemungkinan sah tersebut, X selalu berada di peringkat 4.",
    trik: "Jika dua kemungkinan susunan sama-sama sah, cari posisi yang tetap sama (invarian) di semua kemungkinan.",
    estimasiDetik: 95,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta hanya menemukan satu susunan sah (Y–W–V–X–Z) lalu memilih opsi A atau B tanpa menyadari bahwa susunan Y–W–Z–X–V juga memenuhi seluruh syarat.",
      kenapaJawabanBenarTepat:
        "Baik pada urutan Y–W–V–X–Z maupun Y–W–Z–X–V, posisi Y(1), W(2), dan X(4) tidak pernah berubah, sehingga 'X berada di peringkat 4' pasti benar.",
      kenapaPengecohTerdekatSalah:
        "Opsi A dan B benar pada kasus Z = 5, tetapi salah pada kasus V = 5; soal menanyakan pernyataan yang PASTI benar.",
      trik: "Pada soal bertipe 'PASTI benar', selalu coba tukar posisi variabel yang belum terkunci penuh untuk menguji opsi mana yang tetap bertahan.",
    },
    materiId: "analitis",
    babMateriId: "strategi-analisis",
  },
  {
    id: "analitis-08",
    subtes: "TIU",
    topik: "Analitis",
    subtopik: "Pengurutan Agenda Rapat",
    tipeInteraksi: "drag-urutkan",
    kesulitan: "sedang",
    pertanyaan:
      "Urutkan lima agenda rapat koordinasi berikut dari yang paling awal (urutan ke-1) hingga paling akhir (urutan ke-5) berdasarkan syarat:\n1. Pembukaan dilaksanakan paling awal.\n2. Evaluasi Anggaran dilaksanakan tepat sebelum Penetapan Target.\n3. Paparan Kinerja dilaksanakan setelah Pembukaan, tetapi sebelum Evaluasi Anggaran.\n4. Tanya Jawab dilaksanakan paling akhir.",
    potongan: [
      { id: "a1", teks: "Evaluasi Anggaran" },
      { id: "a2", teks: "Paparan Kinerja" },
      { id: "a3", teks: "Pembukaan" },
      { id: "a4", teks: "Penetapan Target" },
      { id: "a5", teks: "Tanya Jawab" },
    ],
    urutanBenar: ["a3", "a2", "a1", "a4", "a5"],
    pembahasan:
      "Pembukaan berada di posisi 1 dan Tanya Jawab di posisi 5. Di antara keduanya (posisi 2, 3, 4), Paparan Kinerja mendahului blok berurutan Evaluasi Anggaran–Penetapan Target. Maka urutan yang tepat adalah Pembukaan, Paparan Kinerja, Evaluasi Anggaran, Penetapan Target, lalu Tanya Jawab.",
    trik: "Kunci dulu posisi ujung (awal dan akhir), lalu susun rantai tengah sebagai satu kesatuan blok.",
    estimasiDetik: 55,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan biasanya terjadi jika memisahkan pasangan berurutan Evaluasi Anggaran dan Penetapan Target dengan menyisipkan Paparan Kinerja di tengahnya.",
      kenapaJawabanBenarTepat:
        "Urutan a3 -> a2 -> a1 -> a4 -> a5 memenuhi keempat syarat: a3 pertama, a5 terakhir, a2 sebelum a1, dan a1 tepat sebelum a4.",
      kenapaPengecohTerdekatSalah:
        "Meletakkan Evaluasi Anggaran di posisi 2 dan Paparan Kinerja di posisi 3 melanggar syarat 2 (Evaluasi Anggaran harus tepat sebelum Penetapan Target) sekaligus syarat 3.",
      trik: "Ikat frasa 'tepat sebelum' menjadi satu blok tak terpisahkan [Evaluasi Anggaran -> Penetapan Target].",
    },
    materiId: "analitis",
    babMateriId: "kerangka-utama",
  },
  {
    id: "analitis-09",
    subtes: "TIU",
    topik: "Analitis",
    subtopik: "Pengurutan Antrean Layanan",
    tipeInteraksi: "drag-urutkan",
    kesulitan: "sulit",
    pertanyaan:
      "Urutkan lima pemohon layanan dari nomor antrean 1 (pertama dilayani) hingga nomor antrean 5 (terakhir dilayani) berdasarkan lima syarat berikut:\n1. Bela dilayani tepat setelah Dina.\n2. Candra tidak berada di urutan pertama maupun terakhir.\n3. Ada tepat satu orang di antara Arif dan Eko, dengan Arif dilayani lebih dulu daripada Eko.\n4. Dina dilayani sebelum Candra.\n5. Arif tidak berada di urutan pertama.",
    potongan: [
      { id: "p1", teks: "Arif" },
      { id: "p2", teks: "Bela" },
      { id: "p3", teks: "Candra" },
      { id: "p4", teks: "Dina" },
      { id: "p5", teks: "Eko" },
    ],
    urutanBenar: ["p4", "p2", "p1", "p3", "p5"],
    pembahasan:
      "Dari syarat 3 dan 5, pasangan (Arif, Eko) berjarak dua posisi dengan Arif bukan urutan 1, sehingga hanya mungkin (2, 4) atau (3, 5). Jika (2, 4), slot tersisa 1, 3, 5 tidak menyisakan dua urutan bersebelahan untuk blok Dina–Bela. Maka Arif = 3 dan Eko = 5, blok Dina–Bela menempati urutan 1–2, dan Candra menempati urutan 4 (memenuhi syarat 2 dan 4).",
    trik: "Uji pasangan berjarak tetap (Arif–Eko) dulu; pilihan yang memecah sisa slot sehingga blok rapat (Dina–Bela) tak muat langsung gugur.",
    estimasiDetik: 85,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering menerjemahkan 'tepat satu orang di antara Arif dan Eko' sebagai selisih 1 (bersebelahan), padahal seharusnya selisih 2 nomor antrean.",
      kenapaJawabanBenarTepat:
        "Urutan 1: Dina, 2: Bela, 3: Arif, 4: Candra, 5: Eko memenuhi seluruh 5 syarat secara tunggal, dengan Candra menjadi satu-satunya orang di antara Arif dan Eko.",
      kenapaPengecohTerdekatSalah:
        "Menaruh Arif di posisi 2 dan Eko di posisi 4 tampak mungkin pada awalnya, tetapi gagal karena slot kosong 1, 3, 5 tidak punya pasangan berurutan untuk Dina–Bela.",
      trik: "Ingat: 'ada 1 orang di antara X dan Y' berarti polanya [X, _, Y] (selisih nomor = 2).",
    },
    materiId: "analitis",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "analitis-10",
    subtes: "TIU",
    topik: "Analitis",
    subtopik: "Pengurutan Skala Prioritas Program",
    tipeInteraksi: "drag-urutkan",
    kesulitan: "sulit",
    pertanyaan:
      "Urutkan lima usulan program daerah berikut dari Prioritas 1 (tertinggi) hingga Prioritas 5 (terendah) berdasarkan lima ketentuan:\n1. Klinik Keliling berprioritas lebih tinggi daripada Renovasi Pasar, tetapi lebih rendah daripada Perbaikan Drainase.\n2. Pelatihan UMKM berada tepat satu tingkat di bawah Digitalisasi Arsip.\n3. Perbaikan Drainase tidak menempati Prioritas 1.\n4. Renovasi Pasar menempati Prioritas 5.\n5. Digitalisasi Arsip berprioritas lebih tinggi daripada Perbaikan Drainase.",
    potongan: [
      { id: "u1", teks: "Digitalisasi Arsip" },
      { id: "u2", teks: "Klinik Keliling" },
      { id: "u3", teks: "Perbaikan Drainase" },
      { id: "u4", teks: "Pelatihan UMKM" },
      { id: "u5", teks: "Renovasi Pasar" },
    ],
    urutanBenar: ["u1", "u4", "u3", "u2", "u5"],
    pembahasan:
      "Renovasi Pasar menempati Prioritas 5 (syarat 4). Prioritas 1 tidak mungkin Perbaikan Drainase (syarat 3), bukan Klinik Keliling (di bawah Drainase), dan bukan Pelatihan UMKM (di bawah Digitalisasi Arsip); maka Prioritas 1 adalah Digitalisasi Arsip. Akibatnya Pelatihan UMKM mengisi Prioritas 2 (syarat 2), disusul Perbaikan Drainase di Prioritas 3 dan Klinik Keliling di Prioritas 4.",
    trik: "Tentukan dulu penghuni Prioritas 1 dengan mengeliminasi semua program yang berada di bawah program lain.",
    estimasiDetik: 75,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan sering terjadi saat menempatkan Perbaikan Drainase di posisi 2 sehingga memisahkan blok Digitalisasi Arsip dan Pelatihan UMKM.",
      kenapaJawabanBenarTepat:
        "Urutan Digitalisasi Arsip (1), Pelatihan UMKM (2), Perbaikan Drainase (3), Klinik Keliling (4), Renovasi Pasar (5) memenuhi semua relasi urutan dan blok bersebelahan.",
      kenapaPengecohTerdekatSalah:
        "Menukar Pelatihan UMKM (2) dengan Perbaikan Drainase (3) melanggar syarat 2 bahwa Pelatihan UMKM berada tepat satu tingkat di bawah Digitalisasi Arsip.",
      trik: "Kunci blok rapat [Digitalisasi Arsip -> Pelatihan UMKM] dan rantai [Perbaikan Drainase -> Klinik Keliling -> Renovasi Pasar] lalu gabungkan.",
    },
    materiId: "analitis",
    babMateriId: "strategi-analisis",
  },
];
