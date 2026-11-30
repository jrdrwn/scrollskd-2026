import type { Question } from "@/types/question";

export const SOAL_TWK: Question[] = [
  // =========================================================================
  // TOPIK 1: NASIONALISME (10 SOAL: 7 PG, 3 NON-PG | 1M, 3S, 4Su, 2HOTS)
  // =========================================================================
  {
    id: "nasionalisme-01",
    subtes: "TWK",
    topik: "Nasionalisme",
    subtopik: "Nasionalisme vs Chauvinisme",
    tipeInteraksi: "benar-salah-cepat",
    kesulitan: "mudah",
    pertanyaan:
      "Tentukan apakah pernyataan berikut benar atau salah terkait hakikat nasionalisme Indonesia.",
    pernyataan:
      "Nasionalisme Indonesia mengajarkan bahwa bangsa Indonesia lebih unggul secara derajat dibanding bangsa lain sehingga kerja sama internasional perlu dibatasi.",
    nilaiBenar: false,
    pembahasan:
      "Pernyataan tersebut salah. Sikap merasa bangsa sendiri paling unggul dan merendahkan bangsa lain adalah chauvinisme, bukan nasionalisme. Nasionalisme Indonesia berlandaskan Pancasila (khususnya sila kedua) yang menjunjung tinggi kemanusiaan serta pergaulan antarbangsa yang setara.",
    trik: "Ingat: merasa paling unggul dan merendahkan bangsa lain = chauvinisme (salah). Nasionalisme Indonesia = cinta tanah air sekaligus menghormati bangsa lain.",
    estimasiDetik: 30,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Banyak peserta menyamakan kebanggaan berlebihan terhadap bangsa sendiri dengan bentuk nasionalisme yang kuat.",
      kenapaJawabanBenarTepat:
        "Nasionalisme Indonesia bersifat inklusif dan berperikemanusiaan sesuai Pembukaan UUD NRI 1945 alinea ke-4, sedangkan anggapan superioritas bangsa adalah chauvinisme.",
      kenapaPengecohTerdekatSalah:
        "Memilih 'Benar' keliru karena membatasi kerja sama internasional atas dasar rasa paling unggul bertentangan dengan politik luar negeri bebas aktif dan sila kedua Pancasila.",
      trik: "Cari kata kunci 'lebih unggul' atau 'merendahkan bangsa lain'; jika ada, itu pasti chauvinisme, bukan nasionalisme Pancasila.",
    },
    materiId: "nasionalisme",
    babMateriId: "konsep-inti",
  },
  {
    id: "nasionalisme-02",
    subtes: "TWK",
    topik: "Nasionalisme",
    subtopik: "Tonggak Sejarah Pergerakan Nasional",
    tipeInteraksi: "drag-urutkan",
    kesulitan: "sedang",
    pertanyaan:
      "Urutkan tonggak sejarah tumbuhnya kesadaran nasionalisme Indonesia berikut dari yang paling awal hingga paling akhir secara kronologis!",
    potongan: [
      { id: "p3", teks: "Manifesto Politik Perhimpunan Indonesia di Belanda" },
      { id: "p1", teks: "Berdirinya Budi Utomo sebagai organisasi modern pertama" },
      { id: "p4", teks: "Ikrar Sumpah Pemuda pada Kongres Pemuda II" },
      { id: "p2", teks: "Berdirinya Indische Partij oleh Tiga Serangkai" },
    ],
    urutanBenar: ["p1", "p2", "p3", "p4"],
    pembahasan:
      "Urutan kronologisnya adalah Budi Utomo (20 Mei 1908), Indische Partij (25 Desember 1912), Manifesto Politik Perhimpunan Indonesia (1925), lalu Sumpah Pemuda (28 Oktober 1928). Rangkaian ini menunjukkan evolusi dari kesadaran kedaerahan menuju cita-cita persatuan Indonesia merdeka.",
    trik: "Hafal tahun kunci: BU 1908 -> IP 1912 -> PI 1925 -> SP 1928.",
    estimasiDetik: 50,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering tertukar antara berdirinya Indische Partij (1912) dan Manifesto Politik Perhimpunan Indonesia (1925) karena keduanya bersifat politik tegas.",
      kenapaJawabanBenarTepat:
        "Budi Utomo (1908) mengawali era organisasi modern, disusul Indische Partij (1912) sebagai partai politik pertama, Manifesto Politik PI (1925) yang memopulerkan nama Indonesia, hingga puncaknya Sumpah Pemuda (1928).",
      kenapaPengecohTerdekatSalah:
        "Menempatkan Manifesto Politik PI sebelum Indische Partij keliru karena Indische Vereeniging baru berubah nama menjadi Perhimpunan Indonesia pada 1922 dan mengeluarkan Manifesto Politik pada 1925.",
      trik: "Gunakan jembatan keledai tahun: 08 (Budi Utomo) - 12 (Indische Partij) - 25 (PI) - 28 (Sumpah Pemuda).",
    },
    materiId: "nasionalisme",
    babMateriId: "kerangka-utama",
  },
  {
    id: "nasionalisme-03",
    subtes: "TWK",
    topik: "Nasionalisme",
    subtopik: "Nasionalisme dalam Pelayanan Publik",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Di sebuah loket Dinas Kependudukan dan Pencatatan Sipil (Disdukcapil), seorang petugas mendapati warga pendatang dari luar pulau yang kesulitan memahami formulir karena dialek lokal yang dipakai petugas sebelumnya. Tindakan petugas yang paling mencerminkan nasionalisme ASN adalah...",
    opsi: {
      A: "Meminta warga tersebut membawa penerjemah dari komunitas asalnya agar antrean tidak terhambat",
      B: "Melayani warga tersebut menggunakan bahasa Indonesia yang baik dan santun serta membantunya memahami alur pengisian formulir",
      C: "Mendahulukan warga lokal yang lebih cepat berkomunikasi agar target layanan harian tetap tercapai",
      D: "Mengarahkan warga tersebut mengurus dokumen kependudukan di daerah asal sebelum pindah domisili",
      E: "Menyerahkan berkas kepada rekan kerja yang berasal dari suku yang sama dengan warga tersebut tanpa mencatat antrean",
    },
    kunciJawaban: "B",
    pembahasan:
      "Menggunakan bahasa Indonesia sebagai bahasa persatuan dan memberikan pelayanan setara tanpa membeda-bedakan asal daerah adalah wujud nyata nasionalisme ASN. Pelayanan publik wajib nondiskriminatif bagi seluruh warga negara di mana pun mereka berada.",
    trik: "Dalam kasus layanan publik, pilih tindakan yang inklusif, nondiskriminatif, dan menggunakan bahasa persatuan.",
    estimasiDetik: 45,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta terkadang memilih opsi yang tampak efisien bagi antrean tanpa menyadari unsur diskriminasi terhadap warga pendatang.",
      kenapaJawabanBenarTepat:
        "Opsi B menggabungkan dua nilai nasionalisme sekaligus: bahasa Indonesia sebagai pemersatu dan kesetaraan hak pelayanan bagi setiap warga negara.",
      kenapaPengecohTerdekatSalah:
        "Opsi E tampak membantu, tetapi justru memisahkan layanan berdasarkan kesamaan suku dan mengabaikan prosedur antrean resmi.",
      trik: "Singkirkan opsi yang membeda-bedakan warga lokal vs pendatang atau memindahkan beban ke warga.",
    },
    materiId: "nasionalisme",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "nasionalisme-04",
    subtes: "TWK",
    topik: "Nasionalisme",
    subtopik: "Penggunaan Produk Dalam Negeri",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Pemerintah mewajibkan instansi pusat dan daerah memprioritaskan produk ber-TKDN (Tingkat Komponen Dalam Negeri) dalam pengadaan barang dan jasa. Dari sudut pandang nasionalisme ekonomi, tujuan utama kebijakan tersebut adalah...",
    opsi: {
      A: "Menutup total akses produk luar negeri agar tidak masuk ke pasar Indonesia",
      B: "Meningkatkan kemandirian industri nasional sekaligus menggerakkan perekonomian rakyat melalui belanja negara",
      C: "Memudahkan pejabat pengadaan memilih penyedia lokal tanpa proses verifikasi mutu",
      D: "Menurunkan standar spesifikasi teknis agar seluruh UMKM langsung lulus tender",
      E: "Mengurangi kewajiban pelaporan keuangan daerah kepada pemerintah pusat",
    },
    kunciJawaban: "B",
    pembahasan:
      "Kebijakan P3DN/TKDN mengarahkan belanja APBN/APBD untuk memperkuat industri dalam negeri dan UMKM agar kemandirian ekonomi bangsa meningkat. Ini merupakan implementasi nasionalisme di bidang ekonomi tanpa mengorbankan standar kualitas maupun keterbukaan dagang yang sehat.",
    trik: "Nasionalisme ekonomi = kemandirian dan pemberdayaan industri lokal, bukan proteksionisme ekstrem atau penurunan mutu.",
    estimasiDetik: 50,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Sebagian peserta mengira cinta produk dalam negeri berarti harus menutup total impor (isolasionisme).",
      kenapaJawabanBenarTepat:
        "Opsi B merumuskan esensi P3DN secara tepat: belanja negara menjadi pengungkit kemandirian industri dan ekonomi domestik.",
      kenapaPengecohTerdekatSalah:
        "Opsi A terlalu ekstrem karena Indonesia tetap terikat perdagangan internasional; TKDN adalah prioritas belanja pemerintah, bukan larangan total impor.",
      trik: "Waspadai kata mutlak seperti 'menutup total' atau 'tanpa verifikasi'—itu hampir selalu pengecoh.",
    },
    materiId: "nasionalisme",
    babMateriId: "konsep-inti",
  },
  {
    id: "nasionalisme-05",
    subtes: "TWK",
    topik: "Nasionalisme",
    subtopik: "Bentuk dan Penyimpangan Nasionalisme",
    tipeInteraksi: "drag-pasangkan",
    kesulitan: "sulit",
    pertanyaan:
      "Pasangkan konsep berikut dengan ilustrasi sikap atau kasus nyata yang paling tepat!",
    pasangan: [
      {
        id: "ps1",
        kiri: "Nasionalisme Sipil",
        kanan:
          "Warga dari beragam suku bersama-sama menjaga fasilitas umum karena merasa terikat sebagai sesama warga negara Indonesia",
      },
      {
        id: "ps2",
        kiri: "Primordialisme Sempit",
        kanan:
          "Seorang kepala dinas hanya merekomendasikan staf sedaerah untuk mengikuti diklat kepemimpinan",
      },
      {
        id: "ps3",
        kiri: "Etnosentrisme",
        kanan:
          "Menilai tata krama adat daerah lain terbelakang karena diukur semata-mata dengan standar budaya sendiri",
      },
      {
        id: "ps4",
        kiri: "Chauvinisme",
        kanan:
          "Menghina negara tetangga di media sosial sambil mengklaim hanya bangsanya yang berhak memimpin kawasan",
      },
    ],
    pembahasan:
      "Nasionalisme sipil bertumpu pada kesetaraan kewarganegaraan lintas identitas. Primordialisme sempit memihak kelompok asal secara berlebihan, etnosentrisme menilai budaya lain memakai kacamata budaya sendiri, sedangkan chauvinisme adalah pemujaan bangsa sendiri secara ekstrem hingga merendahkan bangsa lain.",
    trik: "Bedakan ruang lingkupnya: etnosentrisme = menilai budaya lain; primordialisme = fanatik ikatan asal/daerah; chauvinisme = merendahkan bangsa/negara lain.",
    estimasiDetik: 80,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Primordialisme dan etnosentrisme sering tertukar karena keduanya berakar pada ikatan kelompok atau budaya.",
      kenapaJawabanBenarTepat:
        "Setiap pasangan menempatkan indikator pembeda secara presisi: kewarganegaraan (sipil), favoritisme asal daerah (primordialisme), standar penilaian budaya (etnosentrisme), dan superioritas antarnegara (chauvinisme).",
      kenapaPengecohTerdekatSalah:
        "Menukar primordialisme dengan etnosentrisme keliru karena favoritisme jabatan berbasis daerah adalah praktik primordial, sedangkan menghakimi adat lain dengan ukuran budaya sendiri adalah etnosentrisme.",
      trik: "Etnosentrisme selalu mengandung unsur 'menilai/mengukur budaya lain' dengan standar sendiri.",
    },
    materiId: "nasionalisme",
    babMateriId: "kerangka-utama",
  },
  {
    id: "nasionalisme-06",
    subtes: "TWK",
    topik: "Nasionalisme",
    subtopik: "Nasionalisme di Wilayah Perbatasan",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Di sebuah kecamatan perbatasan darat Kalimantan, warga lebih sering bertransaksi menggunakan mata uang negara tetangga karena akses jalan menuju ibu kota kabupaten rusak parah dan harga kebutuhan pokok dari dalam negeri jauh lebih mahal. Jika Anda seorang analis kebijakan pemda, pendekatan yang paling tepat untuk menumbuhkan nasionalisme substantif di wilayah tersebut adalah...",
    opsi: {
      A: "Menerapkan sanksi denda berat bagi setiap warga perbatasan yang kedapatan menyimpan mata uang asing",
      B: "Mengadakan upacara bendera dan seminar wawasan kebangsaan setiap pekan tanpa mengubah pola distribusi logistik",
      C: "Membangun konektivitas jalan, menjamin pasokan kebutuhan pokok berharga terjangkau, serta memperluas layanan perbankan Rupiah",
      D: "Memindahkan seluruh permukiman warga perbatasan ke wilayah pedalaman agar tidak berinteraksi dengan negara tetangga",
      E: "Membatasi izin melintas batas secara permanen meskipun warga memiliki hubungan kekerabatan tradisional",
    },
    kunciJawaban: "C",
    pembahasan:
      "Nasionalisme di wilayah perbatasan tidak cukup dibangun lewat seremonial atau sanksi semata, melainkan melalui kehadiran negara dalam memenuhi kebutuhan dasar. Perbaikan infrastruktur, stabilitas harga, dan akses perbankan Rupiah menjadikan warga bangga sekaligus rasional menggunakan Rupiah.",
    trik: "Soal analisis kebijakan perbatasan selalu menuntut solusi struktural (hadirnya negara lewat akses dan kesejahteraan), bukan sekadar hukuman atau seremoni.",
    estimasiDetik: 80,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta kadang menganggap penegakan hukum keras (denda) atau penyuluhan rutin adalah cara tercepat menanamkan nasionalisme.",
      kenapaJawabanBenarTepat:
        "Opsi C menjawab akar masalah ekonomi-geografis sehingga kedaulatan Rupiah dan ikatan kebangsaan tumbuh secara nyata dan berkelanjutan.",
      kenapaPengecohTerdekatSalah:
        "Opsi B hanya bersifat simbolik; tanpa perbaikan logistik dan harga, warga tetap terpaksa bergantung pada negara tetangga untuk bertahan hidup.",
      trik: "Identifikasi akar masalah pada teks ('jalan rusak', 'harga mahal') lalu pilih solusi yang menyelesaikannya secara langsung.",
    },
    materiId: "nasionalisme",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "nasionalisme-07",
    subtes: "TWK",
    topik: "Nasionalisme",
    subtopik: "Makna Sumpah Pemuda bagi Pemersatu Bangsa",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Salah satu keputusan paling visioner dalam Kongres Pemuda II tahun 1928 adalah memilih bahasa Melayu yang kemudian dinamakan bahasa Indonesia sebagai bahasa persatuan, bukan bahasa Jawa yang saat itu memiliki jumlah penutur terbanyak. Makna strategis keputusan tersebut bagi bangunan nasionalisme Indonesia adalah...",
    opsi: {
      A: "Menghapus eksistensi bahasa daerah agar seluruh suku melebur menjadi satu identitas budaya tunggal",
      B: "Mencegah dominasi mayoritas dan membangun kesetaraan demokratis antar-etnis dalam ruang kebangsaan",
      C: "Mempermudah pemerintah kolonial Belanda menerjemahkan peraturan ke dalam satu bahasa administrasi",
      D: "Menunjukkan bahwa bahasa daerah lain tidak memiliki kosakata yang cukup untuk kegiatan pendidikan",
      E: "Menyeragamkan struktur sosial seluruh daerah agar mengikuti sistem feodal kerajaan tertentu",
    },
    kunciJawaban: "B",
    pembahasan:
      "Pemilihan bahasa Melayu/Indonesia yang egaliter (tidak mengenal tingkatan kasta tutur seperti ngoko-krama) serta bukan bahasa etnis mayoritas menunjukkan jiwa besar pendiri bangsa. Keputusan ini mencegah tirani mayoritas dan meneguhkan nasionalisme sipil yang setara.",
    trik: "Ingat alasan bahasa Indonesia dipilih: egaliter (tanpa tingkatan status), lingua franca perdagangan, dan mencegah dominasi etnis mayoritas.",
    estimasiDetik: 75,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta yang kurang teliti bisa mengira penetapan bahasa persatuan bertujuan menyeragamkan budaya dengan menghapus bahasa daerah.",
      kenapaJawabanBenarTepat:
        "Opsi B menangkap dimensi filosofis Sumpah Pemuda: kesetaraan demokratis dan kerelaan mayoritas demi persatuan nasional.",
      kenapaPengecohTerdekatSalah:
        "Opsi A keliru karena UUD 1945 Pasal 32 ayat (2) justru menegaskan negara menghormati dan memelihara bahasa daerah sebagai kekayaan budaya nasional.",
      trik: "Nasionalisme Indonesia selalu berarti 'persatuan dalam keberagaman', bukan 'penyeragaman'.",
    },
    materiId: "nasionalisme",
    babMateriId: "strategi-analisis",
  },
  {
    id: "nasionalisme-08",
    subtes: "TWK",
    topik: "Nasionalisme",
    subtopik: "Nasionalisme di Era Digital & Disinformasi",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Menjelang pemilihan kepala daerah, beredar potongan video pendek di grup pesan warga kelurahan yang menarasikan bahwa kelompok pendatang akan mengambil alih seluruh kuota bantuan sosial. Sebagai Lurah, langkah strategis yang paling mencerminkan peran ASN sebagai perekat dan pemersatu bangsa adalah...",
    opsi: {
      A: "Memblokir seluruh grup pesan warga agar informasi tidak lagi menyebar di lingkungan kelurahan",
      B: "Membiarkan isu tersebut mereda sendiri karena klarifikasi dikhawatirkan justru memperluas perhatian publik",
      C: "Mempublikasikan data kriteria penerima bansos secara transparan, mengklarifikasi fakta bersama tokoh lintas komunitas, dan membuka posko aduan resmi",
      D: "Mengubah kuota bansos secara sepihak agar seluruhnya diberikan kepada warga asli setempat demi meredam gejolak",
      E: "Menyampaikan pernyataan pribadi di media sosial yang menyalahkan salah satu pasangan calon sebagai penyebar isu",
    },
    kunciJawaban: "C",
    pembahasan:
      "ASN berfungsi sebagai perekat dan pemersatu bangsa (UU ASN). Transparansi data berbasis kriteria objektif, dialog lintas komunitas, dan kanal aduan resmi mematahkan narasi adu domba secara faktual sekaligus menjaga netralitas ASN.",
    trik: "Menghadapi hoaks pemecah belah di instansi: transparansi data + kolaborasi tokoh + tetap netral.",
    estimasiDetik: 85,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Ada peserta yang tergoda memilih meredam gejolak dengan memenuhi tuntutan sepihak (opsi D) demi situasi cepat tenang.",
      kenapaJawabanBenarTepat:
        "Opsi C menegakkan keadilan prosedural, merawat kohesi sosial lintas warga, dan tidak melanggar asas netralitas ASN.",
      kenapaPengecohTerdekatSalah:
        "Opsi B (membiarkan) berbahaya karena hoaks identitas mudah memicu konflik horizontal jika tidak segera dijawab dengan data resmi.",
      trik: "Hindari opsi yang pasif, melanggar aturan bansos, atau melanggar netralitas politik ASN.",
    },
    materiId: "nasionalisme",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "nasionalisme-09",
    subtes: "TWK",
    topik: "Nasionalisme",
    subtopik: "Dilema Penempatan ASN & Komitmen Kebangsaan",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan:
      "Raka, seorang dokter CPNS lulusan universitas ternama, ditempatkan di Puskesmas pulau terluar dengan listrik terbatas dan sinyal internet tidak stabil. Setelah enam bulan, sebuah rumah sakit swasta besar di kota kelahirannya menawarinya gaji empat kali lipat dengan fasilitas riset modern. Rekan sejawatnya menyarankan Raka mengajukan pengunduran diri dengan alasan ia bisa berkontribusi lebih besar bagi Indonesia lewat riset medis di kota besar. Jika dianalisis dari perspektif nasionalisme ASN, sikap paling tepat yang seharusnya diambil Raka adalah...",
    opsi: {
      A: "Menerima tawaran rumah sakit swasta karena kontribusi ilmiah di kota besar berdampak lebih luas daripada melayani satu pulau kecil",
      B: "Tetap menjalankan penugasan di pulau terluar sambil membangun inovasi layanan kesehatan berbasis kondisi lokal, sebab kehadiran negara di wilayah 3T merupakan perwujudan keadilan sosial bagi seluruh rakyat",
      C: "Meminta mutasi dipercepat melalui koneksi keluarga agar tetap berstatus ASN tetapi berada di kota besar",
      D: "Mengambil cuti di luar tanggungan negara secepatnya untuk bekerja paruh waktu di rumah sakit swasta tersebut",
      E: "Bertahan secara administratif di puskesmas, tetapi lebih banyak berada di kota kabupaten agar tetap terhubung dengan jaringan riset",
    },
    kunciJawaban: "B",
    pembahasan:
      "Esensi nasionalisme ASN adalah kesediaan hadir di mana negara paling membutuhkan, terutama wilayah 3T yang akses kesehatannya timpang. Komitmen penugasan bukan sekadar kepatuhan administratif, melainkan wujud nyata sila kelima dan pemerataan hak warga negara.",
    trik: "Pada dilema HOTS antara peluang pribadi/prestise vs penugasan di daerah 3T, nasionalisme ASN selalu berpihak pada pemerataan pelayanan dan pemenuhan janji penempatan.",
    estimasiDetik: 95,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Opsi A memakai argumen utilitarian ('dampak riset lebih luas') yang terdengar rasional sehingga sering mengecoh peserta.",
      kenapaJawabanBenarTepat:
        "Opsi B meneguhkan komitmen pelayanan di daerah tertinggal sekaligus tetap produktif berinovasi sesuai kebutuhan nyata warga pulau terluar.",
      kenapaPengecohTerdekatSalah:
        "Opsi A mengabaikan kesenjangan akses layanan dasar dan komitmen awal sebagai CPNS yang telah menandatangani pernyataan siap ditempatkan di seluruh wilayah NKRI.",
      trik: "Uji setiap alasan rasionalisasi: apakah ia justru meninggalkan warga yang paling rentan dan melanggar komitmen pengabdian?",
    },
    materiId: "nasionalisme",
    babMateriId: "strategi-analisis",
  },
  {
    id: "nasionalisme-10",
    subtes: "TWK",
    topik: "Nasionalisme",
    subtopik: "Analisis Kutipan Pemikiran Pendiri Bangsa",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan:
      "Bacalah kutipan ringkasan pidato Bung Karno pada sidang BPUPKI 1 Juni 1945 berikut:\n\"Kebangsaan yang kita anjurkan bukan kebangsaan yang menyendiri, bukan chauvinisme. Kita harus menuju persatuan dunia, persaudaraan dunia. Internasionalisme tidak dapat hidup subur kalau tidak berakar di dalam buminya nasionalisme. Nasionalisme tidak dapat hidup subur kalau tidak hidup dalam taman sarinya internasionalisme.\"\n\nImplikasi langsung gagasan tersebut terhadap kebijakan publik ASN Indonesia di era globalisasi adalah...",
    opsi: {
      A: "Indonesia harus mengadopsi seluruh standar kebijakan negara maju tanpa penyesuaian agar diakui dunia internasional",
      B: "Instansi pemerintah perlu menolak setiap bentuk kerja sama riset luar negeri demi menjaga kemurnian identitas bangsa",
      C: "Kebijakan luar negeri dan pembangunan nasional harus menyeimbangkan kepentingan kedaulatan rakyat Indonesia dengan kontribusi aktif pada perdamaian dan kemanusiaan global",
      D: "Identitas nasional cukup dipertahankan pada level simbol budaya, sedangkan kebijakan ekonomi diserahkan sepenuhnya pada mekanisme pasar global",
      E: "Kepentingan internasional selalu ditempatkan di atas kepentingan nasional agar Indonesia memperoleh dukungan diplomasi",
    },
    kunciJawaban: "C",
    pembahasan:
      "Bung Karno menegaskan relasi saling menghidupi antara nasionalisme dan internasionalisme (perikemanusiaan). Dalam kebijakan modern, hal ini tercermin pada keterbukaan kolaborasi global yang tetap berpijak kuat pada kedaulatan dan kepentingan rakyat Indonesia.",
    trik: "Kutipan tersebut menekankan keseimbangan dua kutub (nasionalisme + internasionalisme); pilih jawaban yang memadukan keduanya secara proporsional.",
    estimasiDetik: 100,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering terjebak pada satu ekstrem saja—terlalu tertutup (anti-asing) atau terlalu terbuka (mengikuti globalisasi tanpa filter).",
      kenapaJawabanBenarTepat:
        "Opsi C mencerminkan sintesis utuh dari metafora 'berakar di bumi nasionalisme' dan 'hidup di taman sari internasionalisme'.",
      kenapaPengecohTerdekatSalah:
        "Opsi D memisahkan budaya dari ekonomi seolah nasionalisme hanya urusan seremonial, padahal kedaulatan ekonomi dan kebijakan publik adalah bagian inti kebangsaan.",
      trik: "Dalam soal kutipan tokoh, pastikan pilihan jawaban mencakup KEDUA sisi kalimat pada teks, bukan hanya separuhnya.",
    },
    materiId: "nasionalisme",
    babMateriId: "strategi-analisis",
  },

  // =========================================================================
  // TOPIK 2: INTEGRITAS (10 SOAL: 7 PG, 3 NON-PG | 1M, 3S, 4Su, 2HOTS)
  // =========================================================================
  {
    id: "integritas-01",
    subtes: "TWK",
    topik: "Integritas",
    subtopik: "Pelaporan Gratifikasi",
    tipeInteraksi: "benar-salah-cepat",
    kesulitan: "mudah",
    pertanyaan:
      "Tentukan apakah pernyataan berikut benar atau salah menurut ketentuan pemberantasan tindak pidana korupsi di Indonesia.",
    pernyataan:
      "Pegawai negeri atau penyelenggara negara yang menerima gratifikasi yang berhubungan dengan jabatannya tetap bebas dari ancaman pidana gratifikasi apabila melaporkannya kepada KPK paling lambat 30 hari kerja sejak tanggal diterima.",
    nilaiBenar: true,
    pembahasan:
      "Pernyataan tersebut benar sesuai Pasal 12C ayat (1) dan (2) UU Nomor 20 Tahun 2001. Pelaporan gratifikasi dalam batas waktu 30 hari kerja sejak diterima menghapus ketentuan pidana Pasal 12B, lalu KPK akan menetapkan status kepemilikannya.",
    trik: "Ingat angka keramat gratifikasi: 30 HARI KERJA lapor ke KPK (bukan 30 hari kalender) untuk menghapus pidana Pasal 12B.",
    estimasiDetik: 35,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Banyak peserta mengira setiap penerimaan gratifikasi otomatis langsung dipidana meskipun sudah dilaporkan tepat waktu.",
      kenapaJawabanBenarTepat:
        "Pasal 12C UU 20/2001 secara tegas mengecualikan ancaman pidana jika penerima melaporkan gratifikasi ke KPK paling lambat 30 hari kerja sejak diterima.",
      kenapaPengecohTerdekatSalah:
        "Memilih 'Salah' biasanya terjadi karena menyamakan gratifikasi yang dilaporkan dengan suap (padahal pada suap ada kesepakatan transaksional yang tidak bisa dihapus oleh pelaporan).",
      trik: "Gratifikasi yang tidak bisa ditolak -> lapor ke UPG/KPK maksimal 30 hari kerja = aman dari pidana Pasal 12B.",
    },
    materiId: "integritas",
    babMateriId: "konsep-inti",
  },
  {
    id: "integritas-02",
    subtes: "TWK",
    topik: "Integritas",
    subtopik: "Perbedaan Suap, Gratifikasi, dan Pemerasan",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Seorang petugas verifikasi izin bangunan di dinas penanaman modal mengatakan kepada pemohon bahwa berkasnya sebenarnya sudah lengkap, tetapi surat izin baru bisa terbit bulan depan kecuali pemohon 'menitipkan biaya percepatan' sebesar Rp2.000.000. Perbuatan petugas tersebut paling tepat dikategorikan sebagai...",
    opsi: {
      A: "Gratifikasi biasa karena tidak ada kontrak tertulis antara petugas dan pemohon",
      B: "Pemerasan dalam jabatan karena petugas menyalahgunakan kekuasaan untuk memaksa pemohon menyerahkan uang demi layanan yang memang menjadi haknya",
      C: "Suap murni yang inisiatifnya berasal dari pemohon untuk melanggar aturan tata ruang",
      D: "Uang lelah lembur yang dapat dilegalkan melalui kuitansi internal dinas",
      E: "Benturan kepentingan ringan yang cukup diselesaikan dengan teguran lisan",
    },
    kunciJawaban: "B",
    pembahasan:
      "Unsur kunci pemerasan dalam jabatan (Pasal 12 huruf e UU Tipikor) adalah adanya paksaan atau tekanan dari penyelenggara negara dengan menyalahgunakan wewenang agar seseorang memberikan sesuatu. Pemohon dipersulit mendapatkan haknya kecuali membayar uang tidak resmi.",
    trik: "Beda cepat: Suap = ada kesepakatan timbal balik; Gratifikasi = pemberian tanpa paksaan/transaksi awal; Pemerasan = pejabat memaksa/mempersulit agar diberi uang.",
    estimasiDetik: 50,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering mencampuradukkan suap dan pemerasan karena keduanya sama-sama melibatkan penyerahan uang tidak resmi.",
      kenapaJawabanBenarTepat:
        "Petugas secara sepihak menahan hak pemohon ('berkas lengkap, tapi terbit bulan depan kecuali bayar')—ini adalah tekanan/paksaan yang menjadi ciri khas pemerasan.",
      kenapaPengecohTerdekatSalah:
        "Opsi C (suap) keliru karena inisiatif dan tekanan datang dari pejabat untuk memperlambat layanan sah, bukan pemohon yang menyogok agar aturan dilanggar.",
      trik: "Cek siapa yang menekan: jika pejabat menahan layanan sah agar dibayar, itu PEMERASAN.",
    },
    materiId: "integritas",
    babMateriId: "konsep-inti",
  },
  {
    id: "integritas-03",
    subtes: "TWK",
    topik: "Integritas",
    subtopik: "Prosedur Penanganan Konflik Kepentingan",
    tipeInteraksi: "drag-urutkan",
    kesulitan: "sedang",
    pertanyaan:
      "Anda ditunjuk menjadi anggota panitia seleksi pengadaan alat kesehatan di dinas kesehatan, lalu menyadari salah satu perusahaan peserta tender adalah milik kakak kandung Anda. Urutkan langkah penanganan konflik kepentingan yang paling berintegritas dari awal hingga akhir!",
    potongan: [
      { id: "i3", teks: "Mengundurkan diri atau meminta digantikan dari keanggotaan panitia seleksi terkait paket tersebut" },
      { id: "i1", teks: "Mengidentifikasi adanya hubungan afiliasi keluarga dengan salah satu penyedia peserta tender" },
      { id: "i4", teks: "Menjaga kerahasiaan informasi internal pengadaan dan tidak mengintervensi proses evaluasi lanjutan" },
      { id: "i2", teks: "Melaporkan secara tertulis potensi konflik kepentingan tersebut kepada atasan/pejabat berwenang" },
    ],
    urutanBenar: ["i1", "i2", "i3", "i4"],
    pembahasan:
      "Penanganan konflik kepentingan dimulai dari identifikasi dini (i1), deklarasi/pelaporan tertulis kepada atasan (i2), penarikan diri atau penggantian peran dari pengambilan keputusan (i3), serta tetap menjaga kerahasiaan dan non-intervensi selama proses berlangsung (i4).",
    trik: "Alur emas konflik kepentingan: Sadari (Identifikasi) -> Lapor tertulis -> Tarik diri (Recusal) -> Jaga kerahasiaan.",
    estimasiDetik: 55,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta terkadang langsung memilih mundur diam-diam tanpa deklarasi tertulis kepada atasan terlebih dahulu.",
      kenapaJawabanBenarTepat:
        "Deklarasi tertulis (disclosure) sebelum penarikan diri menjamin akuntabilitas administratif dan mencegah tudingan penyembunyian informasi.",
      kenapaPengecohTerdekatSalah:
        "Menempatkan i3 sebelum i2 kurang tepat secara tata kelola karena pengunduran diri dari tim resmi harus didasari laporan tertulis alasan konflik kepentingannya.",
      trik: "Ingat 3 kata: Identifikasi -> Deklarasi (Lapor) -> Recusal (Tarik diri).",
    },
    materiId: "integritas",
    babMateriId: "kerangka-utama",
  },
  {
    id: "integritas-04",
    subtes: "TWK",
    topik: "Integritas",
    subtopik: "Sembilan Nilai Integritas KPK",
    tipeInteraksi: "drag-pasangkan",
    kesulitan: "sedang",
    pertanyaan:
      "Pasangkan empat nilai integritas berikut dengan perilaku konkret ASN yang paling sesuai!",
    pasangan: [
      {
        id: "in1",
        kiri: "Berani",
        kanan:
          "Melaporkan dugaan mark-up anggaran perjalanan dinas melalui saluran Whistleblowing System meski melibatkan pejabat senior",
      },
      {
        id: "in2",
        kiri: "Sederhana",
        kanan:
          "Menolak memamerkan barang mewah di media sosial dan menggunakan kendaraan dinas hanya untuk keperluan tugas resmi",
      },
      {
        id: "in3",
        kiri: "Adil",
        kanan:
          "Memproses antrean permohonan izin usaha sesuai urutan masuk dan kelengkapan syarat tanpa mengistimewakan kenalan",
      },
      {
        id: "in4",
        kiri: "Tanggung Jawab",
        kanan:
          "Mengakui kesalahan input data statistik laporan bulanan secara terbuka dan segera memperbaikinya sebelum dipublikasikan",
      },
    ],
    pembahasan:
      "Nilai Berani tampak pada kesediaan mengungkap penyimpangan meski berisiko. Sederhana tercermin dari gaya hidup tidak berlebihan dan bijak memakai fasilitas negara. Adil berarti tidak pilih kasih, sedangkan Tanggung Jawab adalah berani menanggung konsekuensi dan memperbaiki kekeliruan kerja.",
    trik: "Cari kata kunci tiap nilai: lapor penyimpangan = Berani; tidak pamer = Sederhana; tanpa pilih kasih = Adil; akui & perbaiki salah = Tanggung Jawab.",
    estimasiDetik: 60,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta kadang tertukar antara nilai Berani dan Tanggung Jawab karena keduanya sama-sama membutuhkan keteguhan moral.",
      kenapaJawabanBenarTepat:
        "Setiap contoh mewakili dimensi spesifik dari 9 nilai integritas KPK: keberanian moral (whistleblowing), kesederhanaan gaya hidup, keadilan layanan, dan akuntabilitas atas kesalahan sendiri.",
      kenapaPengecohTerdekatSalah:
        "Memasangkan 'Mengakui kesalahan input' ke 'Berani' kurang presisi dibanding 'Tanggung Jawab' karena intinya adalah menuntaskan kewajiban perbaikan kerja sendiri, sedangkan melaporkan pejabat senior adalah inti nilai 'Berani'.",
      trik: "Whistleblowing melawan penyimpangan atasan selalu menjadi contoh paling khas untuk nilai BERANI.",
    },
    materiId: "integritas",
    babMateriId: "kerangka-utama",
  },
  {
    id: "integritas-05",
    subtes: "TWK",
    topik: "Integritas",
    subtopik: "Gratifikasi Terselubung pada Layanan Pajak",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Seorang pemeriksa pajak di Kantor Pelayanan Pajak (KPP) selesai melakukan audit terhadap sebuah perusahaan logistik. Dua minggu kemudian, pihak perusahaan mengirimkan parsel hari raya bernilai Rp3.500.000 ke alamat rumah pribadi pemeriksa pajak tersebut melalui kurir tanpa mencantumkan nama pengirim secara jelas, tetapi kartu ucapannya bertuliskan 'Terima kasih atas kelancaran audit bulan lalu'. Sikap yang paling tepat secara integritas dan hukum adalah...",
    opsi: {
      A: "Menyimpan parsel tersebut karena dikirim ke alamat rumah pribadi di luar jam kerja kantor",
      B: "Membagikan isi parsel kepada tetangga sekitar agar dirinya tidak menikmati secara pribadi",
      C: "Melaporkan penerimaan parsel tersebut kepada Unit Pengendalian Gratifikasi (UPG) atau KPK dalam batas 30 hari kerja untuk ditetapkan statusnya",
      D: "Menganggapnya wajar karena nilai parsel masih di bawah Rp10.000.000 sehingga bukan kategori gratifikasi",
      E: "Menghubungi direktur perusahaan agar mengganti parsel makanan dengan donasi ke kas masjid komplek",
    },
    kunciJawaban: "C",
    pembahasan:
      "Pemberian yang berkaitan dengan jabatan dan bertentangan dengan kewajiban/tugas tetap merupakan gratifikasi, tidak peduli dikirim ke rumah pribadi atau nilainya di bawah Rp10 juta. Karena sudah terlanjur diterima di rumah, langkah paling tepat adalah melaporkannya ke UPG/KPK maksimal 30 hari kerja.",
    trik: "Batas Rp10 juta dalam UU Tipikor BUKAN batas boleh menerima gratifikasi, melainkan hanya batas beban pembuktian terbalik di pengadilan!",
    estimasiDetik: 75,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Banyak peserta salah kaprah mengira gratifikasi di bawah Rp10 juta boleh diterima, atau boleh asal dibagikan ke orang lain.",
      kenapaJawabanBenarTepat:
        "Opsi C menjalankan mekanisme resmi pelaporan UPG/KPK yang transparan dan melindungi integritas pegawai secara hukum.",
      kenapaPengecohTerdekatSalah:
        "Opsi B (membagikan ke tetangga) tetap keliru karena pengalihan barang gratifikasi tanpa pelaporan berarti pegawai telah menguasai dan memanfaatkan pemberian tersebut.",
      trik: "Ingat: lokasi (rumah/kantor), waktu (hari raya), dan nominal kecil tidak menghapus sifat gratifikasi jika terkait jabatan.",
    },
    materiId: "integritas",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "integritas-06",
    subtes: "TWK",
    topik: "Integritas",
    subtopik: "Manipulasi Laporan Kinerja & Akuntabilitas",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Menjelang akhir tahun anggaran, realisasi program pelatihan UMKM di sebuah dinas baru mencapai 78% karena beberapa jadwal tertunda banjir. Atasan langsung meminta staf menyusun kuitansi fiktif untuk dua kegiatan tambahan agar serapan anggaran terlihat 98% sehingga penilaian kinerja dinas tidak turun. Tindakan staf yang paling tepat mencerminkan integritas ASN adalah...",
    opsi: {
      A: "Mematuhi perintah atasan karena loyalitas terhadap pimpinan merupakan unsur utama disiplin ASN",
      B: "Menolak pembuatan kuitansi fiktif secara santun dan tegas, melaporkan realisasi riil 78% disertai catatan kendala banjir, serta mengusulkan evaluasi perencanaan tahun depan",
      C: "Membuatkan kuitansi tersebut tetapi meminta atasan menandatangani surat pernyataan tanggung jawab pribadi secara rahasia",
      D: "Mengunggah percakapan permintaan atasan langsung ke media sosial agar publik mengetahui kecurangan tersebut",
      E: "Meminta rekan kerja lain yang menggantikan penyusunan laporan agar dirinya tidak terlibat secara administratif",
    },
    kunciJawaban: "B",
    pembahasan:
      "Kepatuhan ASN kepada atasan hanya berlaku pada perintah yang sah secara hukum. Membuat kuitansi fiktif adalah tindak pidana korupsi/pemalsuan dokumen negara. Menolak tegas, menyajikan data riil beserta analisis kendala objektif, dan menjaga saluran resmi adalah wujud integritas tertinggi.",
    trik: "Loyalitas ASN adalah kepada aturan dan negara, bukan kepada perintah atasan yang melanggar hukum.",
    estimasiDetik: 80,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Sebagian peserta bingung memilih antara menolak secara prosedural (B) atau langsung memviralkan (D).",
      kenapaJawabanBenarTepat:
        "Opsi B menunjukkan keberanian menolak pelanggaran hukum sekaligus tetap profesional, akuntabel, dan solutif terhadap kinerja organisasi.",
      kenapaPengecohTerdekatSalah:
        "Opsi D keliru karena memviralkan dokumen/percakapan internal tanpa melalui mekanisme pengawasan resmi (inspektorat/WBS) melanggar etika ASN dan kerahasiaan jabatan.",
      trik: "Tolak perintah ilegal + laporkan data jujur + gunakan jalur resmi (bukan viral sepihak dan bukan lempar tanggung jawab).",
    },
    materiId: "integritas",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "integritas-07",
    subtes: "TWK",
    topik: "Integritas",
    subtopik: "Integritas dalam Penerimaan Peserta Didik Baru (PPDB)",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Di sebuah SMA negeri favorit, panitia PPDB menemukan kejanggalan pada 12 berkas jalur zonasi yang mencantumkan alamat Kartu Keluarga numpang di rumah warga dekat sekolah baru dua bulan sebelum pendaftaran. Salah satu berkas ternyata milik anak pejabat berpengaruh di kabupaten yang menelepon kepala sekolah agar 'dibantu lewat kebijakan khusus'. Sikap panitia yang paling mencerminkan konsistensi integritas adalah...",
    opsi: {
      A: "Meloloskan khusus berkas anak pejabat tersebut agar sekolah tidak kesulitan memperoleh dana hibah daerah",
      B: "Menggugurkan ke-12 berkas yang tidak memenuhi syarat domisili minimum secara setara sesuai petunjuk teknis PPDB dan mendokumentasikan bukti verifikasi faktualnya",
      C: "Meloloskan seluruh 12 berkas agar tidak terjadi diskriminasi antara anak pejabat dan warga lainnya",
      D: "Meminta wali murid dari 12 berkas tersebut menandatangani surat pernyataan akan menyumbang komite sekolah",
      E: "Menyerahkan keputusan lolos tidaknya khusus berkas anak pejabat kepada kepala sekolah tanpa verifikasi lapangan",
    },
    kunciJawaban: "B",
    pembahasan:
      "Integritas berarti keselarasan antara aturan, prinsip keadilan, dan tindakan nyata, bahkan ketika menghadapi tekanan kekuasaan. Menggugurkan seluruh berkas yang melanggar syarat secara setara dengan bukti verifikasi faktual menjamin akuntabilitas dan keadilan bagi peserta yang jujur.",
    trik: "Integritas = aturan diterapkan SAMA kepada semua pihak, terutama saat ada tekanan dari pejabat atau orang dekat.",
    estimasiDetik: 85,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Opsi C memakai kata 'tidak diskriminatif' sebagai jebakan, padahal meloloskan semua pelanggar justru merugikan pendaftar yang jujur.",
      kenapaJawabanBenarTepat:
        "Opsi B menegakkan aturan secara objektif, setara, dan berbasis bukti terdokumentasi sehingga tahan terhadap intervensi.",
      kenapaPengecohTerdekatSalah:
        "Opsi E adalah bentuk penghindaran tanggung jawab panitia yang membuka celah penyalahgunaan wewenang.",
      trik: "Keadilan bukan berarti 'semua pelanggar diloloskan', melainkan 'aturan ditegakkan sama bagi semua'.",
    },
    materiId: "integritas",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "integritas-08",
    subtes: "TWK",
    topik: "Integritas",
    subtopik: "Integritas Sistem & Layanan Daring",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Sebuah kementerian meluncurkan portal perizinan daring (OSS internal) untuk memangkas tatap muka dan mencegah pungutan liar. Namun, hasil evaluasi enam bulan menunjukkan masih ada oknum yang menawarkan jasa 'percepatan validasi' melalui pesan pribadi karena antrean status berkas di sistem tidak menampilkan estimasi waktu dan nama tahapan secara transparan. Dari perspektif pembangunan zona integritas, perbaikan paling fundamental yang harus dilakukan adalah...",
    opsi: {
      A: "Menghapus portal daring dan kembali ke layanan loket manual agar pengawasan fisik lebih mudah",
      B: "Mewajibkan pemohon menandatangani pakta integritas untuk tidak memberi uang kepada petugas",
      C: "Menutup celah diskresi dengan menampilkan pelacakan status berkas secara real-time, menerapkan batas waktu otomatis (SLA), serta melakukan audit log akses petugas",
      D: "Mengganti seluruh petugas layanan setiap bulan tanpa mengubah desain aplikasi perizinan",
      E: "Membatasi akses portal hanya untuk perusahaan besar agar beban verifikasi berkurang",
    },
    kunciJawaban: "C",
    pembahasan:
      "Integritas organisasional tidak cukup mengandalkan imbauan moral, tetapi harus diperkuat oleh sistem yang menutup peluang penyimpangan (fraud prevention). Transparansi pelacakan berkas, SLA otomatis, dan audit log menghapus ruang gelap diskresi yang dimanfaatkan oknum.",
    trik: "Formula korupsi Klitgaard: Korupsi = Monopoli + Diskresi - Akuntabilitas. Jadi solusi sistemik = kurangi diskresi + tingkatkan transparansi & audit!",
    estimasiDetik: 85,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta kadang memilih pakta integritas (B) atau rotasi pegawai (D), padahal keduanya tidak memperbaiki lubang sistem yang memicu pungli.",
      kenapaJawabanBenarTepat:
        "Opsi C menargetkan langsung akar masalah pada soal ('tidak ada estimasi waktu dan transparansi tahapan') lewat perbaikan sistemik dan audit jejak digital.",
      kenapaPengecohTerdekatSalah:
        "Opsi B hanya bersifat administratif-formalitas; selama proses masih gelap dan lambat, celah pemerasan atau suap tetap terbuka.",
      trik: "Untuk soal zona integritas/reformasi birokrasi, prioritaskan solusi transparansi sistem, SLA jelas, dan jejak audit.",
    },
    materiId: "integritas",
    babMateriId: "strategi-analisis",
  },
  {
    id: "integritas-09",
    subtes: "TWK",
    topik: "Integritas",
    subtopik: "Dilema Etika Pengadaan & Whistleblowing",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan:
      "Nadia adalah staf baru di Unit Kerja Pengadaan Barang/Jasa (UKPBJ). Saat memeriksa dokumen pemenang lelang pembangunan jembatan desa senilai Rp4,8 miliar, ia menemukan spesifikasi baja pada kontrak akhir diturunkan satu tingkat di bawah dokumen lelang awal tanpa adendum resmi, namun nilai kontrak tetap sama. Ketika Nadia menanyakan hal itu kepada pejabat pembuat komitmen (PPK) yang juga mentornya saat CPNS, PPK berkata, 'Ini kebijakan darurat agar jembatan selesai sebelum musim hujan dan warga senang; tolong jangan diperpanjang karena bisa menghambat karier kamu.' Langkah yang paling tepat dilakukan Nadia adalah...",
    opsi: {
      A: "Mempercayai penjelasan PPK karena kepentingan agar jembatan cepat selesai bagi warga lebih penting daripada prosedur administratif",
      B: "Mengumpulkan salinan dokumen pembanding yang sah, lalu melaporkan dugaan penyimpangan spesifikasi tersebut secara rahasia melalui Whistleblowing System (WBS) atau APIP/Inspektorat",
      C: "Menyimpan temuan tersebut di komputer pribadi sebagai jaminan keamanan jika suatu saat terjadi pemeriksaan BPK",
      D: "Mengonfrontasi kontraktor secara langsung di lokasi proyek dan meminta mereka mengembalikan selisih harga secara tunai",
      E: "Mengajukan pindah unit kerja secepatnya tanpa melaporkan temuan agar tidak merusak hubungan baik dengan mentornya",
    },
    kunciJawaban: "B",
    pembahasan:
      "Penurunan spesifikasi tanpa adendum dan tanpa penyesuaian harga bukan sekadar masalah administratif, melainkan berpotensi merugikan keuangan negara serta membahayakan keselamatan pengguna jembatan. Mengamankan bukti autentik dan melaporkannya lewat WBS/APIP merupakan pelaksanaan integritas dan keberanian moral yang tepat secara prosedural.",
    trik: "HOTS dilema mentor/atasan: jangan tertipu alasan 'demi warga cepat menikmati' jika menyangkut penurunan mutu/korupsi—amankan bukti sah dan lapor lewat WBS/APIP.",
    estimasiDetik: 100,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta mudah terkecoh oleh narasi 'niat baik agar cepat selesai sebelum musim hujan' (opsi A) atau rasa tidak enak kepada mentor (opsi E).",
      kenapaJawabanBenarTepat:
        "Opsi B memadukan keberanian moral, perlindungan pelapor (WBS), objektivitas berbasis bukti, dan perlindungan keselamatan publik serta uang negara.",
      kenapaPengecohTerdekatSalah:
        "Opsi E (diam dan pindah) membiarkan jembatan berisiko rusak/ambruk dan kerugian negara terjadi—sikap abai terhadap korupsi bertentangan dengan integritas ASN.",
      trik: "Jika sebuah tindakan berpotensi merugikan keuangan negara atau keselamatan publik, diam = pembiaran; lapor resmi berbasis bukti = integritas.",
    },
    materiId: "integritas",
    babMateriId: "strategi-analisis",
  },
  {
    id: "integritas-10",
    subtes: "TWK",
    topik: "Integritas",
    subtopik: "Analisis Integritas Eksternal vs Internal pada Data Bantuan",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan:
      "Perhatikan tabel hasil audit internal penyaluran bantuan pangan di empat kelurahan berikut:\n- Kelurahan A: 100% tepat waktu, 0 temuan administrasi, namun 18% penerima adalah kerabat ketua RT yang mampu.\n- Kelurahan B: Terlambat 2 hari karena verifikasi ulang rumah ke rumah, 0 penerima tidak layak, seluruh sisa stok dikembalikan ke gudang dinas dengan berita acara.\n- Kelurahan C: 100% tepat waktu, seluruh stok habis disalurkan, namun daftar tanda terima tidak mencantumkan NIK penerima.\n- Kelurahan D: Tepat waktu, seluruh penerima sesuai DTKS, tetapi petugas memungut 'uang plastik' Rp5.000 per paket secara sukarela.\n\nBerdasarkan prinsip integritas ASN yang utuh, kelurahan manakah yang menunjukkan kinerja paling berintegritas dan mengapa?",
    opsi: {
      A: "Kelurahan A, karena kecepatan penyaluran dan kelengkapan administrasi merupakan indikator utama keberhasilan program",
      B: "Kelurahan B, karena mengutamakan ketepatan sasaran, kejujuran verifikasi, serta akuntabilitas pengembalian sisa aset negara meski harus mengorbankan sedikit kecepatan",
      C: "Kelurahan C, karena seluruh bantuan tersalurkan habis tepat waktu sehingga tidak menimbulkan beban penyimpanan di gudang",
      D: "Kelurahan D, karena penerima sudah sesuai DTKS dan pungutan Rp5.000 bersifat sukarela serta bernilai kecil",
      E: "Kelurahan A dan D, karena keduanya berhasil menyalurkan bantuan tepat waktu tanpa penundaan jadwal",
    },
    kunciJawaban: "B",
    pembahasan:
      "Kelurahan B menunjukkan integritas substantif: memastikan bantuan tepat sasaran melalui verifikasi faktual dan mengembalikan sisa stok negara secara akuntabel. Sebaliknya, Kelurahan A sarat nepotisme, Kelurahan C lemah akuntabilitasnya (tanpa NIK), dan Kelurahan D melanggar larangan pungutan tidak resmi meski disebut 'sukarela'.",
    trik: "Bandingkan tiap kasus terhadap prinsip: tepat sasaran + tanpa pungutan + akuntabel. Keterlambatan kecil demi verifikasi jujur jauh lebih berintegritas daripada cepat tapi manipulatif.",
    estimasiDetik: 105,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta yang terpaku pada metrik 'tepat waktu' sering memilih Kelurahan D karena mengira pungutan Rp5.000 sukarela bukan pelanggaran.",
      kenapaJawabanBenarTepat:
        "Opsi B satu-satunya yang bersih dari nepotisme, manipulasi akuntabilitas, dan pungutan liar; pengembalian sisa stok dengan berita acara membuktikan kejujuran.",
      kenapaPengecohTerdekatSalah:
        "Opsi D keliru karena dalam pelayanan publik/bansos, pungutan di luar ketentuan hukum tetap dilarang meskipun nominalnya kecil dan berdalih sukarela.",
      trik: "Dalam soal tabel perbandingan integritas, eliminasi satu per satu setiap opsi yang mengandung cacat etika (nepotisme, tanpa bukti, atau pungutan liar).",
    },
    materiId: "integritas",
    babMateriId: "strategi-analisis",
  },

  // =========================================================================
  // TOPIK 3: BELA NEGARA (10 SOAL: 7 PG, 3 NON-PG | 1M, 3S, 4Su, 2HOTS)
  // =========================================================================
  {
    id: "bela-negara-01",
    subtes: "TWK",
    topik: "Bela negara",
    subtopik: "Komponen Cadangan & Sifat Keikutsertaan",
    tipeInteraksi: "benar-salah-cepat",
    kesulitan: "mudah",
    pertanyaan:
      "Tentukan apakah pernyataan berikut benar atau salah berdasarkan UU Nomor 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara (PSDN).",
    pernyataan:
      "Keikutsertaan warga negara Indonesia dalam Komponen Cadangan (Komcad) bersifat sukarela dan bukan program wajib militer.",
    nilaiBenar: true,
    pembahasan:
      "Pernyataan tersebut benar. Menurut Pasal 28 dan Pasal 33 UU Nomor 23 Tahun 2019, pembentukan Komponen Cadangan dilakukan melalui pendaftaran secara sukarela dengan seleksi administratif dan kompetensi, bukan wajib militer.",
    trik: "Ingat: di Indonesia tidak ada wajib militer; Komcad dalam UU 23/2019 bersifat SUKARELA, sedangkan hak dan kewajiban bela negara secara luas mencakup pengabdian sesuai profesi.",
    estimasiDetik: 30,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Sebagian peserta mencampuradukkan istilah 'kewajiban bela negara' pada Pasal 27 ayat (3) UUD 1945 dengan 'wajib militer'.",
      kenapaJawabanBenarTepat:
        "UU 23/2019 secara eksplisit menetapkan bahwa pendaftaran Komcad bersifat sukarela dan mobilisasinya hanya terjadi jika negara dalam keadaan darurat militer atau perang atas persetujuan DPR.",
      kenapaPengecohTerdekatSalah:
        "Memilih 'Salah' keliru karena meskipun bela negara wajib bagi warga negara, bentuknya beragam (termasuk pengabdian sesuai profesi) dan Komcad tetap sukarela.",
      trik: "Bedakan: Bela Negara = hak & wajib (luas, fisik & nonfisik); Komcad = sukarela (bagian khusus pertahanan).",
    },
    materiId: "bela-negara",
    babMateriId: "konsep-inti",
  },
  {
    id: "bela-negara-02",
    subtes: "TWK",
    topik: "Bela negara",
    subtopik: "Bela Negara Sesuai Profesi (Nonfisik)",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Dalam Pasal 9 ayat (2) UU Nomor 3 Tahun 2002 dan UU Nomor 23 Tahun 2019, keikutsertaan warga negara dalam upaya bela negara dapat diselenggarakan melalui pengabdian sesuai profesi. Contoh paling tepat penerapan bela negara sesuai profesi bagi seorang pranata komputer ASN di dinas komunikasi dan informatika adalah...",
    opsi: {
      A: "Mengikuti latihan menembak setiap akhir pekan agar siap diterjunkan ke medan tempur",
      B: "Melakukan audit kerentanan secara berkala dan mengamankan server data kependudukan dari serangan ransomware",
      C: "Membagikan seluruh tautan berita politik terbaru ke grup kantor agar pegawai selalu aktif berdiskusi",
      D: "Mengganti seluruh perangkat lunak perkantoran tanpa prosedur pengadaan resmi agar pekerjaan lebih cepat",
      E: "Mengajak masyarakat memboikot penggunaan internet internasional secara menyeluruh",
    },
    kunciJawaban: "B",
    pembahasan:
      "Ancaman terhadap kedaulatan negara di era modern meliputi ancaman nonmiliter di ruang siber. Pranata komputer yang menjaga keamanan data publik dan sistem pemerintahan elektronik melaksanakan bela negara sesuai profesinya secara nyata.",
    trik: "Bela negara sesuai profesi = menjalankan keahlian kerja sehari-hari untuk melindungi kepentingan, kedaulatan, atau keselamatan bangsa.",
    estimasiDetik: 45,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta yang masih berpandangan sempit mengira bela negara selalu identik dengan latihan militer atau memegang senjata (opsi A).",
      kenapaJawabanBenarTepat:
        "Opsi B langsung menghubungkan kompetensi profesi pranata komputer dengan perlindungan aset strategis negara (data kependudukan) dari ancaman siber.",
      kenapaPengecohTerdekatSalah:
        "Opsi A bukan pengabdian sesuai profesi pranata komputer, melainkan aktivitas fisik-kemiliteran di luar tugas pokoknya.",
      trik: "Cocokkan kata kunci profesi pada soal ('pranata komputer') dengan bentuk ancaman modern yang relevan ('keamanan data/siber').",
    },
    materiId: "bela-negara",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "bela-negara-03",
    subtes: "TWK",
    topik: "Bela negara",
    subtopik: "Lima Nilai Dasar Bela Negara",
    tipeInteraksi: "drag-pasangkan",
    kesulitan: "sedang",
    pertanyaan:
      "Pasangkan empat nilai dasar Bela Negara berikut dengan contoh tindakan yang paling mencerminkannya!",
    pasangan: [
      {
        id: "bn1",
        kiri: "Cinta Tanah Air",
        kanan:
          "Menjaga kelestarian ekosistem mangrove pesisir serta melestarikan warisan kuliner dan tenun daerah",
      },
      {
        id: "bn2",
        kiri: "Sadar Berbangsa dan Bernegara",
        kanan:
          "Taat membayar pajak tepat waktu dan mematuhi peraturan lalu lintas meski tidak ada petugas berjaga",
      },
      {
        id: "bn3",
        kiri: "Rela Berkorban untuk Bangsa dan Negara",
        kanan:
          "Tenaga kesehatan puskesmas tetap bertugas menembus medan banjir demi mengevakuasi warga terdampak bencana",
      },
      {
        id: "bn4",
        kiri: "Kemampuan Awal Bela Negara",
        kanan:
          "Menjaga kebugaran jasmani, menguasai literasi digital untuk menyaring hoaks, dan melatih kesiapsiagaan bencana",
      },
    ],
    pembahasan:
      "Cinta Tanah Air berkaitan dengan pelestarian lingkungan dan budaya bangsa. Sadar Berbangsa dan Bernegara tampak pada kepatuhan hukum serta pemenuhan kewajiban warga negara seperti pajak. Rela Berkorban berarti mendahulukan keselamatan publik di atas kenyamanan pribadi, sedangkan Kemampuan Awal Bela Negara mencakup kesiapan fisik dan psikis/intelektual.",
    trik: "Kunci cepat: lingkungan/budaya = Cinta Tanah Air; taat hukum/pajak = Sadar Bernegara; korbankan waktu/nyaman = Rela Berkorban; fisik + literasi/skill = Kemampuan Awal.",
    estimasiDetik: 60,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering tertukar antara 'Cinta Tanah Air' dan 'Sadar Berbangsa dan Bernegara'.",
      kenapaJawabanBenarTepat:
        "Setiap pasangan mencocokkan indikator resmi lima nilai dasar Bela Negara (Kemenhan/LAN) dengan contoh perilaku spesifik tanpa tumpang tindih.",
      kenapaPengecohTerdekatSalah:
        "Memasangkan taat pajak ke 'Rela Berkorban' kurang tepat karena membayar pajak adalah kewajiban hukum dasar warga negara (Sadar Berbangsa dan Bernegara).",
      trik: "Ingat pembeda utamanya: Kemampuan Awal = modal diri (sehat jasmani, cerdas digital, tanggap darurat).",
    },
    materiId: "bela-negara",
    babMateriId: "kerangka-utama",
  },
  {
    id: "bela-negara-04",
    subtes: "TWK",
    topik: "Bela negara",
    subtopik: "Sistem Pertahanan dan Keamanan Rakyat Semesta",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Berdasarkan Pasal 30 ayat (2) UUD NRI Tahun 1945, usaha pertahanan dan keamanan negara dilaksanakan melalui Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata). Pembagian peran komponen dalam pasal tersebut yang tepat adalah...",
    opsi: {
      A: "TNI sebagai kekuatan utama pertahanan, Polri sebagai kekuatan pendukung, dan rakyat sebagai pengawas sipil",
      B: "TNI dan Polri sebagai kekuatan utama, sedangkan rakyat sebagai kekuatan pendukung",
      C: "Rakyat sebagai kekuatan utama di garis depan, sedangkan TNI dan Polri sebagai kekuatan cadangan",
      D: "TNI sebagai satu-satunya kekuatan utama pertahanan dan keamanan, sedangkan Polri berada di bawah Kementerian Pertahanan",
      E: "Pemerintah daerah sebagai kekuatan utama, sedangkan TNI dan Polri sebagai kekuatan perbantuan",
    },
    kunciJawaban: "B",
    pembahasan:
      "Pasal 30 ayat (2) UUD NRI 1945 secara tegas menyatakan bahwa usaha pertahanan dan keamanan negara dilaksanakan melalui Sishankamrata oleh TNI dan Kepolisian Negara Republik Indonesia sebagai kekuatan utama, dan rakyat sebagai kekuatan pendukung.",
    trik: "Ingat rumusan eksplisit Pasal 30 ayat (2): TNI & Polri = kekuatan UTAMA; Rakyat = kekuatan PENDUKUNG.",
    estimasiDetik: 45,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta kadang terkecoh mengira hanya TNI yang menjadi kekuatan utama, atau mengira rakyat adalah kekuatan utama karena ada kata 'rakyat semesta'.",
      kenapaJawabanBenarTepat:
        "Opsi B sesuai persis dengan bunyi Pasal 30 ayat (2) UUD NRI Tahun 1945.",
      kenapaPengecohTerdekatSalah:
        "Opsi A keliru karena menempatkan Polri sebagai kekuatan pendukung, padahal dalam Pasal 30 ayat (2) TNI dan Polri sama-sama kekuatan utama (TNI di bidang pertahanan, Polri di bidang keamanan dan ketertiban masyarakat).",
      trik: "Jangan tertipu istilah 'komponen cadangan' di UU PSDN dengan istilah 'kekuatan utama/pendukung' di Pasal 30 ayat (2) UUD 1945.",
    },
    materiId: "bela-negara",
    babMateriId: "konsep-inti",
  },
  {
    id: "bela-negara-05",
    subtes: "TWK",
    topik: "Bela negara",
    subtopik: "Ancaman Nonmiliter & Ketahanan Fiskal",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Data otoritas perpajakan menunjukkan maraknya praktik penghindaran pajak agresif (aggressive tax avoidance) dan penyelundupan barang impor ilegal melalui pelabuhan kecil yang menggerus penerimaan negara hingga triliunan rupiah per tahun. Dilihat dari kerangka bela negara, mengapa penanganan kasus tersebut termasuk upaya menjaga kedaulatan negara?",
    opsi: {
      A: "Karena seluruh pelaku pelanggaran pajak otomatis diproses melalui peradilan militer",
      B: "Karena melemahnya penerimaan fiskal secara langsung mengancam kapasitas negara membiayai pertahanan, layanan dasar publik, dan kemandirian ekonomi nasional",
      C: "Karena masalah kepabeanan merupakan satu-satunya indikator kekuatan pertahanan suatu negara",
      D: "Karena setiap barang impor ilegal pasti mengandung bahan berbahaya bagi kesehatan warga",
      E: "Karena sanksi pajak hanya berlaku bagi warga negara asing yang berusaha di Indonesia",
    },
    kunciJawaban: "B",
    pembahasan:
      "Ancaman nonmiliter berdimensi ekonomi seperti penyelundupan dan penggerusan basis pajak melemahkan ketahanan fiskal negara. Tanpa kemandirian fiskal, negara kesulitan membiayai pertahanan, pendidikan, kesehatan, dan infrastruktur strategis—sehingga penegakan pajak dan kepabeanan adalah bela negara nyata.",
    trik: "Hubungkan ancaman nonmiliter (ekonomi/fiskal) dengan dampaknya pada kemandirian dan kapasitas negara melindungi rakyatnya.",
    estimasiDetik: 75,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Sebagian peserta masih menganggap urusan pajak dan bea cukai hanyalah urusan teknis ekonomi yang terpisah dari bela negara.",
      kenapaJawabanBenarTepat:
        "Opsi B menjelaskan rantai kausal yang tepat: kebocoran penerimaan -> melemahnya kapasitas fiskal -> terganggunya ketahanan nasional dan layanan rakyat.",
      kenapaPengecohTerdekatSalah:
        "Opsi C dan D menggunakan klaim ekstrem ('satu-satunya', 'pasti mengandung bahan berbahaya') yang tidak logis dan terlalu sempit.",
      trik: "Dalam TWK 2026, bela negara bersifat multidimensi (ideologi, politik, ekonomi, sosial budaya, pertahanan-keamanan, dan siber).",
    },
    materiId: "bela-negara",
    babMateriId: "kerangka-utama",
  },
  {
    id: "bela-negara-06",
    subtes: "TWK",
    topik: "Bela negara",
    subtopik: "Respons Ancaman Siber Instansi Pemerintah",
    tipeInteraksi: "drag-urutkan",
    kesulitan: "sulit",
    pertanyaan:
      "Sebuah portal layanan publik daerah mengalami serangan peretasan (defacement) dan upaya pencurian data warga. Urutkan tahapan respons insiden siber sebagai wujud bela negara nonmiliter yang paling sistematis dari awal hingga akhir!",
    potongan: [
      { id: "sb3", teks: "Melakukan investigasi forensik digital bersama CSIRT/BSSN dan memulihkan sistem dari cadangan data yang bersih" },
      { id: "sb1", teks: "Mendeteksi anomali lalu lintas jaringan dan memverifikasi ruang lingkup serangan pada sistem" },
      { id: "sb4", teks: "Menyampaikan pemberitahuan transparan kepada publik terdampak serta memperbarui protokol keamanan pascainsiden" },
      { id: "sb2", teks: "Mengisolasi server terdampak agar penyebaran peretasan dan kebocoran data segera terhenti" },
    ],
    urutanBenar: ["sb1", "sb2", "sb3", "sb4"],
    pembahasan:
      "Prosedur standar penanganan insiden siber (incident response) dimulai dari deteksi & verifikasi (sb1), isolasi/containment agar dampak tidak meluas (sb2), investigasi & pemulihan bersama CSIRT/BSSN (sb3), lalu komunikasi transparan dan penguatan sistem pascainsiden (sb4).",
    trik: "Ingat siklus tanggap darurat siber: Deteksi -> Isolasi (Bendung) -> Forensik & Pulihkan -> Transparansi & Perbaikan.",
    estimasiDetik: 85,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering menempatkan pemulihan sistem sebelum isolasi, padahal memulihkan sistem tanpa mengisolasi celah membuat serangan langsung terulang.",
      kenapaJawabanBenarTepat:
        "Urutan sb1 -> sb2 -> sb3 -> sb4 mengikuti kerangka kerja manajemen insiden siber yang melindungi data warga negara sekaligus memulihkan kepercayaan publik.",
      kenapaPengecohTerdekatSalah:
        "Menempatkan sb4 (pemberitahuan publik) sebelum sb2 (isolasi) berbahaya karena kebocoran data masih aktif berlangsung saat pengumuman dibuat.",
      trik: "Prinsip darurat apa pun: kenali dulu -> hentikan penyebaran -> pulihkan -> evaluasi & komunikasikan.",
    },
    materiId: "bela-negara",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "bela-negara-07",
    subtes: "TWK",
    topik: "Bela negara",
    subtopik: "Ancaman Hibrida & Ketahanan Informasi",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Menjelang perhelatan konferensi internasional di Indonesia, sekelompok akun anonim terkoordinasi menyebarkan informasi palsu mengenai kebocoran bendungan di wilayah sekitar lokasi acara, bersamaan dengan serangan DDoS terhadap situs resmi pemerintah daerah. Pola gangguan tersebut merupakan contoh ancaman...",
    opsi: {
      A: "Ancaman militer konvensional karena melibatkan target infrastruktur fisik bendungan",
      B: "Ancaman hibrida karena memadukan operasi disinformasi psikologis untuk memicu kepanikan publik dengan serangan siber terkoordinasi",
      C: "Ancaman bencana alam murni yang cukup ditangani oleh badan penanggulangan bencana daerah",
      D: "Ancaman demografis karena menyasar masyarakat di sekitar lokasi konferensi",
      E: "Gangguan teknis biasa yang tidak berkaitan dengan stabilitas dan kedaulatan negara",
    },
    kunciJawaban: "B",
    pembahasan:
      "Ancaman hibrida (hybrid threat) menggabungkan beberapa instrumen ancaman secara serentak—seperti serangan siber (DDoS) dan perang informasi/disinformasi—untuk melemahkan stabilitas, kepanikan massa, serta kredibilitas negara tanpa pengerahan pasukan bersenjata konvensional.",
    trik: "Jika soal menggabungkan dua atau lebih metode (misalnya disinformasi + serangan siber, atau sabotase ekonomi + propaganda), jawabannya adalah ANCAMAN HIBRIDA.",
    estimasiDetik: 80,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kata 'bendungan' dan 'serangan' kadang membuat peserta keliru mengklasifikasikannya sebagai ancaman militer konvensional.",
      kenapaJawabanBenarTepat:
        "Opsi B secara akurat mengidentifikasi perpaduan taktik nonmiliter (disinformasi + DDoS) yang terkoordinasi untuk mengguncang stabilitas nasional sebagai ancaman hibrida.",
      kenapaPengecohTerdekatSalah:
        "Opsi A salah karena tidak ada agresi bersenjata dari kekuatan militer asing; bendungan hanya dijadikan objek hoaks untuk memicu kepanikan.",
      trik: "Hibrida = campuran (kombinasi taktik siber, propaganda/disinformasi, ekonomi, atau militer secara serentak).",
    },
    materiId: "bela-negara",
    babMateriId: "konsep-inti",
  },
  {
    id: "bela-negara-08",
    subtes: "TWK",
    topik: "Bela negara",
    subtopik: "Bela Negara pada Layanan Kesehatan & Penanggulangan Wabah",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Di sebuah kabupaten, cakupan imunisasi anak menurun drastis dari 91% menjadi 54% akibat masifnya pesan berantai anti-vaksin yang mengatasnamakan argumen kesehatan alternatif. Akibatnya, mulai muncul kasus campak di tiga kecamatan. Sebagai epidemiolog ASN di dinas kesehatan, strategi yang paling mencerminkan nilai bela negara adalah...",
    opsi: {
      A: "Menunggu instruksi pemerintah pusat karena penanganan hoaks kesehatan bukan kewenangan dinas daerah",
      B: "Menghentikan sementara layanan imunisasi di kecamatan yang menolak agar tidak memicu perdebatan",
      C: "Melakukan pelacakan kasus cepat, menggandeng tokoh agama dan kader posyandu untuk edukasi berbasis bukti yang empatik, serta mempermudah akses layanan imunisasi jemput bola",
      D: "Memublikasikan identitas keluarga yang menolak vaksin di media sosial agar timbul efek jera",
      E: "Mengalihkan seluruh anggaran imunisasi ke pengadaan obat kuratif setelah warga telanjur sakit",
    },
    kunciJawaban: "C",
    pembahasan:
      "Wabah penyakit menular adalah ancaman nonmiliter terhadap keselamatan warga dan ketahanan kesehatan nasional. Kombinasi surveilans cepat, komunikasi publik kolaboratif berbasis bukti, dan layanan jemput bola mencerminkan kemampuan awal bela negara serta pengabdian sesuai profesi.",
    trik: "Menghadapi ancaman kesehatan/disinformasi: deteksi cepat + edukasi kolaboratif empatik + akses layanan proaktif (hindari mempermalukan warga atau bersikap pasif).",
    estimasiDetik: 85,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta yang ingin efek cepat kadang menganggap mempermalukan penolak vaksin (D) atau sekadar menunggu pusat (A) adalah langkah aman.",
      kenapaJawabanBenarTepat:
        "Opsi C memadukan tindakan teknis epidemiologi dengan pendekatan sosial budaya yang membangun kepercayaan masyarakat tanpa melanggar privasi pasien.",
      kenapaPengecohTerdekatSalah:
        "Opsi D melanggar etika kerahasiaan data medis dan justru memperkeras resistensi masyarakat terhadap program kesehatan negara.",
      trik: "Solusi bela negara di sektor publik selalu menjaga keselamatan warga sekaligus menghormati martabat dan hak privasi mereka.",
    },
    materiId: "bela-negara",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "bela-negara-09",
    subtes: "TWK",
    topik: "Bela negara",
    subtopik: "Dilema Kedaulatan Data & Efisiensi Layanan",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan:
      "Sebuah dinas kependudukan tingkat provinsi sedang membangun aplikasi layanan terpadu agar warga bisa mencetak dokumen dalam 5 menit. Seorang vendor teknologi asing menawarkan layanan cloud gratis selama 3 tahun dengan performa jauh lebih cepat dibanding Pusat Data Nasional, tetapi dengan syarat seluruh salinan basis data biometrik warga disimpan di server luar negeri dan boleh dianalisis untuk melatih model AI milik vendor tersebut. Jika Anda menjabat Ketua Tim Transformasi Digital dinas, keputusan paling tepat berdasarkan prinsip bela negara adalah...",
    opsi: {
      A: "Menerima tawaran vendor asing tersebut karena efisiensi anggaran APBD dan kecepatan layanan 5 menit adalah prioritas utama warga",
      B: "Menolak skema penyimpanan data biometrik di luar negeri dan pemanfaatan untuk AI komersial vendor, lalu mengoptimalkan arsitektur aplikasi pada infrastruktur pusat data dalam negeri sesuai regulasi pelindungan data pribadi",
      C: "Menerima tawaran tersebut secara diam-diam sambil menghapus klausul pemanfaatan AI dalam laporan kepada pimpinan",
      D: "Membatalkan seluruh rencana digitalisasi layanan dan kembali ke antrean kertas permanen agar data pasti aman",
      E: "Menyetujui penyimpanan data biometrik di luar negeri asalkan hanya berlaku untuk warga yang tidak mengajukan keberatan tertulis",
    },
    kunciJawaban: "B",
    pembahasan:
      "Data biometrik kependudukan merupakan aset strategis yang menyangkut kedaulatan digital dan keamanan nasional. Mengorbankan kedaulatan data demi layanan gratis membuka kerentanan intelijen dan melanggar prinsip UU Pelindungan Data Pribadi; solusi bela negara adalah tetap berinovasi digital secara berdaulat di dalam negeri.",
    trik: "Dalam dilema HOTS 'efisiensi murah vs kedaulatan strategis', jangan pernah menggadaikan kedaulatan data/negara, namun juga jangan menolak kemajuan teknologi—cari solusi berdaulat dan patuh regulasi.",
    estimasiDetik: 100,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Tawaran 'gratis 3 tahun' dan 'layanan 5 menit' sering mengecoh peserta yang hanya melihat aspek kecepatan pelayanan tanpa menimbang kedaulatan data.",
      kenapaJawabanBenarTepat:
        "Opsi B menjaga kedaulatan digital nasional, mematuhi regulasi pelindungan data, dan tetap berkomitmen meningkatkan mutu layanan digital melalui optimasi infrastruktur nasional.",
      kenapaPengecohTerdekatSalah:
        "Opsi D (kembali ke kertas permanen) keliru karena justru menghambat adaptasi dan kemajuan layanan publik, padahal keamanan data bisa dijaga lewat Pusat Data Nasional.",
      trik: "Cek apakah jawaban menyeimbangkan dua tuntutan: keamanan/kedaulatan negara TETAP terjaga + layanan publik TETAP berjalan maju.",
    },
    materiId: "bela-negara",
    babMateriId: "strategi-analisis",
  },
  {
    id: "bela-negara-10",
    subtes: "TWK",
    topik: "Bela negara",
    subtopik: "Evaluasi Kontribusi Bela Negara Lintas Profesi",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan:
      "Perhatikan empat kasus berikut:\n(1) Seorang guru di sekolah perbatasan secara sukarela menyusun modul literasi digital berbahasa lokal dan Indonesia untuk membentengi siswa dari perekrutan kelompok ekstremis daring.\n(2) Seorang petugas Pos Lintas Batas Negara (PLBN) menolak uang pelicin dari penyelundup bibit lobster meskipun sedang membutuhkan biaya pengobatan.\n(3) Seorang pegawai dinas tata ruang membiarkan alih fungsi lahan resapan air milik kerabatnya agar hubungan keluarga tetap harmonis.\n(4) Seorang nelayan Natuna segera melaporkan koordinat kapal ikan asing berbendera luar negeri yang masuk ZEE Indonesia kepada aparat pengawas perikanan.\n\nBerdasarkan konsep bela negara kontemporer, kesimpulan analitis yang paling tepat dari keempat kasus tersebut adalah...",
    opsi: {
      A: "Hanya kasus (4) yang termasuk bela negara karena berhubungan langsung dengan batas laut dan aparat keamanan",
      B: "Kasus (1), (2), dan (4) merupakan wujud bela negara multidimensi (ideologi, ekonomi-sumber daya alam, dan kedaulatan maritim), sedangkan kasus (3) mencederai ketahanan lingkungan dan integritas",
      C: "Kasus (1) dan (2) bukan bela negara karena dilakukan oleh warga sipil tanpa keterlibatan TNI/Polri",
      D: "Keempat kasus sama-sama mencerminkan bela negara karena masing-masing mengutamakan harmoni di lingkungannya",
      E: "Hanya kasus (2) dan (4) yang termasuk bela negara karena berdampak langsung pada kerugian keuangan negara",
    },
    kunciJawaban: "B",
    pembahasan:
      "Bela negara kontemporer mencakup dimensi ideologi/anti-ekstremisme (kasus 1), perlindungan sumber daya alam dan integritas perbatasan (kasus 2), serta partisipasi warga menjaga kedaulatan maritim (kasus 4). Sebaliknya, kasus (3) justru menciptakan kerentanan bencana ekologis dan menyalahgunakan kewenangan.",
    trik: "Evaluasi tiap nomor satu per satu: lindungi generasi dari ekstremisme (ya), jaga SDA & tolak suap (ya), biarkan rusak lingkungan (tidak), lapor pelanggaran ZEE (ya) -> 1, 2, 4.",
    estimasiDetik: 105,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta yang terpaku pada dimensi pertahanan teritorial sering hanya memilih kasus (4) atau (2) dan (4), mengabaikan dimensi ideologi pada kasus (1).",
      kenapaJawabanBenarTepat:
        "Opsi B memetakan secara akurat sifat multidimensi bela negara pada kasus (1), (2), dan (4), sekaligus mengidentifikasi kegagalan bela negara pada kasus (3).",
      kenapaPengecohTerdekatSalah:
        "Opsi E menyempitkan bela negara hanya pada dampak keuangan/material, padahal melindungi siswa dari radikalisme daring (kasus 1) adalah inti nilai 'Setia pada Pancasila sebagai Ideologi Negara'.",
      trik: "Cek kelima nilai dasar Bela Negara: ideologi, kedaulatan, SDA, lingkungan, dan integritas semuanya masuk dalam spektrum bela negara modern.",
    },
    materiId: "bela-negara",
    babMateriId: "strategi-analisis",
  },

  // =========================================================================
  // TOPIK 4: EMPAT KONSENSUS KEBANGSAAN (10 SOAL: 7 PG, 3 NON-PG | 1M, 3S, 4Su, 2HOTS)
  // =========================================================================
  {
    id: "empat-konsensus-kebangsaan-01",
    subtes: "TWK",
    topik: "Empat konsensus kebangsaan",
    subtopik: "Bentuk Negara dalam Pasal 37 Ayat (5) UUD NRI 1945",
    tipeInteraksi: "benar-salah-cepat",
    kesulitan: "mudah",
    pertanyaan:
      "Tentukan apakah pernyataan berikut benar atau salah menurut ketentuan perubahan UUD NRI Tahun 1945.",
    pernyataan:
      "Sesuai Pasal 37 ayat (5) UUD NRI Tahun 1945, khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan.",
    nilaiBenar: true,
    pembahasan:
      "Pernyataan tersebut benar. Pasal 37 ayat (5) UUD NRI Tahun 1945 secara eksplisit mengunci bahwa khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan, menjadikannya klausul abadi (eternity clause) dalam konstitusi.",
    trik: "Hafal kunci Pasal 37 ayat (5) UUD 1945: bentuk NKRI bersifat final dan tidak dapat diubah.",
    estimasiDetik: 30,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Sebagian peserta mengira seluruh pasal UUD 1945 dapat diubah oleh MPR selama kuorum sidang terpenuhi.",
      kenapaJawabanBenarTepat:
        "Pasal 37 ayat (5) UUD NRI 1945 memang secara tegas mengecualikan bentuk NKRI dari materi yang dapat diamandemen.",
      kenapaPengecohTerdekatSalah:
        "Memilih 'Salah' keliru karena kuorum Pasal 37 ayat (3)-(4) hanya berlaku bagi pasal-pasal yang boleh diubah, bukan bentuk NKRI yang dikunci ayat (5).",
      trik: "Ingat 2 hal yang tidak diubah dalam sistem ketatanegaraan Indonesia: Pembukaan UUD 1945 (kesepakatan MPR) dan bentuk NKRI (Pasal 37 ayat 5).",
    },
    materiId: "empat-konsensus-kebangsaan",
    babMateriId: "konsep-inti",
  },
  {
    id: "empat-konsensus-kebangsaan-02",
    subtes: "TWK",
    topik: "Empat konsensus kebangsaan",
    subtopik: "Pengujian Peraturan Perundang-undangan (MK vs MA)",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Sebuah asosiasi petani menilai ada ketentuan dalam Peraturan Menteri Pertanian yang bertentangan dengan Undang-Undang tentang Sistem Budi Daya Pertanian Berkelanjutan. Berdasarkan UUD NRI Tahun 1945, lembaga peradilan yang berwenang menguji peraturan tersebut adalah...",
    opsi: {
      A: "Mahkamah Konstitusi, karena seluruh pengujian norma hukum yang berlaku nasional menjadi kewenangannya",
      B: "Mahkamah Agung, karena yang diuji adalah peraturan perundang-undangan di bawah undang-undang terhadap undang-undang",
      C: "Dewan Perwakilan Rakyat melalui hak angket untuk membatalkan peraturan menteri secara langsung",
      D: "Pengadilan Tata Usaha Negara karena peraturan menteri dibuat oleh pejabat eksekutif",
      E: "Komisi Yudisial karena berkaitan dengan penegakan hukum dan etika pejabat publik",
    },
    kunciJawaban: "B",
    pembahasan:
      "Pasal 24A ayat (1) UUD NRI 1945 menetapkan bahwa Mahkamah Agung berwenang menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang (termasuk PP, Perpres, Permen, dan Perda). Sementara itu, Mahkamah Konstitusi (Pasal 24C ayat 1) menguji undang-undang terhadap UUD NRI 1945.",
    trik: "Rumus kilat uji materi: UU vs UUD -> MK (Pasal 24C); Di bawah UU vs UU -> MA (Pasal 24A).",
    estimasiDetik: 50,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sangat sering menganggap semua permohonan uji materi (judicial review) diajukan ke Mahkamah Konstitusi.",
      kenapaJawabanBenarTepat:
        "Peraturan Menteri berada di bawah undang-undang, sehingga objek uji materinya terhadap UU menjadi kewenangan konstitusional Mahkamah Agung (Pasal 24A ayat 1).",
      kenapaPengecohTerdekatSalah:
        "Opsi A salah karena MK hanya menguji UU terhadap UUD, bukan peraturan di bawah UU. Opsi D salah karena PTUN mengadili Keputusan TUN (konkret-individual), bukan peraturan (abstrak-umum).",
      trik: "Cek objeknya dulu: jika bukan UU (misalnya PP/Perpres/Permen/Perda), langsung pilih Mahkamah Agung!",
    },
    materiId: "empat-konsensus-kebangsaan",
    babMateriId: "kerangka-utama",
  },
  {
    id: "empat-konsensus-kebangsaan-03",
    subtes: "TWK",
    topik: "Empat konsensus kebangsaan",
    subtopik: "Kewenangan Lembaga Negara dalam UUD NRI 1945",
    tipeInteraksi: "drag-pasangkan",
    kesulitan: "sedang",
    pertanyaan:
      "Pasangkan pasal dalam UUD NRI Tahun 1945 berikut dengan kewenangan lembaga negara yang tepat!",
    pasangan: [
      {
        id: "ek1",
        kiri: "Pasal 20A UUD NRI 1945",
        kanan:
          "DPR memiliki fungsi legislasi, anggaran, dan pengawasan serta hak interpelasi, angket, dan menyatakan pendapat",
      },
      {
        id: "ek2",
        kiri: "Pasal 22D UUD NRI 1945",
        kanan:
          "DPD dapat mengajukan dan ikut membahas RUU yang berkaitan dengan otonomi daerah serta perimbangan keuangan pusat-daerah",
      },
      {
        id: "ek3",
        kiri: "Pasal 23E UUD NRI 1945",
        kanan:
          "BPK memeriksa pengelolaan dan tanggung jawab keuangan negara yang hasilnya diserahkan kepada DPR, DPD, dan DPRD",
      },
      {
        id: "ek4",
        kiri: "Pasal 24C UUD NRI 1945",
        kanan:
          "MK memutus perselisihan hasil pemilu, pembubaran partai politik, dan pengujian undang-undang terhadap UUD",
      },
    ],
    pembahasan:
      "Pasal 20A mengatur fungsi dan hak DPR, Pasal 22D mengatur kewenangan DPD terkait otonomi daerah, Pasal 23E mengatur BPK sebagai pemeriksa keuangan negara, dan Pasal 24C mengatur kewenangan Mahkamah Konstitusi.",
    trik: "Peta pasal cepat: 20 = DPR, 22C-D = DPD, 23E = BPK, 24A = MA, 24B = KY, 24C = MK.",
    estimasiDetik: 60,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Angka pasal 20A, 22D, 23E, dan 24C berdekatan sehingga mudah tertukar jika tidak memakai peta bab UUD 1945.",
      kenapaJawabanBenarTepat:
        "Urutan bab dalam UUD 1945 mengikuti urutan angka pasal: Bab VII DPR (Pasal 19-22B), Bab VIIA DPD (Pasal 22C-22D), Bab VIIIA BPK (Pasal 23E-23G), dan Bab IX Kekuasaan Kehakiman (Pasal 24-24C).",
      kenapaPengecohTerdekatSalah:
        "Menukar Pasal 22D dan 20A sering terjadi karena keduanya sama-sama membahas RUU, namun DPD khusus pada RUU otonomi daerah dan hubungan pusat-daerah.",
      trik: "Hafalkan urutan huruf pada pasal 24: 24A = MA, 24B = KY, 24C = MK; serta 23 = Keuangan & BPK.",
    },
    materiId: "empat-konsensus-kebangsaan",
    babMateriId: "kerangka-utama",
  },
  {
    id: "empat-konsensus-kebangsaan-04",
    subtes: "TWK",
    topik: "Empat konsensus kebangsaan",
    subtopik: "Pancasila sebagai Ideologi Terbuka",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Pancasila disebut sebagai ideologi terbuka yang mampu menjawab tantangan zaman, termasuk perkembangan kecerdasan buatan (AI) dan ekonomi digital. Namun, keterbukaan Pancasila memiliki batas yang tidak boleh dilanggar, yaitu...",
    opsi: {
      A: "Nilai dasar kelima sila Pancasila tidak boleh diubah, sementara penjabaran nilai instrumental dan praksisnya dapat berkembang mengikuti dinamika zaman",
      B: "Seluruh peraturan perundang-undangan di bawah UUD tidak boleh direvisi agar konsisten dengan kondisi tahun 1945",
      C: "Indonesia tidak boleh mengadopsi teknologi dari luar negeri yang belum dikenal oleh para pendiri bangsa",
      D: "Nilai dasar Pancasila dapat diubah setiap sepuluh tahun melalui referendum sesuai tren global",
      E: "Pancasila hanya berlaku pada urusan pemerintahan formal dan tidak mengatur etika bermasyarakat",
    },
    kunciJawaban: "A",
    pembahasan:
      "Sebagai ideologi terbuka, Pancasila memiliki tiga dimensi nilai: nilai dasar (tetap dan tidak berubah), nilai instrumental (kebijakan/UU yang dapat disesuaikan), dan nilai praksis (penerapan nyata sehari-hari). Keterbukaan terjadi pada tataran instrumental dan praksis tanpa mengubah nilai dasarnya.",
    trik: "Ideologi terbuka = Nilai Dasar TETAP + Nilai Instrumental & Praksis DINAMIS mengikuti zaman.",
    estimasiDetik: 50,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta kadang salah mengartikan 'terbuka' sebagai 'nilai dasarnya boleh diubah' (D) atau justru 'tertutup terhadap pengaruh luar' (C).",
      kenapaJawabanBenarTepat:
        "Opsi A merumuskan tepat prinsip ideologi terbuka menurut teori Moerdiono/Alfian: tetap pada nilai dasar, luwes pada instrumental dan praksis.",
      kenapaPengecohTerdekatSalah:
        "Opsi D keliru karena mengubah nilai dasar berarti mengganti ideologi Pancasila itu sendiri, bukan mengamalkan keterbukaannya.",
      trik: "Kata kunci ideologi terbuka: 'nilai dasar tetap, nilai instrumental & praksis berkembang'.",
    },
    materiId: "empat-konsensus-kebangsaan",
    babMateriId: "konsep-inti",
  },
  {
    id: "empat-konsensus-kebangsaan-05",
    subtes: "TWK",
    topik: "Empat konsensus kebangsaan",
    subtopik: "Urusan Pemerintahan Absolut dalam NKRI",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Sebuah pemerintah provinsi berencana menerbitkan Peraturan Daerah untuk menetapkan kebijakan kurs mata uang lokal khusus transaksi pariwisata daerah serta menandatangani perjanjian ekstradisi langsung dengan negara tetangga tanpa persetujuan pemerintah pusat. Menurut prinsip NKRI dan UU Nomor 23 Tahun 2014 tentang Pemerintahan Daerah, rencana tersebut tidak sah karena...",
    opsi: {
      A: "Otonomi daerah hanya berlaku bagi kabupaten/kota, sedangkan provinsi tidak memiliki kewenangan menerbitkan Perda",
      B: "Kebijakan moneter-fiskal nasional dan politik luar negeri termasuk dalam enam urusan pemerintahan absolut yang sepenuhnya menjadi kewenangan pemerintah pusat",
      C: "Pemerintah daerah hanya berwenang mengurus bidang kebudayaan dan tidak boleh mengatur sektor pariwisata",
      D: "Perjanjian ekstradisi merupakan kewenangan Dewan Perwakilan Daerah di tingkat provinsi",
      E: "Setiap peraturan daerah harus terlebih dahulu disahkan oleh Mahkamah Konstitusi sebelum berlaku",
    },
    kunciJawaban: "B",
    pembahasan:
      "Dalam negara kesatuan (NKRI) dengan otonomi seluas-luasnya, Pasal 10 ayat (1) UU No. 23 Tahun 2014 menetapkan 6 urusan pemerintahan absolut yang mutlak menjadi kewenangan pemerintah pusat: politik luar negeri, pertahanan, keamanan, yustisi, moneter & fiskal nasional, serta agama.",
    trik: "Hafal 6 urusan absolut pusat dengan akronim PO-PER-KE-YU-MO-A: Politik luar negeri, Pertahanan, Keamanan, Yustisi, Moneter-fiskal nasional, Agama.",
    estimasiDetik: 75,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Sebagian peserta mengira otonomi seluas-luasnya berarti daerah bebas membuat kebijakan ekonomi moneter atau kerja sama luar negeri sendiri.",
      kenapaJawabanBenarTepat:
        "Opsi B secara akurat menyebutkan dua dari enam urusan pemerintahan absolut pusat (moneter-fiskal nasional dan politik luar negeri) yang tidak didesentralisasikan dalam NKRI.",
      kenapaPengecohTerdekatSalah:
        "Opsi A keliru karena provinsi jelas berwenang membentuk Perda Provinsi pada urusan konkuren; yang dilanggar di sini adalah batas urusan absolut pusat.",
      trik: "Ingat 6 urusan absolut: Po-Per-Ke-Yu-Mo-A. Jika Pemda menyentuh salah satunya, pasti melampaui kewenangan!",
    },
    materiId: "empat-konsensus-kebangsaan",
    babMateriId: "kerangka-utama",
  },
  {
    id: "empat-konsensus-kebangsaan-06",
    subtes: "TWK",
    topik: "Empat konsensus kebangsaan",
    subtopik: "Hierarki Peraturan Perundang-undangan",
    tipeInteraksi: "drag-urutkan",
    kesulitan: "sulit",
    pertanyaan:
      "Urutkan lima jenis peraturan perundang-undangan berikut dari kedudukan paling tinggi hingga paling rendah berdasarkan Pasal 7 ayat (1) UU Nomor 12 Tahun 2011!",
    potongan: [
      { id: "uu4", teks: "Peraturan Presiden (Perpres)" },
      { id: "uu2", teks: "Undang-Undang / Peraturan Pemerintah Pengganti Undang-Undang (Perppu)" },
      { id: "uu5", teks: "Peraturan Daerah Provinsi" },
      { id: "uu1", teks: "Ketetapan Majelis Permusyawaratan Rakyat (Tap MPR)" },
      { id: "uu3", teks: "Peraturan Pemerintah (PP)" },
    ],
    urutanBenar: ["uu1", "uu2", "uu3", "uu4", "uu5"],
    pembahasan:
      "Menurut Pasal 7 ayat (1) UU Nomor 12 Tahun 2011, tata urutan peraturan perundang-undangan dari atas ke bawah adalah: UUD NRI 1945, Tap MPR, UU/Perppu, Peraturan Pemerintah (PP), Peraturan Presiden (Perpres), Perda Provinsi, dan Perda Kabupaten/Kota.",
    trik: "Urutan wajib hafal: UUD 1945 -> Tap MPR -> UU/Perppu -> PP -> Perpres -> Perda Prov -> Perda Kab/Kota.",
    estimasiDetik: 75,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering tertukar posisi Tap MPR (terkadang diletakkan di bawah UU) atau tertukar antara PP dan Perpres.",
      kenapaJawabanBenarTepat:
        "Sesuai Pasal 7 ayat (1) UU 12/2011, Tap MPR berada tepat di bawah UUD 1945 dan di atas UU/Perppu, lalu PP di atas Perpres, baru Perda Provinsi.",
      kenapaPengecohTerdekatSalah:
        "Menukar Perpres di atas PP keliru karena PP ditetapkan Presiden untuk menjalankan UU sebagaimana mestinya, sedangkan Perpres menjalankan perintah peraturan yang lebih tinggi atau menyelenggarakan kekuasaan pemerintahan.",
      trik: "Ingat singkatan: UUD - Tap - UU - PP - Perpres - PerdaP - PerdaK.",
    },
    materiId: "empat-konsensus-kebangsaan",
    babMateriId: "kerangka-utama",
  },
  {
    id: "empat-konsensus-kebangsaan-07",
    subtes: "TWK",
    topik: "Empat konsensus kebangsaan",
    subtopik: "Bhinneka Tunggal Ika & Kebijakan Daerah yang Inklusif",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Sebuah Rancangan Peraturan Daerah di kabupaten multietnis mengusulkan agar jam operasional pasar rakyat dan seluruh sekolah negeri wajib mengikuti kalender hari suci satu kelompok mayoritas saja, tanpa menyediakan pengaturan toleransi atau penyesuaian bagi umat beragama lain. Jika dinilai menggunakan prinsip Bhinneka Tunggal Ika dan Pasal 28I ayat (2) UUD NRI 1945, kelemahan utama rancangan tersebut adalah...",
    opsi: {
      A: "Bhinneka Tunggal Ika mewajibkan penghapusan seluruh hari libur keagamaan dari kalender nasional",
      B: "Mengabaikan prinsip kesetaraan dalam keberagaman serta berpotensi menimbulkan perlakuan diskriminatif terhadap warga yang berbeda keyakinan",
      C: "Pemerintah kabupaten tidak berwenang mengatur jam operasional pasar rakyat di wilayahnya",
      D: "Kelompok mayoritas tidak berhak menjalankan ibadah sesuai keyakinannya di ruang publik",
      E: "Sekolah negeri hanya boleh dibuka apabila seluruh siswanya berasal dari latar belakang budaya yang sama",
    },
    kunciJawaban: "B",
    pembahasan:
      "Bhinneka Tunggal Ika mengakui kemajemukan secara setara tanpa meniadakan hak kelompok mana pun. Pasal 28I ayat (2) UUD NRI 1945 menjamin setiap orang berhak bebas dari perlakuan diskriminatif atas dasar apa pun; kebijakan daerah harus inklusif dan mengakomodasi keberagaman warganya.",
    trik: "Uji setiap Perda/kebijakan dengan dua standar: apakah melindungi hak semua warga secara setara (non-diskriminatif) dan menjaga harmoni lintas kelompok?",
    estimasiDetik: 80,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta kadang mengira mayoritas selalu menentukan aturan penuh di daerah tanpa batas konstitusional HAM.",
      kenapaJawabanBenarTepat:
        "Opsi B langsung merujuk pada inti Bhinneka Tunggal Ika (persatuan yang menghormati keragaman) dan jaminan anti-diskriminasi Pasal 28I ayat (2) UUD 1945.",
      kenapaPengecohTerdekatSalah:
        "Opsi D salah karena mengkritik kebijakan yang tidak inklusif bukan berarti melarang mayoritas beribadah, melainkan memastikan hak minoritas juga dihormati secara proporsional.",
      trik: "Demokrasi konstitusional Pancasila bukan tirani mayoritas, melainkan perlindungan setara bagi seluruh warga negara.",
    },
    materiId: "empat-konsensus-kebangsaan",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "empat-konsensus-kebangsaan-08",
    subtes: "TWK",
    topik: "Empat konsensus kebangsaan",
    subtopik: "Perbandingan Pasal 28J Ayat (2) & Kebebasan Berpendapat",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Seorang warga mengunggah ujaran kebencian berbasis SARA yang mengajak perusakan rumah ibadah di media sosial, lalu berdalih tindakannya dilindungi kebebasan berpendapat dalam Pasal 28E ayat (3) UUD NRI 1945. Argumen konstitusional yang paling tepat untuk meluruskan dalih tersebut adalah...",
    opsi: {
      A: "Pasal 28E ayat (3) hanya berlaku bagi warga negara yang menyampaikan pendapat secara lisan di gedung parlemen",
      B: "Berdasarkan Pasal 28J ayat (1) dan (2) UUD NRI 1945, pelaksanaan HAM wajib menghormati hak asasi orang lain dan tunduk pada pembatasan undang-undang demi ketertiban umum serta nilai-nilai agama dan moral",
      C: "Kebebasan berpendapat di Indonesia telah dicabut sejak disahkannya undang-undang tentang transaksi elektronik",
      D: "Hak asasi manusia dalam UUD NRI 1945 sepenuhnya bersifat mutlak tanpa pembatasan apa pun sehingga tidak dapat ditindak",
      E: "Pasal 28E ayat (3) hanya melindungi kebebasan berkumpul, bukan kebebasan mengeluarkan pendapat",
    },
    kunciJawaban: "B",
    pembahasan:
      "Pasal 28E ayat (3) menjamin kebebasan berpendapat, namun harus dibaca satu kesatuan dengan Pasal 28J ayat (1) dan (2) UUD NRI 1945. Kebebasan seseorang dibatasi oleh penghormatan terhadap hak orang lain, keamanan, ketertiban umum, dan ketentuan undang-undang—sehingga hasutan kekerasan berbasis SARA tidak dilindungi konstitusi.",
    trik: "Pasangan pasal klasik UUD 1945: kebebasan (Pasal 28E) selalu dibingkai oleh kewajiban & pembatasan konstitusional (Pasal 28J).",
    estimasiDetik: 85,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Sebagian peserta hanya hafal Pasal 28E tentang kebebasan, tetapi lupa pasal penyeimbangnya yaitu Pasal 28J.",
      kenapaJawabanBenarTepat:
        "Opsi B mengutip substansi Pasal 28J ayat (1)-(2) secara akurat: kebebasan dibatasi hak orang lain dan ketertiban umum yang ditetapkan undang-undang.",
      kenapaPengecohTerdekatSalah:
        "Opsi D keliru karena hanya hak tertentu dalam Pasal 28I ayat (1) yang bersifat non-derogable (tidak dapat dikurangi dalam keadaan apa pun), sedangkan kebebasan berekspresi dapat dibatasi secara sah menurut Pasal 28J ayat (2).",
      trik: "Ingat: 28I ayat (1) = hak tidak dapat dikurangi (hak hidup, tidak disiksa, beragama, dll); 28J ayat (2) = batas pelaksanaan HAM.",
    },
    materiId: "empat-konsensus-kebangsaan",
    babMateriId: "strategi-analisis",
  },
  {
    id: "empat-konsensus-kebangsaan-09",
    subtes: "TWK",
    topik: "Empat konsensus kebangsaan",
    subtopik: "Hubungan Pembukaan UUD 1945, Pokok Pikiran, dan Kebijakan Publik",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan:
      "Pemerintah daerah menghadapi dilema anggaran: dana terbatas hanya cukup untuk membiayai salah satu dari dua proyek besar tahun ini—(1) membangun gedung kantor bupati baru yang megah demi prestise daerah, atau (2) memperluas jaringan air bersih dan rehabilitasi 15 SD negeri rusak di kecamatan terpencil. Jika dianalisis melalui keterkaitan antara Pokok Pikiran Pembukaan UUD NRI 1945 dan pasal batang tubuhnya, pilihan proyek (2) lebih sejalan dengan amanat konstitusi karena...",
    opsi: {
      A: "Pokok Pikiran Pertama tentang persatuan melarang pemerintah daerah membangun fasilitas perkantoran baru dalam kondisi apa pun",
      B: "Mewujudkan Pokok Pikiran Kedua tentang keadilan sosial sekaligus menjalankan tujuan negara dalam alinea ke-4 Pembukaan ('memajukan kesejahteraan umum dan mencerdaskan kehidupan bangsa') serta mandat Pasal 31 dan Pasal 33 ayat (3) UUD NRI 1945",
      C: "Pokok Pikiran Ketiga tentang kedaulatan rakyat mengharuskan seluruh proyek APBD diputuskan melalui referendum warga kabupaten",
      D: "Pasal 31 UUD NRI 1945 mewajibkan 100% APBD dialokasikan khusus untuk pembangunan gedung sekolah dasar",
      E: "Pembangunan infrastruktur air bersih merupakan kewenangan eksklusif pemerintah pusat sehingga daerah cukup menyalurkan dana hibah",
    },
    kunciJawaban: "B",
    pembahasan:
      "Rehabilitasi SD negeri rusak dan perluasan air bersih secara langsung menerjemahkan Pokok Pikiran Kedua Pembukaan UUD 1945 (keadilan sosial), tujuan negara alinea ke-4 (kesejahteraan umum dan mencerdaskan kehidupan bangsa), mandat pendidikan Pasal 31 (minimal 20% anggaran), serta penguasaan sumber daya air untuk kemakmuran rakyat (Pasal 33 ayat 3).",
    trik: "HOTS konstitusi sering menautkan 3 lapis sekaligus: Pokok Pikiran Pembukaan -> Alinea ke-4 -> Pasal batang tubuh (Pasal 31 pendidikan, Pasal 33/34 kesejahteraan).",
    estimasiDetik: 100,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta yang kurang hafal urutan 4 Pokok Pikiran Pembukaan UUD 1945 (1: Persatuan, 2: Keadilan Sosial, 3: Kedaulatan Rakyat, 4: Ketuhanan & Kemanusiaan) mudah tertukar.",
      kenapaJawabanBenarTepat:
        "Opsi B tepat di semua rujukan: Pokok Pikiran Kedua (keadilan sosial), alinea ke-4, Pasal 31 (pendidikan), dan Pasal 33 ayat (3) (sumber daya alam/air untuk kemakmuran rakyat).",
      kenapaPengecohTerdekatSalah:
        "Opsi D salah pada angka konstitusional: Pasal 31 ayat (4) memprioritaskan anggaran pendidikan sekurang-kurangnya 20% dari APBN/APBD, bukan 100%.",
      trik: "Hafal urutan Pokok Pikiran Pembukaan UUD 1945: 1 = Sila 3 (Persatuan), 2 = Sila 5 (Keadilan Sosial), 3 = Sila 4 (Kedaulatan Rakyat), 4 = Sila 1 & 2 (Ketuhanan + Kemanusiaan).",
    },
    materiId: "empat-konsensus-kebangsaan",
    babMateriId: "strategi-analisis",
  },
  {
    id: "empat-konsensus-kebangsaan-10",
    subtes: "TWK",
    topik: "Empat konsensus kebangsaan",
    subtopik: "Check and Balances dalam Sistem Presidensial UUD 1945",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan:
      "Dalam sebuah diskusi kebijakan publik, seorang narasumber mengusulkan agar Presiden dapat membekukan DPR apabila rancangan APBN yang diajukan pemerintah ditolak DPR, dengan alasan agar pembangunan tidak terhambat. Berdasarkan sistem presidensial dan mekanisme checks and balances dalam UUD NRI Tahun 1945 pasca-amandemen, analisis konstitusional yang paling tepat terhadap usulan tersebut adalah...",
    opsi: {
      A: "Usulan tersebut sah karena Pasal 4 ayat (1) menempatkan Presiden sebagai pemegang kekuasaan pemerintahan tertinggi yang dapat mengambil alih fungsi legislatif",
      B: "Usulan tersebut bertentangan dengan Pasal 7C UUD NRI 1945 yang melarang Presiden membekukan dan/atau membubarkan DPR; jika RAPBN ditolak DPR, Pasal 23 ayat (3) mengatur bahwa pemerintah menjalankan APBN tahun yang lalu",
      C: "Usulan tersebut dapat dijalankan asalkan Presiden memperoleh persetujuan tertulis dari Mahkamah Agung terlebih dahulu",
      D: "Usulan tersebut tidak diperlukan karena DPR memang tidak memiliki kewenangan membahas ataupun menolak RAPBN",
      E: "Usulan tersebut sah jika disetujui oleh MPR melalui ketetapan darurat yang menghapus fungsi anggaran DPR",
    },
    kunciJawaban: "B",
    pembahasan:
      "UUD NRI 1945 pasca-amandemen mengunci stabilitas sistem presidensial lewat dua pasal penting: Pasal 7C menegaskan Presiden tidak dapat membekukan dan/atau membubarkan DPR, sedangkan Pasal 23 ayat (3) memberi jalan keluar konstitusional bila DPR tidak menyetujui RAPBN—yakni pemerintah menjalankan APBN tahun sebelumnya.",
    trik: "Ingat dua pasal penyelamat kebuntuan eksekutif-legislatif: Pasal 7C (Presiden tidak bisa bubarkan DPR) dan Pasal 23 ayat (3) (RAPBN ditolak -> pakai APBN tahun lalu).",
    estimasiDetik: 105,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta yang hanya ingat peristiwa sejarah (Dekrit Presiden 1959 atau konflik 2001) kadang lupa bahwa UUD 1945 hasil amandemen telah menutup celah pembubaran DPR lewat Pasal 7C.",
      kenapaJawabanBenarTepat:
        "Opsi B tidak hanya menolak usulan yang inkonstitusional dengan dasar Pasal 7C, tetapi juga menunjukkan solusi konstitusional yang sudah disediakan Pasal 23 ayat (3).",
      kenapaPengecohTerdekatSalah:
        "Opsi A keliru karena meskipun Presiden memegang kekuasaan pemerintahan (Pasal 4 ayat 1), kedudukan Presiden dan DPR sejajar dalam prinsip checks and balances sehingga tidak saling membubarkan.",
      trik: "Dalam sistem presidensial Indonesia pasca-amandemen: Presiden tidak bisa bubarkan DPR (Pasal 7C), dan DPR juga tidak bisa sembarang menjatuhkan Presiden karena beda kebijakan politik (harus lewat mekanisme impeachment Pasal 7A-7B via MK).",
    },
    materiId: "empat-konsensus-kebangsaan",
    babMateriId: "strategi-analisis",
  },

  // =========================================================================
  // TOPIK 5: BAHASA INDONESIA (10 SOAL: 7 PG, 3 NON-PG | 1M, 3S, 4Su, 2HOTS)
  // =========================================================================
  {
    id: "bahasa-indonesia-01",
    subtes: "TWK",
    topik: "Bahasa Indonesia",
    subtopik: "Kata Baku KBBI dalam Naskah Dinas",
    tipeInteraksi: "isian-ketik",
    kesulitan: "mudah",
    pertanyaan:
      "Perhatikan kalimat dalam nota dinas berikut:\n\"Tim mitigasi telah memetakan resiko gangguan jaringan selama masa pendaftaran seleksi nasional.\"\n\nKetik bentuk baku sesuai KBBI untuk menggantikan kata yang tidak baku pada kalimat tersebut (satu kata saja):",
    jawabanDiterima: ["risiko", "Risiko"],
    jenisKeyboard: "teks",
    placeholder: "Ketik satu kata baku...",
    pembahasan:
      "Bentuk baku yang tercatat dalam KBBI adalah 'risiko' (dengan huruf 'i' pada suku kata pertama), bukan 'resiko'. Kata ini diserap dari bahasa Belanda 'risico' sehingga vokal awalnya tetap dipertahankan sebagai 'i'.",
    trik: "Ingat asal serapan Belanda 'risico' -> tetap huruf 'i' di awal: RISIKO (sama polanya dengan sistem, bukan sistim).",
    estimasiDetik: 30,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Dalam percakapan sehari-hari dan media sosial, bentuk 'resiko' sangat sering dipakai sehingga telinga terasa terbiasa dengan bentuk tidak bakunya.",
      kenapaJawabanBenarTepat:
        "KBBI menetapkan 'risiko' sebagai lema baku untuk arti akibat yang kurang menyenangkan dari suatu perbuatan atau tindakan.",
      kenapaPengecohTerdekatSalah:
        "Menulis 'resiko' atau menambahkan imbuhan yang tidak diminta tidak sesuai karena soal meminta satu kata baku pengganti 'resiko'.",
      trik: "Hafalkan pasangan rawan naskah dinas: risiko (bukan resiko), apotek (bukan apotik), praktik (bukan praktek), analisis (bukan analisa).",
    },
    materiId: "bahasa-indonesia",
    babMateriId: "konsep-inti",
  },
  {
    id: "bahasa-indonesia-02",
    subtes: "TWK",
    topik: "Bahasa Indonesia",
    subtopik: "Pemakaian Huruf Kapital (EYD Edisi V)",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Manakah kalimat berikut yang seluruh pemakaian huruf kapitalnya sesuai dengan Ejaan Yang Disempurnakan (EYD) Edisi V?",
    opsi: {
      A: "Rapat koordinasi tersebut dipimpin langsung oleh Gubernur Jawa Tengah dan dihadiri oleh para Bupati se-Jawa Tengah.",
      B: "Dalam pameran UMKM di Kabupaten Banyumas, stan koperasi desa menyajikan gula jawa dan kopi gayo asli.",
      C: "Peserta pelatihan diwajibkan menguasai Bahasa Indonesia dan Bahasa Inggris secara aktif.",
      D: "Kepala Puskesmas itu baru saja kembali dari tugas belajar di pulau Kalimantan selama dua Tahun.",
      E: "Surat edaran Menteri Kesehatan tersebut berlaku mulai Hari Senin di seluruh Rumah Sakit daerah.",
    },
    kunciJawaban: "B",
    pembahasan:
      "Sesuai EYD V, nama geografi yang digunakan sebagai nama jenis (seperti 'gula jawa' dan 'kopi gayo' apabila merujuk jenis/varietas, serta nama wilayah 'Kabupaten Banyumas' yang diikuti nama diri) ditulis tepat pada opsi B. Pada opsi lain terdapat kesalahan kapitalisasi pada jabatan tanpa nama ('para Bupati'), kata 'Bahasa', 'pulau Kalimantan', 'Tahun', dan 'Hari/Rumah Sakit'.",
    trik: "Cek 4 jebakan kapital EYD V: (1) kata 'bahasa' selalu kecil (bahasa Indonesia), (2) kata 'hari/bulan/tahun' kecil (hari Senin), (3) jabatan tanpa nama orang/wilayah kecil (para bupati), (4) nama jenis kecil (gula jawa).",
    estimasiDetik: 55,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Banyak peserta mengira 'Bahasa Indonesia' dan 'para Bupati' harus ditulis dengan huruf kapital pada semua unsurnya.",
      kenapaJawabanBenarTepat:
        "Opsi B tepat seluruhnya: 'Kabupaten Banyumas' kapital karena diikuti nama geografi spesifik, sedangkan 'gula jawa' dan 'kopi gayo' huruf kecil karena menyatakan jenis produk.",
      kenapaPengecohTerdekatSalah:
        "Opsi A hampir benar pada 'Gubernur Jawa Tengah', tetapi salah pada 'para Bupati' karena kata 'bupati' tidak diikuti nama orang atau nama daerah.",
      trik: "Periksa kata-kata kecil yang sering diam-diam dikapitalkan: 'bahasa', 'hari', 'para bupati', 'rumah sakit' (tanpa nama diri).",
    },
    materiId: "bahasa-indonesia",
    babMateriId: "kerangka-utama",
  },
  {
    id: "bahasa-indonesia-03",
    subtes: "TWK",
    topik: "Bahasa Indonesia",
    subtopik: "Menyusun Kalimat Efektif Layanan Publik",
    tipeInteraksi: "drag-susun",
    modeSusun: "kalimat",
    kesulitan: "sedang",
    pertanyaan:
      "Susunlah potongan frasa berikut menjadi satu kalimat efektif dan baku berpola S-P-O-K untuk pengumuman layanan publik!",
    potonganSusun: [
      { id: "k3", teks: "pendaftaran antrean layanan kependudukan" },
      { id: "k1", teks: "Dinas Kependudukan dan Pencatatan Sipil" },
      { id: "k4", teks: "melalui aplikasi daring mulai 1 Juli 2026." },
      { id: "k2", teks: "membuka" },
    ],
    susunanBenar: ["k1", "k2", "k3", "k4"],
    pembahasan:
      "Susunan kalimat efektif berpola S-P-O-K yang utuh adalah: 'Dinas Kependudukan dan Pencatatan Sipil (S) membuka (P) pendaftaran antrean layanan kependudukan (O) melalui aplikasi daring mulai 1 Juli 2026 (K).'",
    trik: "Cari Subjek (pelaku/instansi) -> Predikat (kata kerja aktif 'membuka') -> Objek (yang dibuka) -> Keterangan (cara & waktu).",
    estimasiDetik: 45,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta kadang meletakkan objek atau keterangan di awal sehingga kalimat kehilangan alur S-P-O-K yang diminta.",
      kenapaJawabanBenarTepat:
        "Urutan k1 -> k2 -> k3 -> k4 membentuk kalimat aktif transitif yang lugas, jelas subjek-predikatnya, dan bebas pleonasme.",
      kenapaPengecohTerdekatSalah:
        "Menukar posisi k3 dan k4 membuat keterangan cara memisahkan predikat dari objeknya, yang melanggar kaidah kalimat efektif (predikat dan objek tidak boleh disisipi keterangan).",
      trik: "Ingat aturan emas kalimat aktif: Predikat (kata kerja me-) dan Objek harus menempel langsung tanpa disela kata lain.",
    },
    materiId: "bahasa-indonesia",
    babMateriId: "konsep-inti",
  },
  {
    id: "bahasa-indonesia-04",
    subtes: "TWK",
    topik: "Bahasa Indonesia",
    subtopik: "Kesejajaran (Paralelisme) & Kehematan Kalimat",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Perhatikan kalimat berikut:\n\"Tahapan digitalisasi arsip kelurahan meliputi pemindaian dokumen, pengelompokan berkas, serta mengunggah data ke server daerah.\"\n\nPerbaikan yang paling tepat agar kalimat tersebut memenuhi syarat kesejajaran bentuk (paralelisme) kalimat efektif adalah...",
    opsi: {
      A: "Mengganti kata 'pemindaian' menjadi 'memindai' tanpa mengubah kata lainnya",
      B: "Mengganti kata 'mengunggah' menjadi 'pengunggahan' agar sejajar dengan 'pemindaian' dan 'pengelompokan'",
      C: "Menambahkan kata 'yaitu' sebelum kata 'pemindaian' dan menghapus kata 'serta'",
      D: "Mengubah kata 'meliputi' menjadi 'terdiri dari berbagai macam'",
      E: "Menghapus tanda koma sebelum kata 'serta' agar kalimat lebih ringkas",
    },
    kunciJawaban: "B",
    pembahasan:
      "Kalimat tersebut memuat rincian berimbuhan nomina 'pe-...-an' ('pemindaian', 'pengelompokan'), tetapi unsur ketiga tiba-tiba memakai verba 'mengunggah'. Mengubah 'mengunggah' menjadi 'pengunggahan' membuat ketiga unsur rincian sejajar secara morfologis.",
    trik: "Dalam perincian, cek imbuhan tiap unsur: pe-...-an harus sejajar dengan pe-...-an; me- harus sejajar dengan me-.",
    estimasiDetik: 50,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta yang membaca cepat sering merasa kalimat asalnya sudah terdengar wajar sehingga tidak melihat ketidaksamaan imbuhan.",
      kenapaJawabanBenarTepat:
        "Opsi B menyamakan bentuk ketiga rincian menjadi nomina berimbuhan 'pe-...-an': pemindaian, pengelompokan, dan pengunggahan.",
      kenapaPengecohTerdekatSalah:
        "Opsi E justru salah secara EYD V karena dalam perincian tiga unsur atau lebih, tanda koma sebelum konjungsi 'dan'/'serta' (koma serial) wajib dipakai.",
      trik: "Setiap melihat rincian A, B, dan C pada soal kalimat efektif, langsung periksa apakah awalan/akhiran A, B, dan C sudah seragam!",
    },
    materiId: "bahasa-indonesia",
    babMateriId: "kerangka-utama",
  },
  {
    id: "bahasa-indonesia-05",
    subtes: "TWK",
    topik: "Bahasa Indonesia",
    subtopik: "Penggunaan Tanda Koma pada Konjungsi (EYD V)",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Manakah kalimat berikut yang penggunaan tanda bacanya paling tepat sesuai kaidah EYD Edisi V?",
    opsi: {
      A: "Anggaran pemeliharaan gedung sudah disetujui, namun proses lelang belum dapat dimulai karena dokumen teknis belum lengkap.",
      B: "Anggaran pemeliharaan gedung sudah disetujui; namun, proses lelang belum dapat dimulai karena dokumen teknis belum lengkap.",
      C: "Anggaran pemeliharaan gedung sudah disetujui, sedangkan proses lelang belum dapat dimulai karena dokumen teknis belum lengkap.",
      D: "Walaupun anggaran pemeliharaan gedung sudah disetujui proses lelang belum dapat dimulai, karena dokumen teknis belum lengkap.",
      E: "Proses lelang belum dapat dimulai, karena dokumen teknis belum lengkap, melainkan anggarannya sudah disetujui.",
    },
    kunciJawaban: "C",
    pembahasan:
      "Menurut EYD V, konjungsi intrakalimat seperti 'sedangkan', 'melainkan', dan 'tetapi' didahului tanda koma (opsi C tepat). Sebaliknya, 'namun' adalah konjungsi antarkalimat sehingga harus diawali titik (bukan koma atau titik koma) lalu diikuti koma; dan anak kalimat di awal ('Walaupun...') wajib diikuti koma sebelum induk kalimat.",
    trik: "Bedakan konjungsi intrakalimat vs antarkalimat: '..., sedangkan/tetapi/melainkan ...' (pakai koma di depan); '. Namun, ...' / '. Oleh karena itu, ...' (awal kalimat baru, koma di belakang).",
    estimasiDetik: 75,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan paling umum di kalangan penulis Indonesia adalah memakai ', namun' di tengah kalimat, padahal 'namun' merupakan konjungsi antarkalimat.",
      kenapaJawabanBenarTepat:
        "Opsi C menggunakan konjungsi intrakalimat 'sedangkan' yang didahului tanda koma secara tepat dan tidak menambahkan koma yang salah sebelum 'karena'.",
      kenapaPengecohTerdekatSalah:
        "Opsi A sangat sering dipilih karena lazim muncul di berita nonformal, tetapi menurut EYD V 'namun' tidak dipakai sebagai penghubung intrakalimat; jika di tengah kalimat, gunakan 'tetapi'.",
      trik: "Ingat rumus singkat: ', tetapi' (tengah kalimat) vs '. Namun,' (awal kalimat baru).",
    },
    materiId: "bahasa-indonesia",
    babMateriId: "kerangka-utama",
  },
  {
    id: "bahasa-indonesia-06",
    subtes: "TWK",
    topik: "Bahasa Indonesia",
    subtopik: "Peluluhan Fonem K-T-S-P pada Awalan meN-",
    tipeInteraksi: "isian-ketik",
    kesulitan: "sulit",
    pertanyaan:
      "Perhatikan kalimat berikut:\n\"Keterlambatan distribusi logistik dikhawatirkan akan (pengaruh + me-...-i) stabilitas harga pangan di daerah kepulauan.\"\n\nKetik bentuk kata berimbuhan yang baku sesuai kaidah peluluhan bahasa Indonesia (satu kata saja):",
    jawabanDiterima: ["memengaruhi", "Memengaruhi"],
    jenisKeyboard: "teks",
    placeholder: "Ketik satu kata baku...",
    pembahasan:
      "Kata dasar 'pengaruh' berawalan fonem 'p' yang diikuti vokal 'e'. Sesuai kaidah peluluhan K-T-S-P pada awalan meN-, fonem 'p' tersebut luluh sehingga bentuk bakunya adalah 'memengaruhi', bukan 'mempengaruhi'.",
    trik: "Aturan K-T-S-P: jika kata dasar berawalan k, t, s, atau p diikuti huruf VOKAL, maka huruf awalnya LULUH saat diberi awalan me- (pengaruh -> memengaruhi, ubah -> mengubah, pesona -> memesona).",
    estimasiDetik: 70,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Bentuk 'mempengaruhi' sangat populer dalam pemakaian sehari-hari sehingga banyak peserta mengiranya baku.",
      kenapaJawabanBenarTepat:
        "Kata dasar 'pengaruh' bukan gugus konsonan (huruf keduanya vokal 'e'), sehingga berdasarkan kaidah morfofonemik EYD/KBBI huruf 'p' wajib luluh menjadi 'memengaruhi'.",
      kenapaPengecohTerdekatSalah:
        "Menulis 'mempengaruhi' tidak luluh; pengecualian tidak luluh hanya berlaku pada gugus konsonan (seperti 'proses' -> 'memproses', 'kritik' -> 'mengkritik') atau kata khusus 'punya' -> 'mempunyai'.",
      trik: "Cek huruf ke-2 kata dasar: vokal (p-e-ngaruh) = LULUH (memengaruhi); konsonan (p-r-oses) = TIDAK LULUH (memproses).",
    },
    materiId: "bahasa-indonesia",
    babMateriId: "konsep-inti",
  },
  {
    id: "bahasa-indonesia-07",
    subtes: "TWK",
    topik: "Bahasa Indonesia",
    subtopik: "Kalimat Tidak Bersubjek akibat Preposisi",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Perhatikan kalimat dalam draf surat edaran dinas berikut:\n\"Bagi seluruh pegawai yang belum memperbarui data kepegawaian pada portal SIMPEG wajib melengkapi berkas paling lambat hari Jumat.\"\n\nKalimat tersebut tidak efektif karena...",
    opsi: {
      A: "Menggunakan kata 'wajib' yang dianggap terlalu tegas dalam surat dinas",
      B: "Tidak memiliki subjek karena keberadaan kata depan 'Bagi' di awal kalimat mengubah fungsi subjek menjadi keterangan",
      C: "Tidak memiliki objek karena kata 'berkas' bukan merupakan nomina",
      D: "Menggunakan frasa 'paling lambat' yang merupakan bentuk pleonasme",
      E: "Kata 'Jumat' seharusnya ditulis menggunakan tanda apostrof menjadi 'Jum'at'",
    },
    kunciJawaban: "B",
    pembahasan:
      "Meletakkan preposisi ('bagi', 'untuk', 'dalam', 'kepada', 'di') tepat di depan unsur yang seharusnya menjadi subjek membuat frasa tersebut berubah menjadi keterangan, sehingga kalimat kehilangan subjek. Perbaikannya adalah menghapus kata 'Bagi' menjadi: 'Seluruh pegawai yang belum memperbarui data... wajib melengkapi berkas...'",
    trik: "Jebakan klasik surat dinas: 'Bagi/Kepada/Dalam ... wajib/membahas ...' -> jika tidak ada koma dan subjek baru setelahnya, berarti kalimat itu KEHILANGAN SUBJEK!",
    estimasiDetik: 75,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Sebagian peserta terkecoh oleh ejaan 'Jumat' (mengira baku dengan apostrof) atau mengira kalimat panjang pasti sudah memiliki subjek.",
      kenapaJawabanBenarTepat:
        "Opsi B mendiagnosis cacat sintaksis utamanya secara tepat: preposisi 'Bagi' merusak fungsi subjek sehingga kalimat hanya berpola K-P-O-K.",
      kenapaPengecohTerdekatSalah:
        "Opsi E salah karena bentuk baku KBBI memang 'Jumat' (tanpa tanda apostrof).",
      trik: "Uji kalimat dengan pertanyaan 'Siapa/Apa yang + Predikat?'; jika jawabannya diawali 'bagi/dalam/untuk', hapus preposisinya agar subjek muncul.",
    },
    materiId: "bahasa-indonesia",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "bahasa-indonesia-08",
    subtes: "TWK",
    topik: "Bahasa Indonesia",
    subtopik: "Gagasan Utama Paragraf Laporan Kebijakan",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Bacalah paragraf kutipan laporan evaluasi berikut:\n\"Integrasi layanan aduan warga ke dalam satu kanal terpadu di tiga kabupaten percontohan berhasil memangkas waktu tindak lanjut dari rata-rata 11 hari menjadi 3 hari kerja. Selain mempercepat respons, sistem satu pintu tersebut memudahkan inspektorat memantau unit kerja yang kinerjanya melambat. Tingkat kepuasan warga terhadap transparansi penanganan keluhan pun meningkat sebesar 28 persen dalam enam bulan terakhir. Meskipun demikian, keberhasilan ini masih bergantung pada ketersediaan jaringan internet di kecamatan pedalaman yang belum merata.\"\n\nGagasan utama paragraf tersebut adalah...",
    opsi: {
      A: "Ketersediaan jaringan internet di kecamatan pedalaman belum merata sehingga menghambat layanan publik",
      B: "Tingkat kepuasan warga terhadap transparansi keluhan meningkat sebesar 28 persen dalam enam bulan",
      C: "Integrasi layanan aduan warga ke dalam satu kanal terpadu meningkatkan kecepatan dan kinerja tindak lanjut aduan",
      D: "Inspektorat daerah kesulitan memantau unit kerja yang kinerjanya melambat tanpa sistem daring",
      E: "Tiga kabupaten percontohan membutuhkan anggaran tambahan untuk membangun menara telekomunikasi",
    },
    kunciJawaban: "C",
    pembahasan:
      "Paragraf tersebut berpola deduktif dengan kalimat utama di awal paragraf mengenai dampak positif integrasi layanan aduan satu kanal terpadu. Kalimat kedua dan ketiga merinci manfaat tambahan, sedangkan kalimat terakhir memberikan catatan kendala pendukung (bukan gagasan utama keseluruhan paragraf).",
    trik: "Tentukan pola paragraf (deduktif/induktif): kalimat pertama memuat ide payung yang dijelaskan oleh kalimat-kalimat berikutnya -> itulah gagasan utamanya.",
    estimasiDetik: 85,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kalimat terakhir yang diawali 'Meskipun demikian' sering mengecoh peserta sehingga mengira paragraf tersebut berpola induktif.",
      kenapaJawabanBenarTepat:
        "Opsi C merangkum inti kalimat utama pada awal paragraf yang menaungi seluruh rincian dampak positif (waktu turun, pemantauan mudah, kepuasan naik).",
      kenapaPengecohTerdekatSalah:
        "Opsi A hanya mengambil satu kalimat penutup berupa catatan kendala, bukan gagasan utama yang menyatukan keseluruhan paragraf.",
      trik: "Jangan terkecoh konjungsi penutup ('Meskipun demikian') yang hanya berisi catatan tambahan; cek ide mana yang paling banyak dijelaskan oleh kalimat lain.",
    },
    materiId: "bahasa-indonesia",
    babMateriId: "strategi-analisis",
  },
  {
    id: "bahasa-indonesia-09",
    subtes: "TWK",
    topik: "Bahasa Indonesia",
    subtopik: "Penyuntingan Menyeluruh Naskah Surat Dinas",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan:
      "Perhatikan potongan draf undangan rapat dinas berikut:\n\"Kepada Yth. Kepala Bidang Perencanaan\ndi Tempat\n\nDengan hormat, mengharap kehadiran Bapak/Ibu pada rapat koordinasi yang akan dilaksanakan besok pada:\nHari/Tanggal : Kamis, 14 Mei 2026\nJam : 09:00 WIB s/d selesai\nTempat : Aula Lantai 2 Kantor Dinas\nDemikian atas perhatiannya kami ucapkan banyak terima kasih.\"\n\nManakah paket penyuntingan yang paling tepat dan sesuai kaidah tata naskah dinas serta EYD Edisi V?",
    opsi: {
      A: "Mempertahankan 'Kepada Yth.', mengganti '09:00' menjadi '09.00', dan mengganti 'perhatiannya' menjadi 'perhatian Anda sekalian'",
      B: "Menghapus 'Kepada' sehingga cukup 'Yth.', mengganti 'Jam : 09:00 WIB s/d selesai' menjadi 'pukul : 09.00 WIB s.d. selesai' (dengan huruf awal perincian kecil), serta mengubah 'atas perhatiannya' menjadi 'atas perhatian Bapak/Ibu'",
      C: "Mengganti 'di Tempat' menjadi 'ditempat', mempertahankan 's/d', dan mengganti 'kami' menjadi 'saya'",
      D: "Mengubah 'Kamis, 14 Mei 2026' menjadi 'Kamis, 14-05-2026' dan menambahkan 'para' sebelum 'Bapak/Ibu'",
      E: "Menghapus salam pembuka 'Dengan hormat,' dan mengganti 'terima kasih' menjadi 'terimakasih'",
    },
    kunciJawaban: "B",
    pembahasan:
      "Dalam tata naskah dinas dan EYD V: (1) alamat surat cukup 'Yth.' tanpa 'Kepada' agar tidak mubazir; (2) tanda pemisah jam-menit memakai titik ('09.00', bukan titik dua) dan sebutan waktu menggunakan 'pukul' bukan 'jam', dengan singkatan 's.d.' bukan 's/d'; (3) perincian yang melanjutkan kalimat diawali huruf kecil; dan (4) penutup surat resmi menggunakan sapaan konsisten 'atas perhatian Bapak/Ibu', bukan '-nya'.",
    trik: "Checklist cepat sunting surat dinas: hapus 'Kepada' sebelum 'Yth.'; 'pukul 09.00' (pakai titik, bukan 'Jam 09:00'); 's.d.' (bukan 's/d'); 'atas perhatian Bapak/Ibu' (bukan '-nya').",
    estimasiDetik: 100,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Karena beberapa kesalahan sekaligus muncul dalam satu kutipan, peserta sering hanya memperbaiki 1-2 kesalahan lalu memilih opsi yang masih menyisakan kesalahan lain.",
      kenapaJawabanBenarTepat:
        "Opsi B memperbaiki keempat kelompok kesalahan krusial sekaligus secara presisi sesuai EYD V dan Pedoman Tata Naskah Dinas.",
      kenapaPengecohTerdekatSalah:
        "Opsi C dan E masing-masing menyisipkan kesalahan ejaan fatal ('ditempat' harus dipisah karena kata depan tempat, 'terimakasih' harus dipisah menjadi 'terima kasih').",
      trik: "Dalam soal penyuntingan paket, temukan SATU saja perbaikan yang salah pada sebuah opsi untuk langsung mengeliminasinya!",
    },
    materiId: "bahasa-indonesia",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "bahasa-indonesia-10",
    subtes: "TWK",
    topik: "Bahasa Indonesia",
    subtopik: "Simpulan Logis & Koherensi Teks Kebijakan Publik",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan:
      "Bacalah kutipan naskah kajian kebijakan berikut secara saksama:\n\"Survei di 12 kota menengah menunjukkan bahwa pembangunan jalur sepeda sepanjang 140 kilometer hanya meningkatkan porsi komuter pesepeda sebesar 1,8 persen dalam dua tahun. Peneliti menemukan bahwa 67 persen responden sebenarnya berminat bersepeda ke kantor, tetapi mengurungkan niat karena jalur sepeda terputus di persimpangan besar, minim peneduh, serta tidak terhubung dengan halte angkutan umum. Sebaliknya, di dua kota yang mengintegrasikan jalur sepeda dengan parkir aman di stasiun dan jalur pejalan kaki teduh, jumlah pengguna sepeda harian naik hampir tiga kali lipat.\"\n\nSimpulan yang paling tepat, objektif, dan tidak melampaui isi teks tersebut adalah...",
    opsi: {
      A: "Masyarakat Indonesia di kota menengah pada dasarnya tidak menyukai aktivitas bersepeda sehingga pembangunan jalur sepeda sebaiknya dihentikan",
      B: "Pembangunan panjang jalur sepeda saja belum cukup mendorong minat bersepeda tanpa dukungan konektivitas yang aman, fasilitas peneduh, dan integrasi dengan angkutan umum",
      C: "Seluruh kota di Indonesia pasti mengalami kenaikan pengguna sepeda hingga tiga kali lipat apabila membangun halte angkutan umum baru",
      D: "Hanya faktor ketiadaan pohon peneduh yang menyebabkan warga enggan memanfaatkan jalur sepeda sepanjang 140 kilometer",
      E: "Pemerintah pusat telah gagal total dalam merancang transportasi ramah lingkungan di seluruh wilayah Indonesia",
    },
    kunciJawaban: "B",
    pembahasan:
      "Teks membandingkan dua kondisi: sekadar membangun jalur panjang (140 km) yang terputus dan minim fasilitas hanya menaikkan pengguna 1,8%, padahal minat warga tinggi (67%); sedangkan integrasi dengan angkutan umum, parkir aman, dan kenyamanan menaikkan pengguna hampir tiga kali lipat. Opsi B merangkum hubungan sebab-akibat tersebut secara tepat tanpa overgeneralisasi.",
    trik: "Simpulan HOTS yang benar selalu: (1) merangkum seluruh bagian teks (bukan satu kalimat saja), (2) tidak menambah klaim ekstrem ('seluruh', 'pasti', 'gagal total', 'hanya').",
    estimasiDetik: 105,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta kadang memilih opsi C karena melihat angka 'tiga kali lipat' pada kalimat terakhir, tanpa menyadari kata 'seluruh kota' dan 'pasti' adalah overgeneralisasi.",
      kenapaJawabanBenarTepat:
        "Opsi B menyintesiskan fakta pada kalimat 1, 2, dan 3 secara proporsional: panjang jalur bukan satu-satunya faktor, melainkan konektivitas, keamanan, kenyamanan, dan integrasi transit.",
      kenapaPengecohTerdekatSalah:
        "Opsi D salah karena menyederhanakan penyebab menjadi 'hanya faktor ketiadaan peneduh', padahal teks juga menyebut jalur terputus di persimpangan dan tidak terhubung halte.",
      trik: "Coret semua opsi simpulan yang memuat kata ekstrem ('seluruh', 'pasti', 'hanya', 'gagal total') apabila teks hanya membahas sampel tertentu.",
    },
    materiId: "bahasa-indonesia",
    babMateriId: "strategi-analisis",
  },
];
