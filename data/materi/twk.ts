import type { LearningMaterial } from "@/types/material";

export const MATERI_TWK: LearningMaterial[] = [
  {
    id: "nasionalisme",
    subtes: "TWK",
    topik: "Nasionalisme",
    judul: "Nasionalisme Indonesia: Kesadaran Kebangsaan dan Pengabdian ASN",
    estimasiMenitBaca: 12,
    tujuanBelajar:
      "Setelah mempelajari materi ini, peserta mampu memahami hakikat nasionalisme Indonesia yang berakar pada Pancasila, membedakan sikap nasionalisme yang sehat dari penyimpangan seperti chauvinisme atau primordialisme sempit, serta menganalisis penerapan nilai nasionalisme dalam kasus pelayanan publik dan kebijakan Aparatur Sipil Negara (ASN) sesuai kisi-kisi Tes Wawasan Kebangsaan KepmenPANRB Nomor 674 Tahun 2026.",
    isiBab: [
      {
        id: "konsep-inti",
        subjudul: "Hakikat Nasionalisme Indonesia dan Dasar Kebangsaan",
        kontenMarkdown: `Nasionalisme pada dasarnya adalah kesadaran keanggotaan dalam suatu bangsa yang secara potensial maupun aktual bersama-sama mencapai, mempertahankan, dan mengabadikan identitas, integritas, kemakmuran, serta kekuatan bangsa tersebut. Dalam konteks Indonesia, nasionalisme bukanlah sentimen kesukuan yang tertutup, melainkan **nasionalisme kewarganegaraan (civic nationalism)** yang menyatukan ratusan suku bangsa, bahasa daerah, agama, dan budaya di bawah satu kesepakatan politik dan moral bersama, yakni Negara Kesatuan Republik Indonesia (NKRI).

Menurut Ernest Renan, bangsa terbentuk bukan semata-mata karena kesamaan ras, bahasa, atau batas geografis, melainkan karena adanya *le désir d'être ensemble*—kehendak luhur untuk hidup bersama yang lahir dari kesamaan sejarah, solidaritas penderitaan masa lalu, dan cita-cita masa depan. Pandangan ini sangat selaras dengan lahirnya kesadaran kebangsaan Indonesia pada awal abad ke-20, mulai dari berdirinya Boedi Oetomo pada 20 Mei 1908 sebagai tonggak Kebangkitan Nasional, ikrar Sumpah Pemuda pada 28 Oktober 1928 yang menegaskan satu tanah air, satu bangsa, dan menjunjung bahasa persatuan, hingga puncaknya pada Proklamasi Kemerdekaan 17 Agustus 1945.

Dalam kerangka Tes Wawasan Kebangsaan (TWK) berdasarkan KepmenPANRB Nomor 674 Tahun 2026, materi Nasionalisme menguji kemampuan calon ASN untuk mewujudkan kepentingan nasional melalui cita-cita dan tujuan yang sama dengan tetap mempertahankan identitas nasional. Artinya, soal-soal TWK modern tidak lagi berhenti pada hafalan tanggal peristiwa sejarah, melainkan menuntut penalaran tentang bagaimana semangat persatuan itu bekerja ketika seorang warga negara atau ASN berhadapan dengan konflik kepentingan, keberagaman masyarakat, dan arus globalisasi.

Nasionalisme Indonesia memiliki watak khas yang membedakannya dari nasionalisme sempit di berbagai belahan dunia. Pertama, nasionalisme Indonesia **berketuhanan dan berkemanusiaan**, sehingga kecintaan pada tanah air tidak pernah membenarkan penjajahan, diskriminasi, atau perendahan terhadap bangsa lain. Kedua, nasionalisme Indonesia bersifat **inklusif dan gotong royong**, yang berarti setiap warga negara memiliki kedudukan setara di hadapan hukum dan pemerintahan tanpa memandang asal-usul daerah atau latar belakang sosialnya. Ketiga, nasionalisme Indonesia berorientasi pada **kemajuan bersama dan keadilan sosial**, sebagaimana termaktub dalam alinea keempat Pembukaan UUD NRI Tahun 1945 tentang melindungi segenap bangsa Indonesia, memajukan kesejahteraan umum, mencerdaskan kehidupan bangsa, serta ikut melaksanakan ketertiban dunia.`,
        sitasiBab:
          "KepmenPANRB Nomor 674 Tahun 2026; Pembukaan UUD NRI Tahun 1945 Alinea I–IV",
      },
      {
        id: "kerangka-utama",
        subjudul: "Nasionalisme Sehat vs Penyimpangan Paham Kebangsaan",
        kontenMarkdown: `Salah satu kunci utama menjawab soal TWK bertema nasionalisme adalah kemampuan membedakan antara sikap nasionalisme yang sehat dengan berbagai distorsi paham kebangsaan yang kerap muncul sebagai pengecoh. Banyak peserta ujian terjebak memilih jawaban yang terdengar sangat heroik atau keras membela bangsa, padahal sikap tersebut justru jatuh ke dalam **chauvinisme** atau **eksklusivisme**.

**Patriotisme** merupakan pasangan erat nasionalisme. Jika nasionalisme menekankan kesadaran identitas dan rasa cinta terhadap bangsa, maka patriotisme menitikberatkan pada kerelaan berkorban jiwa, raga, waktu, dan kepentingan pribadi demi kejayaan serta keselamatan bangsa. Namun, ketika kecintaan pada bangsa sendiri berkembang secara berlebihan hingga merendahkan atau memusuhi bangsa lain, sikap itu berubah menjadi **chauvinisme**. Sebaliknya, apabila loyalitas seseorang menyempit hanya kepada suku, daerah, atau golongan sendiri dan mengabaikan kepentingan nasional yang lebih luas, muncul gejala **primordialisme sempit**, **sukuisme**, atau **etnosentrisme**.

Di era digital dan keterbukaan ekonomi saat ini, tantangan nasionalisme juga hadir dalam bentuk **konsumerisme global tanpa filter** serta pudarnya kebanggaan terhadap produk, bahasa, dan budaya lokal. Nasionalisme yang matang tidak menolak kerja sama internasional atau kemajuan teknologi asing, tetapi menempatkan kepentingan nasional sebagai filter utama. Seorang ASN yang nasionalis mampu menyerap inovasi global untuk meningkatkan mutu pelayanan publik di dalam negeri, sembari tetap mengutamakan penggunaan produk dalam negeri (P3DN), menjaga kedaulatan data, dan merawat kearifan lokal Nusantara.`,
        tabelRingkasan: {
          judul: "Perbandingan Nasionalisme Sehat dan Penyimpangannya",
          headers: ["Konsep", "Ciri Utama", "Contoh Sikap dalam Konteks ASN/Warga"],
          rows: [
            [
              "Nasionalisme Sehat",
              "Cinta tanah air yang inklusif, menghargai keberagaman, dan menghormati bangsa lain.",
              "Mengutamakan produk dalam negeri dalam pengadaan kantor sambil tetap menjalin kerja sama teknis internasional.",
            ],
            [
              "Patriotisme",
              "Rela berkorban dan mendahulukan kepentingan bangsa di atas kepentingan pribadi atau golongan.",
              "Bersedia ditempatkan di wilayah tertinggal, terdepan, dan terluar (3T) untuk pemerataan layanan publik.",
            ],
            [
              "Chauvinisme",
              "Mengagungkan bangsa sendiri secara berlebihan dan merendahkan atau memusuhi bangsa lain.",
              "Menolak seluruh kerja sama riset luar negeri dengan alasan bangsa lain pasti lebih rendah mutunya.",
            ],
            [
              "Etnosentrisme / Sukuisme",
              "Menilai budaya lain berdasarkan standar suku sendiri dan mengutamakan kelompok etnis tertentu.",
              "Hanya memprioritaskan pelayanan administrasi bagi warga yang berasal dari daerah asal pejabat.",
            ],
            [
              "Primordialisme Sempit",
              "Ikatan kedaerahan, kekerabatan, atau golongan yang mengalahkan objektivitas dan persatuan nasional.",
              "Memenangkan vendor pengadaan hanya karena kesamaan almamater atau daerah asal, bukan kualitas.",
            ],
          ],
        },
        sitasiBab:
          "UU Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara, Pasal 3 & Pasal 4 (Nilai Dasar BerAKHLAK: Loyal & Harmonis)",
      },
      {
        id: "penerapan-kasus",
        subjudul: "Penerapan Nasionalisme dalam Tugas dan Peran ASN",
        kontenMarkdown: `Sebagai pelaksana kebijakan publik, pelayan publik, serta perekat dan pemersatu bangsa (UU Nomor 20 Tahun 2023 tentang ASN), setiap ASN memegang mandat konstitusional untuk merawat nasionalisme melalui tindakan nyata sehari-hari. Mandat sebagai **perekat dan pemersatu bangsa** sering menjadi poros utama dalam penyusunan soal-soal studi kasus TWK.

Pertama, dalam **pelayanan publik**, nasionalisme tercermin pada pelayanan yang adil, cepat, dan non-diskriminatif. Ketika seorang petugas loket kependudukan melayani warga pendatang dari provinsi lain dengan standar keramahan dan kecepatan yang sama seperti warga asli setempat, ia sedang mempraktikkan nasionalisme konstitusional. Penolakan terhadap praktik pungutan liar dan sikap mengutamakan kepentingan umum di atas kepentingan kelompok juga merupakan bukti nyata kecintaan kepada negara.

Kedua, dalam **pengambilan kebijakan dan pengelolaan anggaran**, nasionalisme diwujudkan melalui keberpihakan pada kemandirian bangsa. Contohnya adalah kebijakan Peningkatan Penggunaan Produk Dalam Negeri (P3DN), pemberdayaan UMKM lokal dalam rantai pasok instansi, serta pengelolaan sumber daya alam secara berkelanjutan untuk sebesar-besarnya kemakmuran rakyat sesuai amanat Pasal 33 UUD NRI Tahun 1945.

Ketiga, dalam **ruang sosial dan digital**, nasionalisme menuntut ASN untuk bersikap netral dari politik praktis, tidak menyebarkan ujaran kebencian bernuansa SARA, serta aktif meredam polarisasi di lingkungan kerja maupun masyarakat. Ketika terjadi ketegangan antarwarga akibat perbedaan budaya atau hoaks di media sosial, ASN yang berjiwa nasionalis tidak ikut memanaskan suasana, melainkan memfasilitasi dialog berbasis fakta, empati, dan persatuan.`,
        sitasiBab:
          "UU Nomor 20 Tahun 2023 tentang ASN, Pasal 10 & Pasal 11; UUD NRI Tahun 1945, Pasal 33 ayat (3)",
      },
      {
        id: "strategi-analisis",
        subjudul: "Strategi Menganalisis Soal HOTS Nasionalisme di CAT BKN",
        kontenMarkdown: `Pada sistem CAT BKN, soal Nasionalisme umumnya berbentuk narasi situasional sepanjang tiga hingga enam kalimat yang menggambarkan dilema sosial, birokrasi, atau budaya. Agar tidak terkecoh oleh opsi jawaban yang sama-sama tampak baik, gunakan alur analisis empat langkah secara disiplin.

Langkah pertama adalah **identifikasi fokus masalah** pada kalimat terakhir soal. Perhatikan apakah soal menanyakan *nilai yang dilanggar*, *tindakan paling mencerminkan nasionalisme*, atau *alasan historis-konstitusional* dari suatu kebijakan. Banyak peserta kehilangan poin karena menjawab dampak sosialnya, padahal soal menanyakan akar penyimpangannya.

Langkah kedua adalah **bedakan skala kepentingan**. Nasionalisme selalu menempatkan kepentingan bangsa dan persatuan nasional di atas kepentingan pribadi, keluarga, suku, atau instansi sempit. Jika ada opsi yang membela instansi sendiri tetapi merugikan masyarakat luas atau melanggar persatuan, segera eliminasi opsi tersebut.

Langkah ketiga adalah **uji terhadap jebakan ekstrem**. Eliminasi opsi yang mengandung sikap anti-asing secara membabi buta (chauvinisme), pemaksaan penyeragaman budaya yang menghapus kearifan lokal (bertentangan dengan Bhinneka Tunggal Ika), atau sikap pasif membiarkan perpecahan atas nama toleransi.

Langkah keempat adalah **pilih opsi yang solutif, inklusif, dan berbasis peran**. Dalam konteks ASN, jawaban terbaik selalu menggabungkan kesetiaan pada NKRI, kepatuhan pada aturan hukum, serta tindakan konkret yang memperkuat kemandirian bangsa dan harmoni sosial.`,
      },
    ],
    contohTerpandu: [
      {
        soal: "(Simulasi kasus) Pemerintah daerah menetapkan kebijakan bahwa seluruh rapat dinas di lingkungan instansi wajib menyajikan konsumsi dari pelaku UMKM lokal dan menggunakan seragam batik hasil perajin daerah pada hari tertentu. Sikap ASN yang mendukung penuh kebijakan ini karena meyakini bahwa pemberdayaan ekonomi rakyat memperkuat kemandirian bangsa merupakan wujud nyata dari...",
        kesulitan: "mudah",
        langkahPengerjaan: [
          "Baca fokus tindakan: mendukung kebijakan penggunaan produk UMKM lokal dan batik daerah demi kemandirian bangsa.",
          "Hubungkan motif tindakan dengan konsep TWK: keberpihakan pada produk dalam negeri dan penguatan ekonomi rakyat adalah inti dari nasionalisme ekonomi dan budaya.",
          "Bandingkan dengan konsep lain: bukan chauvinisme karena tidak merendahkan produk atau bangsa asing, dan bukan primordialisme sempit karena tujuannya memperkuat kemandirian bangsa.",
        ],
        jawaban: "Nasionalisme dalam bidang ekonomi dan pelestarian identitas budaya bangsa.",
        alasanPengecohSalah:
          "Pengecoh seperti 'chauvinisme' salah karena kebijakan ini tidak membenci atau merendahkan bangsa lain. Pengecoh 'primordialisme' juga salah karena pemberdayaan perajin lokal bertujuan membangun kemandirian ekonomi nasional, bukan mengucilkan daerah lain.",
      },
      {
        soal: "(Simulasi kasus) Dalam sebuah tim kerja lintas kementerian yang sedang menyusun aplikasi layanan nasional, terjadi perdebatan tajam. Sebagian anggota bersikeras menggunakan vendor perangkat lunak asing tanpa kajian karena menganggap karya anak bangsa pasti tertinggal, sedangkan sebagian lain menolak seluruh standar keamanan internasional dengan alasan kedaulatan. Sebagai ketua tim, sikap yang paling mencerminkan nasionalisme sehat adalah...",
        kesulitan: "sedang",
        langkahPengerjaan: [
          "Identifikasi dua kutub ekstrem dalam kasus: rendah diri terhadap karya bangsa sendiri (xenocentrisme) di satu sisi, dan penolakan membabi buta terhadap standar global (chauvinisme) di sisi lain.",
          "Terapkan prinsip nasionalisme sehat: mengutamakan kemandirian dan talenta dalam negeri tanpa menutup diri dari standar mutu dan ilmu pengetahuan internasional.",
          "Rumuskan tindakan solutif: memprioritaskan pengembang dalam negeri sesuai regulasi P3DN sambil mengadopsi standar keamanan siber internasional agar layanan tetap andal dan berdaulat.",
        ],
        jawaban:
          "Mengutamakan pengembang perangkat lunak dalam negeri melalui evaluasi objektif, sembari tetap mengadopsi standar keamanan internasional yang relevan demi melindungi data nasional.",
        alasanPengecohSalah:
          "Opsi yang menolak total standar internasional terjebak chauvinisme yang justru melemahkan keamanan layanan. Sebaliknya, opsi yang langsung memilih vendor asing tanpa memberi ruang pengembang lokal mencerminkan krisis kepercayaan terhadap potensi bangsa sendiri.",
      },
      {
        soal: "(Simulasi kasus) Seorang ASN baru ditempatkan di kabupaten perbatasan yang memiliki latar belakang adat, bahasa daerah, dan kebiasaan sosial berbeda jauh dari daerah asalnya. Pada bulan pertama, ia mendapati sebagian warga enggan mengurus dokumen kependudukan karena merasa prosedur kantor terlalu kaku dan tidak memahami bahasa pengantar mereka. Jika dikaitkan dengan fungsi ASN sebagai perekat dan pemersatu bangsa serta semangat nasionalisme, langkah strategis yang paling tepat dilakukan ASN tersebut adalah...",
        kesulitan: "HOTS",
        langkahPengerjaan: [
          "Analisis akar masalah: kesenjangan komunikasi dan budaya menghambat akses warga negara di wilayah perbatasan terhadap hak layanan dasar.",
          "Kaitkan dengan esensi nasionalisme Indonesia: inklusif, menghormati keberagaman lokal, dan memastikan kehadiran negara dirasakan adil hingga wilayah perbatasan.",
          "Evaluasi opsi tindakan: memaksa warga langsung menyesuaikan diri tanpa pendampingan akan memperlebar jarak; sebaliknya, mengabaikan aturan administrasi melanggar hukum.",
          "Pilih solusi yang menjembatani aturan negara dan kearifan lokal: menggandeng tokoh masyarakat setempat, menyediakan panduan layanan yang mudah dipahami, dan melakukan jemput bola dengan tetap menjaga standar hukum nasional.",
        ],
        jawaban:
          "Berkoordinasi dengan pimpinan dan tokoh adat setempat untuk menyusun sosialisasi layanan yang komunikatif serta program jemput bola, tanpa mengurangi kepatuhan terhadap prosedur administrasi kependudukan.",
        alasanPengecohSalah:
          "Opsi yang memaksa warga belajar prosedur sendiri mencerminkan sikap birokratis yang mengabaikan realitas kemajemukan. Opsi yang melonggarkan syarat hukum demi kedekatan sosial melanggar prinsip negara hukum dan integritas.",
      },
    ],
    jebakanUmum: [
      {
        judul: "Menyamakan Nasionalisme dengan Chauvinisme",
        penjelasan:
          "Peserta sering memilih opsi yang bernada keras menolak segala hal berbau asing karena mengira itu bentuk cinta tanah air paling kuat.",
        caraMenghindari:
          "Ingat bahwa nasionalisme Indonesia berdasarkan Pancasila bersifat terbuka dan menghormati bangsa lain. Tolak opsi yang merendahkan bangsa lain atau menutup diri secara ekstrem.",
      },
      {
        judul: "Tertukar antara Nasionalisme dan Bela Negara",
        penjelasan:
          "Keduanya saling berkaitan, sehingga peserta bingung saat kedua istilah muncul bersamaan di pilihan jawaban.",
        caraMenghindari:
          "Fokus pada kata kunci: nasionalisme menekankan rasa cinta, identitas, persatuan, dan kebanggaan bangsa; bela negara menekankan kesiapan, kesadaran, dan tindakan nyata menghadapi ancaman terhadap kedaulatan dan keutuhan NKRI.",
      },
      {
        judul: "Mengira Keseragaman adalah Syarat Persatuan",
        penjelasan:
          "Sebagian peserta memilih opsi yang menyeragamkan adat atau menghapus ciri khas lokal demi menjaga kesatuan.",
        caraMenghindari:
          "Pegang prinsip Bhinneka Tunggal Ika: persatuan Indonesia justru hidup karena keberagaman dihormati dalam bingkai kepentingan nasional.",
      },
      {
        judul: "Terjebak Narasi Heroik Tanpa Solusi Konkret",
        penjelasan:
          "Opsi jawaban kadang dipenuhi slogan manis tentang cinta tanah air tetapi tidak menyelesaikan konflik atau hambatan layanan dalam kasus.",
        caraMenghindari:
          "Cari opsi yang menunjukkan aksi nyata, terukur, sesuai kewenangan ASN, dan berdampak langsung pada persatuan serta kesejahteraan masyarakat.",
      },
    ],
    trikCepat: [
      "Gunakan filter 3 kata kunci nasionalisme sehat: inklusif, berpihak pada kemandirian bangsa, dan mengutamakan kepentingan umum di atas golongan.",
      "Jika opsi mengandung unsur merendahkan bangsa lain atau anti-globalisasi total, coret sebagai chauvinisme.",
      "Jika opsi mengutamakan daerah/suku/almamater sendiri dalam pelayanan publik, coret sebagai primordialisme sempit atau etnosentrisme.",
      "Untuk soal peran ASN, kaitkan selalu dengan tiga fungsi ASN di UU 20/2023, khususnya fungsi perekat dan pemersatu bangsa.",
      "Bedakan motif: membela produk lokal demi kemandirian rakyat = nasionalisme; siaga menghadapi ancaman ideologi/siber/kedaulatan = bela negara.",
    ],
    rangkumanSatuMenit:
      "Nasionalisme Indonesia adalah kesadaran kebangsaan yang berlandaskan Pancasila dan Pembukaan UUD NRI Tahun 1945 untuk mewujudkan kepentingan nasional tanpa menghilangkan keberagaman. Sikap ini berbeda tegas dari chauvinisme (mengagungkan bangsa sendiri sambil merendahkan bangsa lain) maupun primordialisme sempit (mengutamakan suku atau golongan sendiri). Dalam konteks SKD CPNS 2026, nasionalisme ASN diuji melalui studi kasus pelayanan publik yang non-diskriminatif, dukungan terhadap kemandirian ekonomi dan budaya dalam negeri, netralitas dari polarisasi SARA, serta kemampuan menyerap kemajuan global tanpa kehilangan jati diri bangsa.",
    kartuIngat: [
      {
        depan: "Apa inti konsep bangsa menurut Ernest Renan yang relevan dengan Indonesia?",
        belakang:
          "Bangsa lahir dari kehendak untuk hidup bersama (le désir d'être ensemble) karena solidaritas sejarah dan cita-cita bersama, bukan semata kesamaan ras atau agama.",
      },
      {
        depan: "Apa perbedaan mendasar antara nasionalisme sehat dan chauvinisme?",
        belakang:
          "Nasionalisme sehat mencintai bangsa sendiri sambil tetap menghormati bangsa lain; chauvinisme mencintai bangsa sendiri secara ekstrem dengan merendahkan atau memusuhi bangsa lain.",
      },
      {
        depan: "Sebutkan tiga tonggak utama terbentuknya nasionalisme Indonesia!",
        belakang:
          "Kebangkitan Nasional (Boedi Oetomo, 20 Mei 1908), Sumpah Pemuda (28 Oktober 1928), dan Proklamasi Kemerdekaan RI (17 Agustus 1945).",
      },
      {
        depan: "Apa wujud konkret peran ASN sebagai perekat dan pemersatu bangsa?",
        belakang:
          "Memberikan pelayanan publik yang adil dan non-diskriminatif, menjaga netralitas, meredam isu SARA, serta mengutamakan kepentingan nasional di atas kepentingan kelompok.",
      },
    ],
    latihanMiniIds: [
      "nasionalisme-01",
      "nasionalisme-02",
      "nasionalisme-03",
      "nasionalisme-04",
      "nasionalisme-05",
    ],
    topikTerkaitBerikutnya: "bela-negara",
    sumber: [
      {
        judul: "Keputusan Menteri PANRB Nomor 674 Tahun 2026 tentang Nilai Ambang Batas dan Materi Seleksi Kompetensi Dasar Pengadaan PNS",
        lembagaPenerbit: "Kementerian Pendayagunaan Aparatur Negara dan Reformasi Birokrasi",
        nomorDanTahun: "KepmenPANRB Nomor 674 Tahun 2026",
        isPrimer: true,
        dipakaiDiBab: ["konsep-inti", "strategi-analisis"],
      },
      {
        judul: "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945",
        lembagaPenerbit: "Majelis Permusyawaratan Rakyat Republik Indonesia",
        nomorDanTahun: "UUD NRI Tahun 1945 (Pembukaan & Pasal 33)",
        isPrimer: true,
        dipakaiDiBab: ["konsep-inti", "penerapan-kasus"],
      },
      {
        judul: "Undang-Undang tentang Aparatur Sipil Negara",
        lembagaPenerbit: "Pemerintah Republik Indonesia",
        nomorDanTahun: "UU Nomor 20 Tahun 2023",
        isPrimer: true,
        dipakaiDiBab: ["kerangka-utama", "penerapan-kasus"],
      },
    ],
  },
  {
    id: "integritas",
    subtes: "TWK",
    topik: "Integritas",
    judul: "Integritas ASN: Kejujuran, Antikorupsi, dan Konsistensi Moral",
    estimasiMenitBaca: 12,
    tujuanBelajar:
      "Setelah mempelajari materi ini, peserta mampu memahami makna integritas secara utuh dalam penyelenggaraan pemerintahan, menguasai 9 nilai antikorupsi beserta delik tindak pidana korupsi utama, membedakan gratifikasi dari suap dan pemerasan, serta menyelesaikan soal studi kasus dilema etika birokrasi sesuai standar TWK KepmenPANRB Nomor 674 Tahun 2026.",
    isiBab: [
      {
        id: "konsep-inti",
        subjudul: "Makna Integritas dan Kedudukannya dalam SKD 2026",
        kontenMarkdown: `Secara etimologis, kata *integritas* berasal dari bahasa Latin *integer* yang berarti utuh, lengkap, dan tidak terpecah. Dalam praktik kehidupan berbangsa dan bernegara, integritas dimaknai sebagai **keselarasan yang utuh antara pikiran, perkataan, dan perbuatan** dengan nilai moral, etika profesi, serta peraturan perundang-undangan yang berlaku—terutama ketika tidak ada orang lain yang mengawasi.

Berdasarkan KepmenPANRB Nomor 674 Tahun 2026, materi Integritas pada Tes Wawasan Kebangsaan bertujuan menilai kemampuan peserta dalam menjunjung tinggi kejujuran, ketangguhan, komitmen, dan konsistensi sebagai satu kesatuan sikap untuk mencapai tujuan nasional. Keempat kata kunci tersebut—**kejujuran, ketangguhan, komitmen, dan konsistensi**—merupakan tulang punggung seluruh butir soal integritas di CAT BKN.

Mengapa integritas menjadi sorotan sangat kuat dalam seleksi CPNS? Karena kecerdasan teknis tanpa integritas justru berpotensi melahirkan penyalahgunaan wewenang yang lebih canggih. Seorang ASN mengelola anggaran negara, menerbitkan izin, menyeleksi bantuan sosial, dan memegang data sensitif masyarakat. Apabila integritasnya goyah sedikit saja, kepercayaan publik terhadap negara akan runtuh.

Integritas juga berkaitan erat dengan nilai dasar ASN **BerAKHLAK**, khususnya komponen **Akuntabel**, yakni melaksanakan tugas dengan jujur, bertanggung jawab, cermat, disiplin, dan berintegritas tinggi; menggunakan kekayaan serta barang milik negara secara bertanggung jawab, efektif, dan efisien; serta tidak menyalahgunakan kewenangan jabatan. Dalam perspektif ini, integritas bukan sekadar tidak mencuri uang negara, melainkan juga disiplin waktu kerja, objektif dalam menilai bawahan atau pemohon layanan, transparan terhadap konflik kepentingan, serta berani melaporkan pelanggaran sesuai mekanisme yang sah.`,
        sitasiBab:
          "KepmenPANRB Nomor 674 Tahun 2026; UU Nomor 20 Tahun 2023 tentang ASN, Pasal 4 ayat (2) huruf b",
      },
      {
        id: "kerangka-utama",
        subjudul: "Sembilan Nilai Antikorupsi dan Jenis Tindak Pidana Korupsi",
        kontenMarkdown: `Komisi Pemberantasan Korupsi (KPK) merumuskan **9 nilai integritas antikorupsi** yang dikelompokkan ke dalam tiga pilar: nilai inti (**jujur, disiplin, tanggung jawab**), nilai sikap (**adil, berani, peduli**), dan nilai etos kerja (**kerja keras, mandiri, sederhana**). Kesembilan nilai ini sering dijadikan acuan implisit maupun eksplisit dalam soal-soal TWK untuk mengidentifikasi nilai yang paling dominan dalam suatu cerita.

Di samping pemahaman nilai, calon ASN wajib memahami bentuk-bentuk tindak pidana korupsi sebagaimana diatur dalam UU Nomor 31 Tahun 1999 jo. UU Nomor 20 Tahun 2001 tentang Pemberantasan Tindak Pidana Korupsi. Undang-undang tersebut mengelompokkan 30 bentuk delik korupsi ke dalam tujuh kelompok besar: kerugian keuangan negara, suap-menyuap, penggelapan dalam jabatan, pemerasan, perbuatan curang, benturan kepentingan dalam pengadaan, serta gratifikasi.

Tiga konsep yang paling sering dipertukarkan dalam soal ujian adalah **suap**, **pemerasan**, dan **gratifikasi**. Pada **suap**, ada kesepakatan transaksional (*meeting of minds*) antara pemberi dan penerima agar pejabat melakukan atau tidak melakukan sesuatu yang bertentangan dengan kewajibannya. Pada **pemerasan**, inisiatif dan paksaan datang dari pejabat yang menyalahgunakan kekuasaan untuk memaksa pihak lain memberikan sesuatu. Sementara itu, **gratifikasi** adalah pemberian dalam arti luas (uang, barang, rabat, komisi, tiket perjalanan, fasilitas penginapan, dan lainnya) yang diterima pegawai negeri atau penyelenggara negara yang berhubungan dengan jabatan dan berlawanan dengan kewajibannya. Gratifikasi dianggap suap kecuali penerima melaporkannya kepada KPK paling lambat **30 hari kerja** sejak tanggal diterimanya gratifikasi tersebut.`,
        tabelRingkasan: {
          judul: "9 Nilai Antikorupsi dan Penerapannya dalam Kode Perilaku ASN",
          headers: ["Kelompok", "Nilai Integritas", "Indikator Perilaku ASN"],
          rows: [
            [
              "Nilai Inti",
              "Jujur, Disiplin, Tanggung Jawab",
              "Melaporkan penggunaan anggaran apa adanya, hadir tepat waktu, dan menuntaskan target kerja tanpa melempar kesalahan.",
            ],
            [
              "Nilai Sikap",
              "Adil, Berani, Peduli",
              "Melayani pemohon sesuai nomor antrean tanpa pilih kasih, berani menolak intervensi ilegal, dan tanggap atas keluhan warga.",
            ],
            [
              "Nilai Etos Kerja",
              "Kerja Keras, Mandiri, Sederhana",
              "Bekerja tuntas melampaui standar minimal, tidak bergantung pada fasilitas pribadi pihak ketiga, dan hidup tidak bermewah-mewahan.",
            ],
            [
              "Kepatuhan Hukum",
              "Anti-Gratifikasi & Anti-Konflik Kepentingan",
              "Menolak bingkisan dari rekanan; jika terpaksa menerima, wajib lapor ke KPK/UPG maksimal 30 hari kerja.",
            ],
          ],
        },
        sitasiBab:
          "UU Nomor 31 Tahun 1999 jo. UU Nomor 20 Tahun 2001 tentang Pemberantasan Tindak Pidana Korupsi, Pasal 12B & Pasal 12C",
      },
      {
        id: "penerapan-kasus",
        subjudul: "Menghadapi Dilema Etika, Konflik Kepentingan, dan Whistleblowing",
        kontenMarkdown: `Ujian sejati integritas jarang muncul dalam situasi hitam-putih yang mudah ditebak. Dalam soal TWK modern, dilema integritas justru dikemas melalui tekanan relasi sosial: atasan yang meminta "kebijaksanaan" melanggar prosedur, kerabat dekat yang melamar tender di instansi sendiri, atau budaya kantor yang menganggap lumrah penggunaan kendaraan dinas untuk kepentingan pribadi di akhir pekan.

Dalam menghadapi **konflik kepentingan (conflict of interest)**, prinsip integritas menuntut transparansi dan penarikan diri dari proses pengambilan keputusan (*recusal*). Misalnya, jika seorang pejabat pengadaan mengetahui bahwa salah satu peserta lelang adalah perusahaan milik adik kandungnya, tindakan berintegritas bukan sekadar berjanji akan menilai secara objektif, melainkan melaporkan potensi konflik kepentingan tersebut kepada atasan dan mengundurkan diri dari tim penilai untuk paket pengadaan itu.

Ketika menghadapi **perintah atasan yang melanggar hukum**, seorang ASN wajib memahami batas loyalitas. Loyalitas ASN dalam UU Nomor 20 Tahun 2023 adalah loyalitas kepada Pancasila, UUD NRI Tahun 1945, NKRI, dan pemerintahan yang sah—bukan loyalitas buta kepada individu atasan. Apabila atasan memerintahkan pemalsuan bukti pertanggungjawaban perjalanan dinas, ASN berintegritas harus menolak secara santun namun tegas dengan menunjukkan dasar aturan yang dilanggar. Jika pelanggaran tetap dipaksakan atau berlangsung sistematis, ASN dapat menempuh saluran pengaduan resmi internal (Inspektorat/APIP) maupun sistem pelaporan pelanggaran (*whistleblowing system*) yang dilindungi hukum.`,
        sitasiBab:
          "UU Nomor 20 Tahun 2023 tentang ASN, Pasal 24; UU Nomor 30 Tahun 2014 tentang Administrasi Pemerintahan (Konflik Kepentingan)",
      },
      {
        id: "strategi-analisis",
        subjudul: "Strategi Menjawab Soal Dilema Integritas secara Presisi",
        kontenMarkdown: `Soal Integritas pada CAT BKN sering menyajikan opsi jawaban yang secara psikologis terasa "manusiawi" atau "menjaga perasaan", padahal di situlah jebakan utamanya. Untuk menjaga akurasi tinggi, terapkan kerangka evaluasi berikut saat membaca setiap opsi jawaban.

Pertama, **terapkan prinsip toleransi nol terhadap pelanggaran prosedur**. Opsi yang berbunyi "menerima pemberian sekadar untuk menghargai lalu menyumbangkannya ke panti asuhan" tetap tidak tepat jika berkaitan dengan jabatan tanpa pelaporan resmi, karena pemberian tersebut sudah mencemari independensi pejabat. Menolak sejak awal secara sopan atau melaporkan ke Unit Pengendalian Gratifikasi (UPG)/KPK dalam batas 30 hari kerja adalah jawaban yang sesuai hukum.

Kedua, **bedakan nilai integritas dari sekadar kesopanan sosial**. Dalam soal TWK, integritas menuntut keberanian moral (*moral courage*) untuk mengatakan tidak pada kecurangan, meski pelakunya teman akrab atau atasan. Namun, keberanian itu tetap disampaikan dengan etika komunikasi yang profesional dan prosedural, bukan dengan cara emosional atau mempermalukan di media sosial.

Ketiga, **cocokkan perbuatan dengan kategori delik korupsi atau nilai KPK**. Jika soal menyebutkan "kesepakatan dua pihak agar izin dipercepat dengan imbalan", itu adalah suap. Jika "pejabat memaksa pemohon membayar di luar tarif resmi", itu pemerasan atau pungutan liar. Jika "pemberian hadiah tanpa permintaan terlebih dahulu yang terkait jabatan", itu gratifikasi. Ketepatan membaca kata kerja dalam soal akan langsung mengarahkan Anda pada kunci jawaban yang tepat.`,
      },
    ],
    contohTerpandu: [
      {
        soal: "(Simulasi kasus) Setelah proses audit selesai dan laporan dinilai wajar tanpa pengecualian, pimpinan sebuah perusahaan rekanan mengirimkan parsel bernilai jutaan rupiah ke rumah pribadi ketua tim pemeriksa tanpa ada kesepakatan sebelumnya. Ketua tim tidak mengetahui pengiriman itu saat berada di kantor dan baru melihatnya di rumah pada malam hari. Langkah paling berintegritas yang sesuai dengan peraturan perundang-undangan adalah...",
        kesulitan: "mudah",
        langkahPengerjaan: [
          "Identifikasi jenis peristiwa: pemberian barang yang berhubungan dengan jabatan tanpa kesepakatan awal termasuk kategori gratifikasi.",
          "Cek aturan hukum (Pasal 12B & 12C UU 20/2001): gratifikasi yang berhubungan dengan jabatan wajib ditolak; jika sudah terlanjur diterima/dikirim ke rumah, wajib dilaporkan ke UPG/KPK maksimal 30 hari kerja.",
          "Eliminasi opsi kompromi seperti menyumbangkan sendiri secara diam-diam atau mengembalikan tanpa catatan resmi apabila bukti transparansi dibutuhkan.",
        ],
        jawaban:
          "Mengembalikan parsel tersebut jika memungkinkan atau melaporkannya kepada Unit Pengendalian Gratifikasi (UPG) instansi maupun KPK paling lambat 30 hari kerja sejak diterima.",
        alasanPengecohSalah:
          "Menyimpan parsel karena merasa 'tidak memengaruhi hasil audit' tetap melanggar aturan gratifikasi. Menyumbangkannya sendiri tanpa melapor juga keliru karena status kepemilikan gratifikasi harus ditetapkan secara resmi oleh KPK.",
      },
      {
        soal: "(Simulasi kasus) Seorang analis anggaran menemukan adanya penggelembungan harga satuan dalam draf rincian belanja yang disusun oleh seniornya yang sangat dihormati di unit kerja. Ketika diingatkan secara baik-baik, senior tersebut berkata bahwa hal itu sudah menjadi kebiasaan lama agar sisa anggaran bisa dipakai untuk kegiatan kebersamaan pegawai. Sikap yang paling mencerminkan nilai integritas adalah...",
        kesulitan: "sedang",
        langkahPengerjaan: [
          "Kenali bentuk pelanggaran: penggelembungan anggaran (mark-up) adalah perbuatan curang yang berpotensi menimbulkan kerugian keuangan negara.",
          "Uji pembenaran 'kebiasaan lama' dan 'untuk kebersamaan': niat sosial atau tradisi kantor tidak pernah membenarkan pelanggaran hukum anggaran.",
          "Pilih tindakan yang berani, objektif, dan prosedural: menolak menandatangani atau menyetujui draf yang dimark-up, menyampaikan koreksi berbasis standar biaya resmi, dan melaporkan ke atasan/saluran pengawasan jika tetap dipaksakan.",
        ],
        jawaban:
          "Tetap menolak menyetujui draf yang digelembungkan, menyusun koreksi sesuai standar biaya masukan yang sah, serta melaporkannya melalui jalur atasan atau pengawasan internal apabila pelanggaran tetap dilanjutkan.",
        alasanPengecohSalah:
          "Opsi 'mengikuti saja sekali ini demi menjaga keharmonisan tim' menukar integritas dengan kompromi ilegal. Opsi 'menyebarkan dokumen internal ke media sosial' melanggar etika kerahasiaan jabatan dan prosedur pelaporan.",
      },
      {
        soal: "(Simulasi kasus) Panitia seleksi penyedia jasa konstruksi di sebuah dinas terdiri atas lima orang ASN. Pada tahap evaluasi administrasi, salah satu anggota panitia menyadari bahwa direktur utama perusahaan dengan penawaran paling kompetitif adalah saudara iparnya sendiri. Padahal, selama ini anggota panitia tersebut dikenal sangat jujur dan rekan-rekannya percaya ia mampu bersikap objektif. Keputusan yang paling tepat berdasarkan prinsip integritas dan pencegahan konflik kepentingan adalah...",
        kesulitan: "HOTS",
        langkahPengerjaan: [
          "Identifikasi isu utama: terdapat hubungan afiliasi keluarga (konflik kepentingan potensial) dalam proses pengadaan barang/jasa.",
          "Pahami standar tata kelola integritas: integritas tidak cukup hanya 'merasa diri objektif', tetapi juga harus bebas dari persepsi maupun potensi benturan kepentingan di mata publik.",
          "Tentukan prosedur baku: deklarasikan konflik kepentingan secara tertulis kepada ketua panitia/pimpinan dan minta pengunduran diri dari keanggotaan evaluasi untuk paket tersebut.",
        ],
        jawaban:
          "Segera menyatakan adanya potensi konflik kepentingan secara tertulis kepada pimpinan dan mengundurkan diri dari tim evaluasi untuk paket pengadaan tersebut agar proses seleksi tetap akuntabel dan dipercaya publik.",
        alasanPengecohSalah:
          "Opsi 'tetap ikut menilai dengan berjanji bersikap objektif' gagal mencegah konflik kepentingan dan membuka celah sengketa hukum di kemudian hari. Opsi 'langsung menggugurkan perusahaan saudara iparnya' justru tidak adil dan melanggar objektivitas penilaian.",
      },
    ],
    jebakanUmum: [
      {
        judul: "Tergoda Opsi Kompromi 'Demi Kebersamaan' atau 'Sekali Ini Saja'",
        penjelasan:
          "Soal sering membingkai pelanggaran kecil dengan alasan solidaritas tim atau menghormati senior agar terasa wajar.",
        caraMenghindari:
          "Pegang prinsip konsistensi: pelanggaran aturan sekecil apa pun tetap merusak integritas. Pilih opsi yang teguh pada regulasi namun tetap disampaikan secara profesional.",
      },
      {
        judul: "Mengira Gratifikasi Boleh Diterima Asal Sudah Selesai Melayani",
        penjelasan:
          "Banyak peserta mengira hadiah yang diberikan setelah urusan selesai adalah 'tanda terima kasih' biasa, bukan gratifikasi.",
        caraMenghindari:
          "Selama pemberian berhubungan dengan jabatan dan berlawanan dengan kewajiban ASN, hadiah pasca-layanan tetap tergolong gratifikasi yang wajib ditolak atau dilaporkan.",
      },
      {
        judul: "Salah Membedakan Suap, Pemerasan, dan Gratifikasi",
        penjelasan:
          "Ketiganya melibatkan aliran uang/barang kepada pejabat, sehingga sering tertukar saat menganalisis delik korupsi.",
        caraMenghindari:
          "Cek pola inisiatif: ada kesepakatan dua arah = suap; pejabat memaksa = pemerasan; pemberian sepihak terkait jabatan = gratifikasi.",
      },
      {
        judul: "Memilih Tindakan Melapor ke Media Sosial alih-alih Jalur Resmi",
        penjelasan:
          "Peserta yang ingin terlihat berani kadang memilih opsi memviralkan kecurangan internal secara langsung.",
        caraMenghindari:
          "ASN terikat kode etik dan mekanisme pelaporan berjenjang (atasan langsung, Inspektorat/APIP, UPG, KPK, atau whistleblowing system resmi).",
      },
    ],
    trikCepat: [
      "Hafalkan 4 pilar integritas versi KepmenPANRB 674/2026: jujur, tangguh, berkomitmen, dan konsisten.",
      "Ingat batas waktu pelaporan gratifikasi ke KPK: maksimal 30 hari kerja sejak tanggal diterima.",
      "Jika ada hubungan keluarga/finansial dalam pengadaan atau penilaian, kata kunci jawabannya selalu: deklarasi konflik kepentingan dan mundur dari tim penilai.",
      "Loyalitas ASN adalah kepada aturan dan negara, bukan kepada perintah atasan yang melanggar hukum.",
      "Gunakan singkatan 9 nilai KPK: Ju-Di-Ta (Jujur, Disiplin, Tanggung jawab), A-Be-Pe (Adil, Berani, Peduli), Ke-Ma-Se (Kerja keras, Mandiri, Sederhana).",
    ],
    rangkumanSatuMenit:
      "Integritas adalah kesatuan utuh antara pikiran, ucapan, dan tindakan yang selaras dengan kejujuran, ketangguhan, komitmen, konsistensi, serta aturan hukum. Dalam SKD CPNS 2026, penguasaan materi Integritas mencakup 9 nilai antikorupsi KPK, pemahaman perbedaan antara suap, pemerasan, dan gratifikasi (wajib lapor maksimal 30 hari kerja ke KPK), penanganan konflik kepentingan melalui pengungkapan dan pengunduran diri dari pengambilan keputusan, serta keberanian menolak perintah yang melanggar hukum melalui jalur prosedural yang santun dan resmi.",
    kartuIngat: [
      {
        depan: "Berapa batas waktu pelaporan gratifikasi kepada KPK agar ancaman pidana pasal 12B tidak berlaku?",
        belakang: "Paling lambat 30 hari kerja terhitung sejak tanggal gratifikasi diterima (Pasal 12C UU Nomor 20 Tahun 2001).",
      },
      {
        depan: "Apa perbedaan utama antara suap dan pemerasan?",
        belakang:
          "Suap bersifat transaksional dengan kesepakatan kedua belah pihak, sedangkan pemerasan terjadi karena pejabat memaksa pihak lain memberikan sesuatu dengan menyalahgunakan kekuasaan.",
      },
      {
        depan: "Apa yang harus dilakukan ASN jika mendapati konflik kepentingan dalam tim pengadaan?",
        belakang:
          "Melaporkan secara terbuka adanya potensi konflik kepentingan kepada pimpinan dan menarik diri dari proses pengambilan keputusan/penilaian paket tersebut.",
      },
      {
        depan: "Sebutkan tiga nilai inti dari 9 nilai antikorupsi KPK!",
        belakang: "Jujur, Disiplin, dan Tanggung Jawab.",
      },
    ],
    latihanMiniIds: [
      "integritas-01",
      "integritas-02",
      "integritas-03",
      "integritas-04",
      "integritas-05",
    ],
    topikTerkaitBerikutnya: "empat-konsensus-kebangsaan",
    sumber: [
      {
        judul: "Keputusan Menteri PANRB Nomor 674 Tahun 2026 tentang Nilai Ambang Batas dan Materi Seleksi Kompetensi Dasar Pengadaan PNS",
        lembagaPenerbit: "Kementerian Pendayagunaan Aparatur Negara dan Reformasi Birokrasi",
        nomorDanTahun: "KepmenPANRB Nomor 674 Tahun 2026",
        isPrimer: true,
        dipakaiDiBab: ["konsep-inti", "strategi-analisis"],
      },
      {
        judul: "Undang-Undang tentang Pemberantasan Tindak Pidana Korupsi",
        lembagaPenerbit: "Pemerintah Republik Indonesia",
        nomorDanTahun: "UU Nomor 31 Tahun 1999 jo. UU Nomor 20 Tahun 2001",
        isPrimer: true,
        dipakaiDiBab: ["kerangka-utama", "strategi-analisis"],
      },
      {
        judul: "Undang-Undang tentang Aparatur Sipil Negara",
        lembagaPenerbit: "Pemerintah Republik Indonesia",
        nomorDanTahun: "UU Nomor 20 Tahun 2023",
        isPrimer: true,
        dipakaiDiBab: ["konsep-inti", "penerapan-kasus"],
      },
    ],
  },
  {
    id: "bela-negara",
    subtes: "TWK",
    topik: "Bela negara",
    judul: "Bela Negara: Kesadaran Konstitusional, Ancaman Nonmiliter, dan Pengabdian Profesi",
    estimasiMenitBaca: 12,
    tujuanBelajar:
      "Setelah mempelajari materi ini, peserta mampu menjelaskan landasan hukum bela negara dalam UUD NRI Tahun 1945 dan undang-undang pertahanan, mengidentifikasi lima nilai dasar bela negara, membedakan ancaman militer dan nonmiliter beserta komponen pertahanan negara, serta menerapkan konsep bela negara sesuai profesi ASN dalam soal studi kasus TWK 2026.",
    isiBab: [
      {
        id: "konsep-inti",
        subjudul: "Konsep Bela Negara dan Landasan Konstitusionalnya",
        kontenMarkdown: `Bela negara adalah tekad, sikap, dan perilaku serta tindakan warga negara, baik secara perseorangan maupun kolektif, dalam menjaga kedaulatan negara, keutuhan wilayah, dan keselamatan bangsa dan negara yang dijiwai oleh kecintaannya kepada Negara Kesatuan Republik Indonesia berdasarkan Pancasila dan UUD NRI Tahun 1945 dalam menjamin kelangsungan hidup bangsa Indonesia dari berbagai ancaman. Definisi resmi ini menegaskan bahwa bela negara bukanlah monopoli aparat militer semata, melainkan hak sekaligus kewajiban seluruh warga negara.

Secara konstitusional, kewajiban dan hak bela negara berpijak pada dua pasal kunci dalam UUD NRI Tahun 1945. Pertama, **Pasal 27 ayat (3)** menegaskan bahwa *"Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara."* Kedua, **Pasal 30 ayat (1)** menyatakan bahwa *"Tiap-tiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara,"* yang selanjutnya dipertegas dalam **Pasal 30 ayat (2)** bahwa usaha pertahanan dan keamanan negara dilaksanakan melalui **Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata)** oleh TNI dan Polri sebagai kekuatan utama, serta rakyat sebagai kekuatan pendukung.

Lebih lanjut, UU Nomor 3 Tahun 2002 tentang Pertahanan Negara (Pasal 9 ayat (2)) dan UU Nomor 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara (PSDN) merinci bahwa keikutsertaan warga negara dalam upaya bela negara diselenggarakan melalui empat jalur utama: **Pendidikan Kewarganegaraan**, **Pelatihan Dasar Kemiliteran secara wajib**, **Pengabdian sebagai prajurit TNI secara sukarela atau wajib**, serta **Pengabdian sesuai dengan profesi**. Jalur keempat—pengabdian sesuai profesi—merupakan konteks yang paling sering muncul dalam soal-soal TWK CPNS karena langsung bersinggungan dengan tugas sehari-hari ASN.

Dalam KepmenPANRB Nomor 674 Tahun 2026, topik Bela negara dirancang untuk mengukur kemampuan calon ASN berperan aktif mempertahankan eksistensi bangsa dan negara. Artinya, peserta dituntut peka membaca berbagai bentuk ancaman kontemporer—seperti disinformasi, serangan siber, krisis pangan, narkotika, korupsi, hingga intoleransi—lalu merumuskan respons pembelaan negara yang tepat sesuai peran profesinya.`,
        sitasiBab:
          "UUD NRI Tahun 1945, Pasal 27 ayat (3) & Pasal 30 ayat (1)–(2); UU Nomor 3 Tahun 2002, Pasal 9; UU Nomor 23 Tahun 2019",
      },
      {
        id: "kerangka-utama",
        subjudul: "Lima Nilai Dasar Bela Negara dan Jenis Ancaman Kontemporer",
        kontenMarkdown: `Undang-Undang Nomor 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara (Pasal 7 ayat (3)) menetapkan **lima nilai dasar Bela Negara**: (1) cinta tanah air, (2) sadar berbangsa dan bernegara, (3) setia pada Pancasila sebagai ideologi negara, (4) rela berkorban untuk bangsa dan negara, dan (5) kemampuan awal bela negara. Kelima nilai ini menjadi peta konsep utama untuk membedah perilaku warga negara maupun ASN dalam ujian TWK.

Selain nilai dasar, peserta juga perlu menguasai klasifikasi **ancaman terhadap negara**. Secara umum, ancaman dibagi menjadi dua kategori besar: **ancaman militer** (agresi, pelanggaran wilayah, spionase, sabotase, aksi teror bersenjata) dan **ancaman nonmiliter atau hibrida** yang berdimensi ideologi, politik, ekonomi, sosial budaya, teknologi informasi/siber, hingga keselamatan umum (pandemi dan bencana alam). Dalam menghadapi ancaman militer, TNI menjadi komponen utama yang dapat didukung oleh **Komponen Cadangan (Komcad)** dan **Komponen Pendukung**. Sementara itu, dalam menghadapi ancaman nonmiliter, **kementerian atau lembaga pemerintah di luar bidang pertahanan** menjadi unsur utama sesuai bentuk dan sifat ancamannya, dengan dukungan unsur lain dari kekuatan bangsa.

Pemahaman atas pembagian peran ini sangat penting. Ketika sebuah negara menghadapi serangan kebocoran data pelayanan publik, wabah penyakit menular, atau kelangkaan pangan, garda terdepan bela negara bukanlah senjata api, melainkan tenaga kesehatan, pranata komputer, penyuluh pertanian, guru, dan seluruh aparatur negara yang bekerja profesional menjaga ketahanan nasional di sektornya masing-masing.`,
        tabelRingkasan: {
          judul: "Lima Nilai Dasar Bela Negara dan Wujud Pengabdian Profesi ASN",
          headers: ["Nilai Dasar Bela Negara", "Makna Inti", "Contoh Pengamalan Nyata ASN"],
          rows: [
            [
              "Cinta Tanah Air",
              "Mengenal, menjaga, dan membanggakan wilayah, budaya, serta sumber daya Indonesia.",
              "Menjaga kelestarian lingkungan kerja, mempromosikan potensi daerah, dan menggunakan produk dalam negeri.",
            ],
            [
              "Sadar Berbangsa dan Bernegara",
              "Berpartisipasi aktif menjaga kedaulatan hukum, disiplin sosial, dan hak-kewajiban warga negara.",
              "Taat membayar pajak, mematuhi aturan kepegawaian, serta aktif menangkal hoaks yang memecah belah warga.",
            ],
            [
              "Setia pada Pancasila sebagai Ideologi Negara",
              "Menjadikan Pancasila sebagai pedoman berpikir dan bertindak dalam tugas maupun pergaulan.",
              "Menolak paham radikal/ekstremis dan menerapkan nilai kemanusiaan serta keadilan dalam layanan publik.",
            ],
            [
              "Rela Berkorban untuk Bangsa dan Negara",
              "Mendahulukan kepentingan keselamatan dan kemajuan bangsa di atas kenyamanan pribadi.",
              "Siaga melayani masyarakat saat kondisi darurat bencana atau bersedia bertugas di wilayah perbatasan.",
            ],
            [
              "Kemampuan Awal Bela Negara",
              "Kesiapan fisik, mental, intelektual, dan keterampilan profesional untuk menghadapi ancaman.",
              "Menjaga kebugaran jasmani, meningkatkan literasi keamanan siber, dan memperbarui kompetensi teknis jabatan.",
            ],
          ],
        },
        sitasiBab:
          "UU Nomor 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara, Pasal 7 ayat (3) & Pasal 4",
      },
      {
        id: "penerapan-kasus",
        subjudul: "Bela Negara dalam Pengabdian Profesi dan Ketahanan Nasional",
        kontenMarkdown: `Konsep **pengabdian sesuai profesi** adalah jembatan yang menghubungkan teori pertahanan negara dengan realitas kerja ASN. Setiap jabatan fungsional maupun pelaksana di instansi pemerintah memiliki titik sentuh langsung dengan ketahanan nasional (Astagrata: trigatra alamiah dan pancagatra sosial).

Sebagai ilustrasi, seorang dokter atau perawat ASN yang tetap memberikan layanan kesehatan saat terjadi wabah penyakit sedang menjalankan bela negara menghadapi ancaman nonmiliter di bidang keselamatan umum. Seorang pranata komputer di kementerian yang secara rutin mengaudit celah keamanan aplikasi pemerintah dan melatih rekan kerjanya menghindari *phishing* sedang melaksanakan bela negara di ranah keamanan siber. Demikian pula seorang guru di wilayah terpencil yang mendidik generasi muda agar memiliki daya saing dan literasi kebangsaan sedang memperkuat ketahanan sosial-budaya bangsa.

Dalam perspektif bela negara, **kemampuan awal bela negara** sering disalahpahami hanya sebagai kemampuan baris-berbaris atau kekuatan fisik. Padahal, secara psikis dan intelektual, kemampuan awal bela negara mencakup kesiapan mental menghadapi krisis, kecerdasan emosional, penguasaan teknologi sesuai bidang kerja, serta kebiasaan hidup sehat agar selalu siap melaksanakan tugas negara secara prima. Dengan memahami cakupan ini, peserta akan lebih mudah mengenali dimensi bela negara dalam soal-soal situasional yang tidak menyebutkan kata "militer" atau "perang" sama sekali.`,
        sitasiBab:
          "UU Nomor 3 Tahun 2002 tentang Pertahanan Negara, Pasal 7 & Pasal 9 ayat (2)",
      },
      {
        id: "strategi-analisis",
        subjudul: "Strategi Membedakan Bela Negara dengan Nasionalisme dan Integritas",
        kontenMarkdown: `Karena ketiga topik awal TWK—Nasionalisme, Integritas, dan Bela negara—memiliki irisan nilai yang rapat, banyak peserta kesulitan menentukan jawaban ketika soal meminta identifikasi topik atau nilai utama dari sebuah kasus. Berikut tiga penanda analisis yang membantu Anda membedakannya secara cepat.

Penanda pertama: **cari kata kunci ancaman, kedaulatan, keselamatan bangsa, atau pengabdian profesi**. Jika narasi soal menonjolkan upaya mempertahankan negara dari bahaya nyata (baik serangan siber, bencana, disinformasi yang mengancam stabilitas, peredaran narkoba, maupun penyelundupan di perbatasan), maka arah utamanya adalah **Bela negara**.

Penanda kedua: **petakan ke salah satu dari 5 nilai dasar bela negara**. Ketika soal menanyakan nilai bela negara apa yang paling menonjol, cocokkan tindakan tokoh: menjaga kesehatan fisik/mental dan meningkatkan keahlian untuk kesiapsiagaan = *kemampuan awal bela negara*; mengorbankan waktu/kenyamanan pribadi demi menyelamatkan warga saat krisis = *rela berkorban*; menolak ideologi pengganti Pancasila = *setia pada Pancasila*.

Penanda ketiga: **perhatikan dasar hukum pasal UUD NRI Tahun 1945**. Ingat pembedaan tajam ini: **Pasal 27 ayat (3)** membahas hak dan kewajiban dalam *upaya pembelaan negara*, sedangkan **Pasal 30 ayat (1)** membahas hak dan kewajiban dalam *usaha pertahanan dan keamanan negara*, dan **Pasal 30 ayat (2)** mengatur *Sishankamrata*. Ketelitian pada nomor pasal dan ayat ini sering menjadi pembeda di soal-soal tingkat sedang hingga sulit.`,
      },
    ],
    contohTerpandu: [
      {
        soal: "(Simulasi kasus) Seorang ASN pranata komputer di dinas kependudukan secara berkala mengikuti pelatihan keamanan siber, memperbarui sistem proteksi basis data warga, serta menjaga kebugaran fisiknya agar siap menangani gangguan layanan darurat kapan saja. Tindakan ASN tersebut paling tepat mencerminkan salah satu nilai dasar bela negara, yaitu...",
        kesulitan: "mudah",
        langkahPengerjaan: [
          "Identifikasi aktivitas tokoh: meningkatkan kompetensi teknis keamanan siber dan menjaga kebugaran fisik demi kesiapsiagaan tugas.",
          "Cocokkan dengan 5 nilai dasar bela negara dalam Pasal 7 ayat (3) UU 23/2019.",
          "Kesiapan fisik, mental, dan keterampilan profesional untuk menghadapi potensi ancaman merupakan definisi langsung dari 'kemampuan awal bela negara'.",
        ],
        jawaban: "Kemampuan awal bela negara.",
        alasanPengecohSalah:
          "Pengecoh 'cinta tanah air' terlalu umum dan tidak menangkap aspek peningkatan keterampilan serta kesiapan fisik. Pengecoh 'rela berkorban' kurang tepat karena dalam kasus belum ada pengorbanan hak pribadi pada situasi darurat.",
      },
      {
        soal: "(Simulasi kasus) Saat terjadi banjir bandang di wilayah kerja sebuah puskesmas perbatasan, seorang bidan ASN menunda jadwal cuti tahunannya yang sudah direncanakan bersama keluarga demi membuka posko layanan darurat bagi ibu hamil dan balita terdampak. Berdasarkan UU Nomor 3 Tahun 2002 dan nilai dasar bela negara, sikap tersebut merupakan perwujudan dari...",
        kesulitan: "sedang",
        langkahPengerjaan: [
          "Analisis konteks: ancaman nonmiliter berupa bencana alam yang mengancam keselamatan masyarakat.",
          "Identifikasi jalur bela negara: bidan menggunakan keahlian medisnya, yakni jalur 'pengabdian sesuai profesi'.",
          "Identifikasi nilai dasar yang dominan: menunda cuti keluarga demi keselamatan warga adalah wujud nyata 'rela berkorban untuk bangsa dan negara'.",
        ],
        jawaban:
          "Pengabdian sesuai profesi yang mencerminkan nilai rela berkorban untuk bangsa dan negara dalam menghadapi ancaman nonmiliter.",
        alasanPengecohSalah:
          "Opsi yang menyebut 'pelatihan dasar kemiliteran' salah karena tidak relevan dengan profesi medis. Opsi 'kesadaran berbangsa' kurang tajam dibanding 'rela berkorban' yang secara spesifik ditunjukkan lewat penundaan cuti pribadi.",
      },
      {
        soal: "(Simulasi kasus) Menjelang pelaksanaan pemilu daerah, beredar massif konten video hasil rekayasa kecerdasan buatan (deepfake) yang memprovokasi warga untuk menolak hasil pemungutan suara dan memboikot layanan pemerintahan. Sebagai ASN di bidang komunikasi publik, tindakan bela negara yang paling tepat dan sesuai dengan prinsip pengelolaan ancaman nonmiliter adalah...",
        kesulitan: "HOTS",
        langkahPengerjaan: [
          "Kenali jenis ancaman: disinformasi digital (deepfake) yang menargetkan stabilitas politik dan kepercayaan publik adalah ancaman nonmiliter berdimensi politik dan teknologi informasi.",
          "Tentukan unsur utama penanganannya: dalam ancaman nonmiliter, instansi pemerintah terkait (komunikasi publik) berperan sebagai unsur utama sesuai profesinya.",
          "Pilih tindakan strategis yang terukur: melakukan klarifikasi cepat berbasis fakta, berkoordinasi dengan otoritas terkait untuk penurunan konten hoaks, serta mengedukasi literasi digital masyarakat secara persuasif.",
        ],
        jawaban:
          "Melakukan verifikasi fakta secara cepat, menerbitkan klarifikasi resmi yang mudah dipahami publik, berkoordinasi dengan instansi berwenang untuk penanganan konten rekayasa, serta memperkuat edukasi literasi digital warga.",
        alasanPengecohSalah:
          "Opsi 'menyerahkan sepenuhnya kepada TNI' keliru karena ancaman nonmiliter menjadi tanggung jawab utama kementerian/lembaga terkait. Opsi 'membalas komentar provokatif secara pribadi di media sosial' tidak profesional dan justru memperkeruh polarisasi.",
      },
    ],
    jebakanUmum: [
      {
        judul: "Menyempitkan Bela Negara Hanya pada Tugas Militer",
        penjelasan:
          "Peserta kadang mengabaikan opsi yang berkaitan dengan layanan kesehatan, pendidikan, atau keamanan siber karena menganggap bela negara identik dengan angkat senjata.",
        caraMenghindari:
          "Ingat bahwa pengabdian sesuai profesi adalah jalur resmi bela negara berdasarkan Pasal 9 ayat (2) UU Nomor 3 Tahun 2002.",
      },
      {
        judul: "Tertukar antara Pasal 27 ayat (3) dan Pasal 30 ayat (1) UUD NRI 1945",
        penjelasan:
          "Kedua pasal sama-sama memuat frasa 'hak dan wajib', sehingga peserta sering terbalik saat soal menanyakan dasar hukum spesifik.",
        caraMenghindari:
          "Gunakan pengingat singkat: 27(3) = 'pembelaan negara' (bela negara); 30(1) = 'pertahanan dan keamanan negara' (hankam).",
      },
      {
        judul: "Salah Menentukan Unsur Utama pada Ancaman Nonmiliter",
        penjelasan:
          "Peserta mengira TNI selalu menjadi unsur utama dalam semua jenis krisis nasional.",
        caraMenghindari:
          "TNI adalah komponen utama untuk ancaman militer. Untuk ancaman nonmiliter (kesehatan, pangan, siber, ekonomi), unsur utamanya adalah kementerian/lembaga di luar bidang pertahanan sesuai jenis ancaman.",
      },
      {
        judul: "Mengabaikan Dimensi Nonfisik dari Kemampuan Awal Bela Negara",
        penjelasan:
          "Peserta mengira kemampuan awal bela negara hanya soal olahraga atau latihan fisik.",
        caraMenghindari:
          "Kemampuan awal bela negara mencakup kesiapan fisik, psikis/mental, kecerdasan intelektual, serta peningkatan kompetensi profesi.",
      },
    ],
    trikCepat: [
      "Hafalkan 2 pasal wajib: Pasal 27 ayat (3) = Pembelaan Negara; Pasal 30 ayat (1)–(2) = Pertahanan & Keamanan Negara (Sishankamrata).",
      "Ingat 4 jalur bela negara UU 3/2002: PKn, Pelatihan Dasar Kemiliteran, Pengabdian Prajurit TNI, dan Pengabdian Sesuai Profesi.",
      "Untuk soal profesi ASN (guru, dokter, IT, analis) yang menjaga layanan saat krisis atau menangkal bahaya, arahkan jawaban ke 'pengabdian sesuai profesi'.",
      "Bedakan 5 nilai dasar bela negara lewat aksi utama: jaga kesehatan/upgrade skill = kemampuan awal; korbankan hak pribadi = rela berkorban; tolak ideologi anti-Pancasila = setia pada Pancasila.",
      "Komcad (Komponen Cadangan) bersifat sukarela dan disiapkan untuk memperkuat komponen utama (TNI) saat mobilisasi, bukan menggantikan peran profesi sipil sehari-hari.",
    ],
    rangkumanSatuMenit:
      "Bela negara adalah tekad, sikap, dan tindakan warga negara untuk menjaga kedaulatan, keutuhan wilayah, dan keselamatan bangsa dari ancaman militer maupun nonmiliter. Landasan utamanya adalah Pasal 27 ayat (3) dan Pasal 30 ayat (1)–(2) UUD NRI Tahun 1945, UU Nomor 3 Tahun 2002, serta UU Nomor 23 Tahun 2019. Lima nilai dasar bela negara meliputi cinta tanah air, sadar berbangsa dan bernegara, setia pada Pancasila, rela berkorban, dan kemampuan awal bela negara. Bagi ASN, bentuk bela negara paling nyata adalah pengabdian sesuai profesi untuk menjaga ketahanan nasional di bidang pelayanan, kesehatan, pendidikan, ekonomi, dan keamanan siber.",
    kartuIngat: [
      {
        depan: "Apa bunyi inti Pasal 27 ayat (3) UUD NRI Tahun 1945?",
        belakang: "Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara.",
      },
      {
        depan: "Apa sistem pertahanan Indonesia menurut Pasal 30 ayat (2) UUD NRI Tahun 1945?",
        belakang:
          "Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata), dengan TNI dan Polri sebagai kekuatan utama serta rakyat sebagai kekuatan pendukung.",
      },
      {
        depan: "Sebutkan 5 nilai dasar Bela Negara menurut UU Nomor 23 Tahun 2019!",
        belakang:
          "Cinta tanah air; sadar berbangsa dan bernegara; setia pada Pancasila sebagai ideologi negara; rela berkorban untuk bangsa dan negara; dan kemampuan awal bela negara.",
      },
      {
        depan: "Siapa unsur utama dalam menghadapi ancaman nonmiliter menurut UU Pertahanan Negara?",
        belakang:
          "Kementerian atau lembaga pemerintah di luar bidang pertahanan sesuai bentuk dan sifat ancamannya, didukung oleh unsur-unsur lain dari kekuatan bangsa.",
      },
    ],
    latihanMiniIds: [
      "bela-negara-01",
      "bela-negara-02",
      "bela-negara-03",
      "bela-negara-04",
      "bela-negara-05",
    ],
    topikTerkaitBerikutnya: "integritas",
    sumber: [
      {
        judul: "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945",
        lembagaPenerbit: "Majelis Permusyawaratan Rakyat Republik Indonesia",
        nomorDanTahun: "UUD NRI Tahun 1945 (Pasal 27 ayat (3) & Pasal 30)",
        isPrimer: true,
        dipakaiDiBab: ["konsep-inti", "strategi-analisis"],
      },
      {
        judul: "Undang-Undang tentang Pertahanan Negara",
        lembagaPenerbit: "Pemerintah Republik Indonesia",
        nomorDanTahun: "UU Nomor 3 Tahun 2002",
        isPrimer: true,
        dipakaiDiBab: ["konsep-inti", "penerapan-kasus"],
      },
      {
        judul: "Undang-Undang tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara",
        lembagaPenerbit: "Pemerintah Republik Indonesia",
        nomorDanTahun: "UU Nomor 23 Tahun 2019",
        isPrimer: true,
        dipakaiDiBab: ["konsep-inti", "kerangka-utama"],
      },
    ],
  },
  {
    id: "empat-konsensus-kebangsaan",
    subtes: "TWK",
    topik: "Empat konsensus kebangsaan",
    judul: "Empat Konsensus Kebangsaan: Pancasila, UUD NRI 1945, NKRI, dan Bhinneka Tunggal Ika",
    estimasiMenitBaca: 14,
    tujuanBelajar:
      "Setelah mempelajari materi ini, peserta mampu memahami kedudukan dan keterkaitan empat konsensus dasar berbangsa dan bernegara (Pancasila, UUD NRI Tahun 1945, NKRI, dan Bhinneka Tunggal Ika), memetakan pengamalan sila-sila Pancasila serta pasal-pasal strategis UUD NRI Tahun 1945 pasca-amendemen, dan mengaplikasikannya dalam analisis soal TWK KepmenPANRB Nomor 674 Tahun 2026.",
    isiBab: [
      {
        id: "konsep-inti",
        subjudul: "Pengertian dan Kedudukan Empat Konsensus Kebangsaan",
        kontenMarkdown: `Dalam struktur ketatanegaraan Indonesia dan kisi-kisi SKD CPNS berdasarkan KepmenPANRB Nomor 674 Tahun 2026, topik **Empat konsensus kebangsaan** menguji pemahaman utuh atas empat kesepakatan luhur para pendiri bangsa yang menopang berdirinya Republik Indonesia, yakni: **Pancasila**, **Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 (UUD NRI 1945)**, **Negara Kesatuan Republik Indonesia (NKRI)**, dan **Bhinneka Tunggal Ika**. Keempatnya tidak berdiri terpisah, melainkan membentuk satu kesatuan sistemik yang saling menguatkan.

**Pancasila** berkedudukan sebagai dasar negara, ideologi nasional, pandangan hidup bangsa, serta sumber dari segala sumber hukum negara (UU Nomor 12 Tahun 2011 jo. UU Nomor 13 Tahun 2022). Sebagai ideologi terbuka, Pancasila memiliki tiga dimensi nilai: *nilai dasar* (lima sila yang bersifat tetap dan universal), *nilai instrumental* (penjabaran dalam pasal-pasal UUD NRI 1945, undang-undang, dan kebijakan negara), serta *nilai praksis* (pengamalan nyata dalam kehidupan sehari-hari).

**UUD NRI Tahun 1945** adalah hukum dasar tertulis tertinggi dalam hierarki peraturan perundang-undangan Indonesia. Pembukaan UUD NRI Tahun 1945 mengandung pokok-pokok kaidah negara yang fundamental (*staatsfundamentalnorm*), sehingga tidak dapat diubah karena mengubah Pembukaan berarti membubarkan negara yang diproklamasikan pada 17 Agustus 1945. Sementara itu, batang tubuh (pasal-pasal) UUD NRI 1945 telah mengalami empat kali amendemen (1999, 2000, 2001, dan 2002) untuk memperkuat sistem presidensial, kedaulatan rakyat, pembatasan masa jabatan presiden, jaminan hak asasi manusia, serta otonomi daerah.

**NKRI** merupakan bentuk negara final yang dipilih untuk menyatukan wilayah kepulauan dari Sabang sampai Merauke. Pasal 1 ayat (1) UUD NRI 1945 menegaskan Indonesia adalah negara kesatuan yang berbentuk republik, dan Pasal 37 ayat (5) secara khusus mengunci bahwa khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan. Adapun **Bhinneka Tunggal Ika**—semboyan yang diangkat dari Kitab Sutasoma karya Mpu Tantular dan diatur dalam Pasal 36A UUD NRI 1945—menjadi prinsip pemersatu yang mengakui realitas kemajemukan suku, agama, ras, bahasa, dan budaya dalam satu kesatuan bangsa.`,
        sitasiBab:
          "KepmenPANRB Nomor 674 Tahun 2026; UUD NRI Tahun 1945, Pasal 1 ayat (1), Pasal 36A, & Pasal 37 ayat (5)",
      },
      {
        id: "kerangka-utama",
        subjudul: "Peta Sila Pancasila, Lambang, dan Pasal Kunci UUD NRI 1945",
        kontenMarkdown: `Sebagian besar soal Empat konsensus kebangsaan di CAT BKN bertumpu pada dua keterampilan utama: pertama, ketepatan mengaitkan suatu kasus sosial-birokrasi dengan **sila Pancasila yang paling spesifik**; kedua, penguasaan **pasal-pasal strategis UUD NRI Tahun 1945** beserta kewenangan lembaga negara pasca-amendemen.

Dalam membedakan pengamalan sila Pancasila, peserta sering tertukar antara **Sila ke-2 (Kemanusiaan yang Adil dan Beradab)** dan **Sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia)**. Kuncinya adalah melihat cakupan dan fokus nilainya. Sila ke-2 menekankan penghormatan terhadap martabat manusia sebagai individu, kesetaraan hak asasi manusia, empati kemanusiaan, dan sikap tenggang rasa tanpa membeda-bedakan latar belakang. Sementara itu, Sila ke-5 menitikberatkan pada keseimbangan hak dan kewajiban dalam kehidupan bermasyarakat, pemerataan kesejahteraan, penghormatan terhadap hak milik orang lain, sikap hemat tidak bergaya hidup mewah, serta keberpihakan pada keadilan ekonomi dan layanan publik yang merata.

Pada aspek konstitusi, peserta juga wajib memahami sistem *checks and balances* antarlembaga negara setelah amendemen UUD NRI 1945. MPR tidak lagi berstatus lembaga tertinggi negara, melainkan sejajar dengan Presiden, DPR, DPD, BPK, MA, dan MK. Mahkamah Konstitusi (MK) berwenang menguji undang-undang terhadap UUD NRI 1945 (*judicial review*), memutus sengketa kewenangan lembaga negara, memutus pembubaran partai politik, dan memutus perselisihan hasil pemilu. Sementara Mahkamah Agung (MA) berwenang mengadili pada tingkat kasasi dan menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang.`,
        tabelRingkasan: {
          judul: "Ringkasan Sila Pancasila, Lambang, dan Pasal Strategis UUD NRI 1945",
          headers: ["Sila & Lambang", "Fokus Pengamalan Utama", "Pasal UUD NRI 1945 Terkait"],
          rows: [
            [
              "Sila 1: Bintang",
              "Kebebasan beribadah, toleransi antarumat beragama, dan tidak memaksakan keyakinan.",
              "Pasal 28E ayat (1) & Pasal 29 ayat (1)–(2) (Kebebasan beragama dan beribadah).",
            ],
            [
              "Sila 2: Rantai",
              "Penghormatan martabat manusia, anti-diskriminasi, empati kemanusiaan, dan penegakan HAM.",
              "Pasal 27 ayat (1) (Kesetaraan di hadapan hukum) & Pasal 28A–28J (Hak Asasi Manusia).",
            ],
            [
              "Sila 3: Pohon Beringin",
              "Persatuan di atas kepentingan golongan, cinta tanah air, dan merawat kebinekaan NKRI.",
              "Pasal 1 ayat (1) (NKRI), Pasal 25A (Negara kepulauan), Pasal 35–36B (Simbol negara).",
            ],
            [
              "Sila 4: Kepala Banteng",
              "Musyawarah mufakat, menghargai perbedaan pendapat, dan melaksanakan keputusan bersama.",
              "Pasal 1 ayat (2) (Kedaulatan rakyat), Pasal 2–3 (MPR), Pasal 19–22D (DPR & DPD).",
            ],
            [
              "Sila 5: Padi dan Kapas",
              "Pemerataan kesejahteraan, keseimbangan hak-kewajiban, hemat, dan kerja keras yang adil.",
              "Pasal 31 (Pendidikan), Pasal 33 (Perekonomian nasional), Pasal 34 (Fakir miskin & jaminan sosial).",
            ],
          ],
        },
        sitasiBab:
          "UUD NRI Tahun 1945, Pasal 1, Pasal 24A, Pasal 24C, Pasal 28A–28J, Pasal 29, Pasal 31, Pasal 33, & Pasal 34",
      },
      {
        id: "penerapan-kasus",
        subjudul: "Sinergi NKRI, Otonomi Daerah, dan Bhinneka Tunggal Ika",
        kontenMarkdown: `Dalam praktiknya, menjaga NKRI bukan berarti segala urusan harus dipusatkan secara kaku di ibu kota. Pasal 18 UUD NRI Tahun 1945 mengatur bahwa NKRI dibagi atas daerah-daerah provinsi, dan daerah provinsi itu dibagi atas kabupaten dan kota yang menjalankan **otonomi seluas-luasnya** berdasarkan asas desentralisasi, kecuali urusan pemerintahan yang oleh undang-undang ditentukan sebagai urusan pemerintah pusat (urusan absolut).

Berdasarkan UU Nomor 23 Tahun 2014 tentang Pemerintahan Daerah, terdapat **enam urusan pemerintahan absolut** yang sepenuhnya menjadi kewenangan pemerintah pusat: politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama. Di luar enam urusan tersebut, daerah memiliki ruang mengelola kebijakan sesuai potensi dan kearifan lokalnya, selama tidak bertentangan dengan peraturan yang lebih tinggi dan kepentingan umum nasional.

Di sinilah **Bhinneka Tunggal Ika** bertemu dengan tata kelola NKRI. Otonomi daerah memberi ruang bagi keragaman budaya dan inovasi lokal, namun tetap berada dalam satu koridor hukum nasional. Jika sebuah peraturan daerah justru memuat ketentuan yang diskriminatif terhadap kelompok warga tertentu atau menghambat arus barang dan mobilitas warga antardaerah, maka kebijakan tersebut bertentangan dengan semangat Bhinneka Tunggal Ika sekaligus merusak keutuhan NKRI. Bagi ASN, memahami batas antara kewenangan pusat-daerah dan prinsip persatuan dalam keragaman adalah bekal penting dalam menjalankan pelayanan lintas wilayah.`,
        sitasiBab:
          "UUD NRI Tahun 1945, Pasal 18 ayat (1)–(5); UU Nomor 23 Tahun 2014 tentang Pemerintahan Daerah, Pasal 10",
      },
      {
        id: "strategi-analisis",
        subjudul: "Strategi Bedah Soal Empat Konsensus Kebangsaan",
        kontenMarkdown: `Bobot soal Empat konsensus kebangsaan tergolong paling besar di subtes TWK, sehingga penguasaan strategi analisis di bab ini akan mendongkrak skor secara signifikan. Gunakan empat teknik praktis berikut saat mengerjakan soal.

Pertama, **uji pembeda Sila 2 vs Sila 5**. Jika kasus berfokus pada perlindungan korban kekerasan, penghormatan martabat, bantuan kemanusiaan bagi korban bencana tanpa pandang bulu, atau kesetaraan derajat manusia, jawab **Sila ke-2**. Jika kasus berfokus pada pemerataan pembangunan infrastruktur, bantuan sosial yang adil, larangan gaya hidup boros, perlindungan hak cipta/milik, atau keseimbangan hak dan kewajiban sosial-ekonomi, jawab **Sila ke-5**.

Kedua, **bedakan Sila 3 dan Sila 4 pada kasus rapat atau konflik kelompok**. Apabila inti cerita adalah proses pengambilan keputusan bersama, menerima hasil musyawarah dengan lapang dada, atau tidak memaksakan kehendak dalam forum, jawab **Sila ke-4**. Apabila inti cerita adalah menjaga keutuhan bangsa, menghentikan sentimen kedaerahan, atau mengutamakan persatuan di atas kepentingan golongan, jawab **Sila ke-3**.

Ketiga, **gunakan kata kunci kewenangan lembaga negara**. MK menguji *UU terhadap UUD*; MA menguji *peraturan di bawah UU terhadap UU*. Presiden mengajukan RUU dan membahasnya bersama DPR untuk mendapat persetujuan bersama (Pasal 20). BPK memeriksa pengelolaan dan tanggung jawab keuangan negara dan menyerahkan hasilnya kepada DPR, DPD, dan DPRD (Pasal 23E).

Keempat, **ingat 6 urusan absolut pusat** dengan jembatan keledai **Pol-Per-Ke-Yu-Mo-A** (Politik luar negeri, Pertahanan, Keamanan, Yustisi, Moneter/fiskal, Agama). Soal otonomi daerah hampir selalu menguji apakah suatu kebijakan masuk urusan pusat atau konkuren daerah.`,
      },
    ],
    contohTerpandu: [
      {
        soal: "(Simulasi kasus) Pemerintah pusat membangun jaringan internet dan fasilitas sekolah setara di wilayah kepulauan terluar agar anak-anak di daerah perbatasan memperoleh kualitas pendidikan yang sama dengan anak-anak di kota besar. Kebijakan pemerataan akses tersebut paling tepat mencerminkan pengamalan Pancasila, khususnya...",
        kesulitan: "mudah",
        langkahPengerjaan: [
          "Identifikasi fokus kebijakan: pemerataan infrastruktur pendidikan dan kesempatan kemajuan bagi seluruh wilayah.",
          "Cocokkan dengan nilai sila Pancasila: pemerataan kesejahteraan dan keadilan akses publik adalah inti Sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia).",
          "Hubungkan juga dengan pasal konstitusi: selaras dengan Pasal 31 (hak pendidikan) dan Pasal 33–34 UUD NRI 1945.",
        ],
        jawaban: "Sila kelima: Keadilan sosial bagi seluruh rakyat Indonesia.",
        alasanPengecohSalah:
          "Sila kedua lebih menyoroti penghormatan martabat dan hak asasi individu dalam relasi kemanusiaan, sedangkan pemerataan fasilitas publik dan kesejahteraan antardaerah secara spesifik merupakan wujud Sila kelima.",
      },
      {
        soal: "(Simulasi kasus) Sebuah asosiasi profesi merasa bahwa salah satu pasal dalam Peraturan Menteri yang baru diterbitkan bertentangan dengan Undang-Undang yang berada di atasnya. Berdasarkan UUD NRI Tahun 1945 pasca-amendemen, lembaga negara yang berwenang menguji Peraturan Menteri tersebut terhadap Undang-Undang adalah...",
        kesulitan: "sedang",
        langkahPengerjaan: [
          "Identifikasi objek yang diuji: Peraturan Menteri (peraturan perundang-undangan di bawah Undang-Undang).",
          "Identifikasi batu ujinya: Undang-Undang.",
          "Terapkan Pasal 24A ayat (1) UUD NRI 1945: pengujian peraturan perundang-undangan di bawah undang-undang terhadap undang-undang adalah kewenangan Mahkamah Agung (MA), bukan Mahkamah Konstitusi (MK).",
        ],
        jawaban: "Mahkamah Agung (MA) sesuai Pasal 24A ayat (1) UUD NRI Tahun 1945.",
        alasanPengecohSalah:
          "Mahkamah Konstitusi (MK) sering menjadi pengecoh utama, padahal MK hanya berwenang menguji Undang-Undang terhadap UUD NRI Tahun 1945 (Pasal 24C ayat (1)), bukan peraturan di bawah undang-undang.",
      },
      {
        soal: "(Simulasi kasus) Dalam rangka meningkatkan pendapatan asli daerah, seorang kepala daerah mengusulkan penerbitan peraturan daerah yang memberlakukan mata uang lokal khusus untuk transaksi pariwisata serta membentuk pengadilan adat yang keputusannya bersifat final menggantikan peradilan negeri. Ditinjau dari prinsip NKRI dan pembagian urusan pemerintahan, usulan tersebut tidak dapat dibenarkan karena...",
        kesulitan: "HOTS",
        langkahPengerjaan: [
          "Identifikasi dua substansi usulan: penerbitan mata uang lokal (urusan moneter) dan pembentukan peradilan yang menggantikan peradilan negara (urusan yustisi).",
          "Cocokkan dengan Pasal 10 UU Nomor 23 Tahun 2014 tentang Pemerintahan Daerah: moneter/fiskal nasional dan yustisi termasuk dalam enam urusan pemerintahan absolut yang sepenuhnya menjadi kewenangan pemerintah pusat.",
          "Tarik kesimpulan konstitusional: otonomi daerah berjalan dalam bingkai NKRI (Pasal 18 UUD NRI 1945), sehingga daerah tidak boleh melampaui urusan absolut pusat.",
        ],
        jawaban:
          "Urusan moneter dan yustisi merupakan urusan pemerintahan absolut pemerintah pusat sehingga tidak dapat diambil alih oleh pemerintah daerah dalam sistem NKRI.",
        alasanPengecohSalah:
          "Opsi yang menyatakan 'daerah bebas membuat kebijakan apa pun atas nama otonomi seluas-luasnya' salah karena otonomi daerah dibatasi oleh urusan absolut pemerintah pusat dan keutuhan NKRI.",
      },
    ],
    jebakanUmum: [
      {
        judul: "Tertukar Kewenangan Judicial Review antara MA dan MK",
        penjelasan:
          "Peserta sering menganggap semua pengujian peraturan perundang-undangan ditangani oleh Mahkamah Konstitusi.",
        caraMenghindari:
          "Ingat rumus cepat: UU vs UUD = MK (Pasal 24C); di bawah UU (PP, Perpres, Permen, Perda) vs UU = MA (Pasal 24A).",
      },
      {
        judul: "Salah Membedakan Pengamalan Sila ke-2 dan Sila ke-5",
        penjelasan:
          "Keduanya sama-sama memuat kata 'adil', sehingga peserta mudah terkecoh pada soal studi kasus sosial.",
        caraMenghindari:
          "Sila 2 = adil terhadap martabat dan hak asasi manusia secara personal/kemanusiaan; Sila 5 = adil secara sosial-ekonomi, pemerataan kesejahteraan, dan keseimbangan hak-kewajiban.",
      },
      {
        judul: "Mengira Pembukaan UUD NRI 1945 Dapat Diamendemen oleh MPR",
        penjelasan:
          "Karena mengetahui UUD 1945 pernah diamendemen empat kali, sebagian peserta mengira Pembukaannya juga ikut diubah.",
        caraMenghindari:
          "Yang diamendemen hanya pasal-pasal (batang tubuh). Pembukaan UUD NRI 1945 tidak diubah dan bentuk NKRI dikunci tidak dapat diubah oleh Pasal 37 ayat (5).",
      },
      {
        judul: "Menggunakan Istilah Lama yang Tidak Sesuai Kisi-Kisi 2026",
        penjelasan:
          "Peserta yang belajar dari rangkuman usang kadang bingung dengan penamaan topik resmi terbaru.",
        caraMenghindari:
          "Selalu pahami keempat elemen (Pancasila, UUD NRI 1945, NKRI, Bhinneka Tunggal Ika) sebagai satu kesatuan topik resmi 'Empat konsensus kebangsaan' sesuai KepmenPANRB Nomor 674 Tahun 2026.",
      },
    ],
    trikCepat: [
      "Hafalkan 6 urusan absolut pusat: Pol-Per-Ke-Yu-Mo-A (Politik luar negeri, Pertahanan, Keamanan, Yustisi, Moneter/fiskal, Agama).",
      "Ingat kode MK vs MA: MK = UU terhadap UUD (Pasal 24C); MA = Peraturan di bawah UU terhadap UU (Pasal 24A).",
      "Beda Sila 2 dan Sila 5: Sila 2 fokus martabat manusia & empati kemanusiaan; Sila 5 fokus pemerataan kesejahteraan & keadilan sosial-ekonomi.",
      "Pasal 37 ayat (5) UUD NRI 1945 adalah 'gembok konstitusi': bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan.",
      "Tiga dimensi ideologi terbuka Pancasila: Nilai Dasar (sila), Nilai Instrumental (aturan/UU), dan Nilai Praksis (tindakan sehari-hari).",
    ],
    rangkumanSatuMenit:
      "Empat konsensus kebangsaan terdiri atas Pancasila (dasar negara dan ideologi terbuka), UUD NRI Tahun 1945 (hukum dasar tertinggi dengan Pembukaan yang tetap dan batang tubuh hasil 4 kali amendemen), NKRI (bentuk negara kesatuan yang tidak dapat diubah sesuai Pasal 37 ayat (5) dengan otonomi daerah di luar 6 urusan absolut pusat), serta Bhinneka Tunggal Ika (semboyan persatuan dalam kemajemukan pada Pasal 36A). Penguasaan pembedaan sila Pancasila, kewenangan lembaga negara (terutama MA vs MK), dan batas kewenangan pusat-daerah menjadi kunci menaklukkan soal TWK bertopik ini.",
    kartuIngat: [
      {
        depan: "Sebutkan enam urusan pemerintahan absolut yang menjadi kewenangan pemerintah pusat!",
        belakang:
          "Politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama (Pasal 10 UU Nomor 23 Tahun 2014).",
      },
      {
        depan: "Apa isi Pasal 37 ayat (5) UUD NRI Tahun 1945?",
        belakang:
          "Khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan.",
      },
      {
        depan: "Apa perbedaan kewenangan uji materiil antara MK dan MA?",
        belakang:
          "MK menguji Undang-Undang terhadap UUD NRI 1945 (Pasal 24C); MA menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang (Pasal 24A).",
      },
      {
        depan: "Dari kitab apakah semboyan Bhinneka Tunggal Ika berasal dan di pasal berapa ia diatur dalam UUD NRI 1945?",
        belakang: "Berasal dari Kitab Sutasoma karya Mpu Tantular dan diatur dalam Pasal 36A UUD NRI Tahun 1945.",
      },
    ],
    latihanMiniIds: [
      "empat-konsensus-kebangsaan-01",
      "empat-konsensus-kebangsaan-02",
      "empat-konsensus-kebangsaan-03",
      "empat-konsensus-kebangsaan-04",
      "empat-konsensus-kebangsaan-05",
    ],
    topikTerkaitBerikutnya: "bahasa-indonesia",
    sumber: [
      {
        judul: "Keputusan Menteri PANRB Nomor 674 Tahun 2026 tentang Nilai Ambang Batas dan Materi Seleksi Kompetensi Dasar Pengadaan PNS",
        lembagaPenerbit: "Kementerian Pendayagunaan Aparatur Negara dan Reformasi Birokrasi",
        nomorDanTahun: "KepmenPANRB Nomor 674 Tahun 2026",
        isPrimer: true,
        dipakaiDiBab: ["konsep-inti", "strategi-analisis"],
      },
      {
        judul: "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945",
        lembagaPenerbit: "Majelis Permusyawaratan Rakyat Republik Indonesia",
        nomorDanTahun: "UUD NRI Tahun 1945 (Pasal 1, 18, 24A, 24C, 28A–28J, 36A, 37)",
        isPrimer: true,
        dipakaiDiBab: ["konsep-inti", "kerangka-utama", "penerapan-kasus"],
      },
      {
        judul: "Undang-Undang tentang Pemerintahan Daerah",
        lembagaPenerbit: "Pemerintah Republik Indonesia",
        nomorDanTahun: "UU Nomor 23 Tahun 2014",
        isPrimer: true,
        dipakaiDiBab: ["penerapan-kasus", "strategi-analisis"],
      },
    ],
  },
  {
    id: "bahasa-indonesia",
    subtes: "TWK",
    topik: "Bahasa Indonesia",
    judul: "Bahasa Indonesia: Kaidah Ejaan, Kalimat Efektif, dan Pemahaman Wacana Dinas",
    estimasiMenitBaca: 12,
    tujuanBelajar:
      "Setelah mempelajari materi ini, peserta mampu memahami kedudukan bahasa Indonesia dalam konstitusi dan undang-undang, menerapkan kaidah ejaan (PUEBI/EYD V) dan kosakata baku sesuai KBBI, menyusun serta mengoreksi kalimat efektif, serta menentukan ide pokok dan simpulan paragraf secara cepat untuk menjawab soal TWK sesuai KepmenPANRB Nomor 674 Tahun 2026.",
    isiBab: [
      {
        id: "konsep-inti",
        subjudul: "Kedudukan Bahasa Indonesia dan Ruang Lingkup Uji TWK 2026",
        kontenMarkdown: `Bahasa Indonesia memiliki dua kedudukan historis sekaligus konstitusional yang sangat mendasar. Pertama, sebagai **bahasa persatuan** sejak diikrarkan dalam Sumpah Pemuda 28 Oktober 1928, yang menjembatani komunikasi antarsuku bangsa di seluruh Nusantara. Kedua, sebagai **bahasa resmi kenegaraan** sebagaimana ditegaskan dalam **Pasal 36 UUD NRI Tahun 1945** (*"Bahasa Negara ialah Bahasa Indonesia"*) dan dijabarkan lebih lanjut dalam **UU Nomor 24 Tahun 2009** tentang Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan.

Dalam UU Nomor 24 Tahun 2009 (Pasal 26–39), bahasa Indonesia wajib digunakan dalam peraturan perundang-undangan, dokumen resmi negara, pidato resmi pejabat, bahasa pengantar pendidikan nasional, pelayanan administrasi publik di instansi pemerintah, serta nota kesepahaman lembaga negara. Bagi seorang calon ASN, penguasaan bahasa Indonesia yang baik dan benar bukan sekadar urusan estetika, melainkan kompetensi kerja harian agar surat dinas, telaahan staf, laporan kebijakan, dan komunikasi publik tidak menimbulkan multitafsir hukum.

Berdasarkan KepmenPANRB Nomor 674 Tahun 2026, topik **Bahasa Indonesia** pada subtes TWK bertujuan mengukur kemampuan peserta menggunakan bahasa Indonesia sebagai bahasa persatuan yang sangat penting kedudukannya dalam kehidupan bermasyarakat, berbangsa, dan bernegara. Di ruang ujian CAT BKN, kompetensi ini diuji melalui empat klaster soal utama: ketepatan **ejaan dan tanda baca** (berpedoman pada PUEBI/EYD Edisi V), ketepatan **kata baku** (berpedoman pada KBBI), penyusunan **kalimat efektif**, serta **pemahaman bacaan** (menentukan ide pokok, kalimat utama, maksud tersirat, dan simpulan paragraf).`,
        sitasiBab:
          "KepmenPANRB Nomor 674 Tahun 2026; UUD NRI Tahun 1945, Pasal 36; UU Nomor 24 Tahun 2009, Pasal 25–39",
      },
      {
        id: "kerangka-utama",
        subjudul: "Kaidah Ejaan (PUEBI/EYD V) dan Kosakata Baku KBBI",
        kontenMarkdown: `Kesalahan ejaan yang paling kerap diujikan dalam TWK meliputi pemakaian **huruf kapital**, **penulisan kata depan vs imbuhan**, **penulisan unsur serapan dan kata baku**, serta **tanda baca koma dan titik koma**.

Pada **huruf kapital**, nama jabatan atau pangkat ditulis kapital apabila diikuti nama orang atau dipakai sebagai pengganti nama orang tertentu, nama instansi, atau nama tempat (misalnya: *Gubernur Jawa Barat*, *Menteri Keuangan*). Namun, apabila berdiri sendiri tanpa diikuti nama, huruf awal jabatan ditulis kecil (misalnya: *Rapat itu dihadiri beberapa gubernur dan bupati*). Demikian pula nama geografi: ditulis kapital jika menjadi nama diri (*Sungai Musi*, *Selat Sunda*), tetapi ditulis kecil jika sekadar penunjuk jenis atau bukan nama diri (*berlayar ke teluk*, *gula jawa*, *kacang bogor*).

Pada **kata depan (*di, ke, dari*) versus imbuhan (*di-*)**, aturannya sederhana: jika menunjukkan tempat atau arah, tulis **terpisah** (*di kantor*, *ke daerah*, *dari pusat*); jika membentuk kata kerja pasif yang bisa diubah menjadi bentuk aktif *me-*, tulis **serangkai** (*dilaporkan* ↔ *melaporkan*, *ditetapkan* ↔ *menetapkan*).

Sementara itu, **tanda koma (,)** wajib dipakai sebelum kata penghubung pertentangan seperti *tetapi*, *melainkan*, dan *sedangkan* (intrakalimat), serta setelah ungkapan penghubung antarkalimat di awal kalimat seperti *Oleh karena itu,*, *Namun,*, *Meskipun demikian,*, dan *Selain itu,*. Namun, tanda koma tidak digunakan sebelum kata *bahwa* atau sebelum anak kalimat yang mengikuti induk kalimat.`,
        tabelRingkasan: {
          judul: "Daftar Kata Baku vs Tidak Baku yang Sering Muncul di TWK (Sesuai KBBI)",
          headers: ["Kata Baku (KBBI)", "Bentuk Tidak Baku (Hindari)", "Catatan Kaidah / Contoh Pakai"],
          rows: [
            ["aktivitas", "aktifitas", "Serapan dari -ity/-iteit berakhiran -itas dengan huruf v."],
            ["analisis", "analisa", "Akhiran serapan -ysis dibakukan menjadi -isis."],
            ["apotek", "apotik", "Kata baku untuk tempat layanan obat sesuai KBBI."],
            ["asas", "azas", "Digunakan dalam 'asas pemerintahan yang baik'."],
            ["atlet", "atlit", "Vokal e dipertahankan sesuai bentuk baku KBBI."],
            ["efektif", "efektip", "Serapan berakhiran -ive dibakukan menjadi -if."],
            ["hakikat", "hakekat", "Serapan bahasa Arab yang dibakukan dengan vokal i."],
            ["hierarki", "hirarki", "Sering muncul pada materi tata urutan peraturan."],
            ["izin", "ijin", "Konsonan z dipertahankan (perizinan, mengizinkan)."],
            ["karier", "karir", "Ditulis dengan ie sesuai ejaan baku KBBI."],
            ["nasihat", "nasehat", "Bentuk baku memakai huruf i (menasihati)."],
            ["praktik", "praktek", "Kata benda baku memakai i (mempraktikkan)."],
            ["risiko", "resiko", "Bentuk baku memakai huruf i (berisiko)."],
            ["sistem", "sistim", "Bentuk baku memakai huruf e (sistematis)."],
            ["ubah", "rubah", "Kata dasar 'ubah' → 'mengubah', bukan 'merubah'."],
          ],
        },
        sitasiBab:
          "Pedoman Umum Ejaan Bahasa Indonesia (PUEBI) / EYD Edisi V & Kamus Besar Bahasa Indonesia (KBBI), Badan Pengembangan dan Pembinaan Bahasa",
      },
      {
        id: "penerapan-kasus",
        subjudul: "Syarat Kalimat Efektif dan Analisis Paragraf Dinas",
        kontenMarkdown: `**Kalimat efektif** adalah kalimat yang mampu menyampaikan gagasan penulis secara tepat, jelas, dan mudah dipahami pembaca sesuai kaidah tata bahasa. Dalam soal TWK, kalimat tidak efektif biasanya melanggar salah satu dari enam syarat utama berikut:

1. **Kesepadanan struktur**: kalimat minimal memiliki **subjek (S)** dan **predikat (P)** yang jelas. Kesalahan paling umum adalah meletakkan kata depan (*bagi, dalam, kepada, untuk*) di depan subjek sehingga subjek hilang. Contoh salah: *"Bagi seluruh peserta ujian wajib membawa kartu identitas."* Perbaikan: *"Seluruh peserta ujian wajib membawa kartu identitas."*
2. **Kehematan kata (anti-pleonasme)**: hindari pengulangan makna yang mubazir, seperti *"agar supaya"*, *"sangat penting sekali"*, *"para bapak-bapak"*, *"naik ke atas"*, atau *"banyak pegawai-pegawai"*.
3. **Kesejajaran bentuk (paralelisme)**: unsur yang dirinci dalam satu kalimat harus menggunakan bentuk gramatikal yang setara. Contoh salah: *"Tugas panitia meliputi pendaftaran peserta, menyusun jadwal, dan evaluasi kegiatan."* Perbaikan: *"Tugas panitia meliputi pendaftaran peserta, penyusunan jadwal, dan evaluasi kegiatan."*
4. **Ketegasan dan kelogisan makna**: kalimat harus masuk akal secara logika bahasa. Contoh tidak logis: *"Waktu dan tempat kami persilakan."* Yang dipersilakan seharusnya orangnya (*"Kepada Bapak Kepala Dinas, kami persilakan"*), bukan waktu dan tempatnya.
5. **Kecermatan pilihan kata (diksi)**: hindari kata yang menimbulkan makna ganda (ambigu) atau tidak tepat konteks, seperti membedakan *masing-masing* (tidak diikuti kata benda) dan *tiap-tiap* (diikuti kata benda).

Selain kalimat efektif, peserta juga akan menghadapi paragraf bacaan panjang sepanjang 6–10 baris. Untuk menemukan **ide pokok (gagasan utama)** secara cepat, kenali pola paragrafnya: **deduktif** (kalimat utama di awal paragraf, lalu diikuti penjelasan/contoh), **induktif** (rincian terlebih dahulu, lalu simpulan di kalimat akhir yang sering ditandai *jadi, oleh karena itu, dengan demikian*), atau **campuran** (awal dan ditegaskan kembali di akhir). Ide pokok selalu lebih umum daripada kalimat penjelas dan merangkum seluruh isi paragraf, bukan hanya satu detail kecil.`,
        sitasiBab:
          "Tata Bahasa Baku Bahasa Indonesia & PUEBI, Badan Pengembangan dan Pembinaan Bahasa",
      },
      {
        id: "strategi-analisis",
        subjudul: "Strategi Cepat Menaklukkan Soal Bahasa Indonesia di CAT BKN",
        kontenMarkdown: `Soal Bahasa Indonesia pada TWK sering terasa memakan waktu karena teks bacaannya cukup panjang. Padahal, dengan teknik pemindaian yang tepat, soal Bahasa Indonesia justru menjadi lumbung poin yang sangat stabil karena jawabannya berbasis kaidah objektif.

Teknik pertama adalah **baca pertanyaan terlebih dahulu sebelum membaca teks**. Jika soal hanya menanyakan perbaikan kalimat nomor (3) atau kata tidak baku pada kalimat nomor (4), Anda tidak perlu membaca seluruh paragraf dari awal. Langsung lompat ke kalimat yang ditunjuk agar menghemat 20–30 detik per soal.

Teknik kedua adalah **gunakan uji subjek-predikat dan uji mubazir** untuk soal kalimat efektif. Coret langsung opsi yang diawali kata depan (*dalam, bagi, untuk, kepada*) tanpa tanda koma pemisah keterangan, atau yang memuat pasangan pleonasme (*para hadirin sekalian*, *demi untuk*, *hanya ... saja*).

Teknik ketiga untuk soal **ide pokok dan simpulan**: baca kalimat pertama dan kalimat terakhir paragraf terlebih dahulu. Periksa apakah kalimat kedua berfungsi menjelaskan kalimat pertama (ditandai kata rujukan *hal tersebut, ini, mereka, misalnya*). Jika ya, paragraf bersifat deduktif dan ide pokok berada di kalimat pertama. Pastikan opsi jawaban tidak terlalu sempit (hanya menyebut satu contoh) dan tidak terlalu luas (menambahkan informasi yang sama sekali tidak dibahas dalam teks).`,
      },
    ],
    contohTerpandu: [
      {
        soal: "(Simulasi kasus) Perhatikan kalimat berikut: 'Dalam rapat koordinasi tersebut membahas mengenai perbaikan sistim perijinan yang efektif dan efisien.' Perbaikan yang paling tepat agar kalimat tersebut menjadi kalimat efektif dan sesuai kaidah KBBI adalah...",
        kesulitan: "mudah",
        langkahPengerjaan: [
          "Cek struktur subjek-predikat: kata 'Dalam' di awal membuat kalimat kehilangan subjek (menjadi keterangan semua). Hilangkan kata 'Dalam' atau ubah verba 'membahas' menjadi pasif 'dibahas'.",
          "Cek kehematan kata: verba transitif 'membahas' langsung diikuti objek tanpa kata 'mengenai'.",
          "Cek kata baku KBBI: 'sistim' tidak baku → 'sistem'; 'perijinan' tidak baku → 'perizinan'.",
        ],
        jawaban:
          "Rapat koordinasi tersebut membahas perbaikan sistem perizinan yang efektif dan efisien.",
        alasanPengecohSalah:
          "Opsi yang masih mempertahankan kata 'Dalam ... membahas' tetap tidak bersubjek. Opsi yang membiarkan kata 'membahas mengenai' atau ejaan 'sistim/perijinan' melanggar kehematan kata dan kaidah KBBI.",
      },
      {
        soal: "(Simulasi kasus) Manakah penggunaan huruf kapital dan tanda baca yang paling tepat sesuai kaidah PUEBI/EYD Edisi V? A) Presiden meresmikan jembatan baru di pulau Sumatra pada hari senin. B) Meskipun demikian ia tetap menyelesaikan laporan untuk Gubernur. C) Oleh karena itu, seluruh pegawai harus mematuhi asas keterbukaan informasi publik. D) Kegiatan itu diikuti oleh beberapa Menteri dan gubernur dari berbagai Provinsi. E) Kami membeli gula Jawa dan jeruk Bali di pasar tradisional.",
        kesulitan: "sedang",
        langkahPengerjaan: [
          "Evaluasi A: 'pulau Sumatra' seharusnya 'Pulau Sumatra' dan 'senin' seharusnya 'Senin'. Salah.",
          "Evaluasi B: ungkapan antarkalimat 'Meskipun demikian' wajib diikuti koma, dan 'Gubernur' tanpa nama orang/daerah seharusnya huruf kecil 'gubernur'. Salah.",
          "Evaluasi C: 'Oleh karena itu,' memakai koma dengan tepat, 'asas' baku, dan semua huruf kapital sesuai kaidah. Benar.",
          "Evaluasi D & E: 'Menteri' dan 'Provinsi' tanpa nama seharusnya huruf kecil; 'gula Jawa' dan 'jeruk Bali' adalah nama jenis, seharusnya 'gula jawa' dan 'jeruk bali'. Salah.",
        ],
        jawaban:
          "C) Oleh karena itu, seluruh pegawai harus mematuhi asas keterbukaan informasi publik.",
        alasanPengecohSalah:
          "Pengecoh E sering mengecoh peserta karena mengira setiap nama daerah selalu kapital, padahal nama daerah yang menjadi penunjuk jenis barang/pangan ditulis dengan huruf kecil.",
      },
      {
        soal: "(Simulasi kasus) Bacalah paragraf berikut: 'Transformasi digital di lingkungan instansi pemerintah tidak cukup diukur dari banyaknya aplikasi yang diluncurkan. Di berbagai daerah, ratusan aplikasi justru berjalan sendiri-sendiri tanpa integrasi data sehingga menyulitkan warga yang harus mengisi data berulang kali. Oleh karena itu, penyederhanaan layanan melalui satu portal terpadu dan interoperabilitas data menjadi kebutuhan mendesak agar digitalisasi benar-benar mempermudah pelayanan publik.' Gagasan utama paragraf tersebut adalah...",
        kesulitan: "HOTS",
        langkahPengerjaan: [
          "Perhatikan struktur paragraf: kalimat (1) menyatakan premis awal tentang kekurangan indikator jumlah aplikasi; kalimat (2) memberi bukti/masalah di lapangan; kalimat (3) diawali penanda simpulan 'Oleh karena itu,' yang merangkum inti pesan paragraf.",
          "Identifikasi pola paragraf: paragraf berpola induktif (simpulan sekaligus kalimat utama berada di akhir paragraf).",
          "Sarikan inti kalimat utama secara ringkas tanpa menambah informasi di luar teks: perlunya penyederhanaan layanan melalui portal terpadu dan integrasi/interoperabilitas data demi memudahkan pelayanan publik.",
        ],
        jawaban:
          "Pentingnya penyederhanaan layanan digital melalui portal terpadu dan integrasi data agar pelayanan publik benar-benar mudah bagi masyarakat.",
        alasanPengecohSalah:
          "Opsi yang hanya menyebut 'warga kesulitan mengisi data berulang kali' terlalu sempit karena hanya mengambil kalimat penjelas nomor (2). Opsi yang menyebut 'penghapusan seluruh aplikasi daerah' terlalu ekstrem dan menyimpang dari isi teks.",
      },
    ],
    jebakanUmum: [
      {
        judul: "Mengira Kata 'Namun' Sama Penggunaannya dengan 'Tetapi'",
        penjelasan:
          "Peserta sering menulis 'namun' di tengah kalimat sebagai kata hubung intrakalimat.",
        caraMenghindari:
          "Ingat aturan PUEBI: 'Namun,' dipakai di awal kalimat (antarkalimat) diikuti koma; ', tetapi' dipakai di tengah kalimat (intrakalimat) didahului koma.",
      },
      {
        judul: "Terjebak Kata Tidak Baku yang Populer di Percakapan Sehari-hari",
        penjelasan:
          "Kata seperti 'analisa', 'praktek', 'resiko', 'ijin', dan 'merubah' sangat sering terdengar sehingga terasa benar.",
        caraMenghindari:
          "Biasakan mengecek dan menghafal daftar kata baku KBBI yang sering keluar: analisis, praktik, risiko, izin, mengubah, asas, hierarki, aktivitas.",
      },
      {
        judul: "Salah Menggunakan Huruf Kapital pada Nama Jabatan dan Nama Jenis",
        penjelasan:
          "Banyak peserta mengkapitalkan semua kata 'menteri', 'gubernur', atau nama daerah pada makanan seperti 'pisang ambon'.",
        caraMenghindari:
          "Jabatan kapital hanya jika diikuti nama orang/instansi/daerah tertentu. Nama daerah pada nama jenis makanan/barang (gula jawa, batik pekalongan sebagai jenis) ditulis huruf kecil.",
      },
      {
        judul: "Memilih Kalimat Penjelas sebagai Ide Pokok",
        penjelasan:
          "Saat membaca cepat, peserta kadang terpikat pada kalimat yang mengandung angka atau contoh mencolok.",
        caraMenghindari:
          "Ide pokok bersifat umum dan memayungi seluruh kalimat lain. Kalimat berisi contoh, data rincian, atau sebab spesifik hanyalah kalimat penjelas.",
      },
    ],
    trikCepat: [
      "Baca soalnya dulu baru baca teksnya—hemat waktu hingga 30 detik pada soal wacana panjang.",
      "Uji kalimat efektif dalam 3 detik: (1) ada subjek tanpa kata depan di awalnya, (2) tidak ada kata mubazir (agar supaya, para bapak-bapak), (3) bentuk rincian sejajar.",
      "Ingat rumus koma kata hubung: 'Namun,' (awal kalimat + koma); ', tetapi' / ', sedangkan' / ', melainkan' (koma sebelum kata hubung).",
      "Uji 'di' pisah vs gabung: bisa diganti 'me-' → gabung (ditulis ↔ menulis); menunjukkan tempat → pisah (di kantor).",
      "Untuk soal simpulan/ide pokok, jangan pernah memilih opsi yang memuat informasi baru di luar teks meskipun pernyataan itu benar di dunia nyata.",
    ],
    rangkumanSatuMenit:
      "Bahasa Indonesia berkedudukan sebagai bahasa persatuan (Sumpah Pemuda 1928) sekaligus bahasa resmi kenegaraan (Pasal 36 UUD NRI 1945 dan UU Nomor 24 Tahun 2009). Dalam SKD CPNS 2026, materi Bahasa Indonesia menguji penguasaan kaidah PUEBI/EYD V (huruf kapital, kata depan vs imbuhan, tanda baca), kosakata baku KBBI (analisis, praktik, risiko, izin, hierarki, asas, mengubah), kalimat efektif (bersubjek-predikat jelas, hemat kata, sejajar, dan logis), serta kemampuan menangkap ide pokok dan simpulan paragraf secara cermat tanpa terkecoh informasi di luar teks.",
    kartuIngat: [
      {
        depan: "Apa perbedaan penggunaan kata 'namun' dan 'tetapi' menurut kaidah PUEBI?",
        belakang:
          "'Namun' adalah konjungsi antarkalimat (ditulis di awal kalimat dan diikuti koma: Namun, ...), sedangkan 'tetapi' adalah konjungsi intrakalimat (ditulis di tengah kalimat dan didahului koma: ..., tetapi ...).",
      },
      {
        depan: "Mana bentuk baku KBBI: analisa/analisis, praktek/praktik, merubah/mengubah, resiko/risiko?",
        belakang: "Bentuk bakunya adalah: analisis, praktik, mengubah, dan risiko.",
      },
      {
        depan: "Mengapa kalimat 'Bagi seluruh peserta harap berkumpul di aula' tidak efektif?",
        belakang:
          "Karena kata depan 'Bagi' di awal kalimat menghilangkan fungsi subjek (kesalahan kesepadanan struktur). Perbaikannya: 'Seluruh peserta harap berkumpul di aula.'",
      },
      {
        depan: "Apa dasar hukum kedudukan Bahasa Indonesia dalam UUD NRI Tahun 1945 dan undang-undang terkait?",
        belakang:
          "Pasal 36 UUD NRI Tahun 1945 dan UU Nomor 24 Tahun 2009 tentang Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan.",
      },
    ],
    latihanMiniIds: [
      "bahasa-indonesia-01",
      "bahasa-indonesia-02",
      "bahasa-indonesia-03",
      "bahasa-indonesia-04",
      "bahasa-indonesia-05",
    ],
    topikTerkaitBerikutnya: "silogisme",
    sumber: [
      {
        judul: "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945",
        lembagaPenerbit: "Majelis Permusyawaratan Rakyat Republik Indonesia",
        nomorDanTahun: "UUD NRI Tahun 1945 (Pasal 36)",
        isPrimer: true,
        dipakaiDiBab: ["konsep-inti"],
      },
      {
        judul: "Undang-Undang tentang Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan",
        lembagaPenerbit: "Pemerintah Republik Indonesia",
        nomorDanTahun: "UU Nomor 24 Tahun 2009",
        isPrimer: true,
        dipakaiDiBab: ["konsep-inti"],
      },
      {
        judul: "Pedoman Umum Ejaan Bahasa Indonesia (PUEBI) / Ejaan Bahasa Indonesia yang Disempurnakan Edisi V & Kamus Besar Bahasa Indonesia (KBBI)",
        lembagaPenerbit: "Badan Pengembangan dan Pembinaan Bahasa, Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi",
        nomorDanTahun: "EYD Edisi V & KBBI",
        isPrimer: true,
        dipakaiDiBab: ["kerangka-utama", "penerapan-kasus", "strategi-analisis"],
      },
    ],
  },
];
