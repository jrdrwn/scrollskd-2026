import type { LearningMaterial } from "@/types/material";

export const MATERI_TIU_FIGURAL: LearningMaterial[] = [
  {
    id: "serial",
    subtes: "TIU",
    topik: "Serial",
    judul: "Figural Serial: Membaca Pola Perubahan Berkelanjutan",
    estimasiMenitBaca: 8,
    tujuanBelajar:
      "Setelah mempelajari materi ini, peserta mampu mengidentifikasi kaidah transformasi visual dalam deret gambar berurutan—meliputi rotasi, refleksi, penambahan atau pengurangan elemen, perubahan arsir atau warna, pergeseran posisi, hingga kombinasi dua aturan sekaligus—serta memprediksi gambar berikutnya secara sistematis dan akurat sesuai standar TIU Figural pada KepmenPANRB Nomor 674 Tahun 2026.",
    isiBab: [
      {
        id: "konsep-inti",
        subjudul: "Hakikat Penalaran Figural Serial dalam TIU 2026",
        kontenMarkdown: `Tes Figural **Serial** pada subtes Tes Intelegensi Umum (TIU) berdasarkan **KepmenPANRB Nomor 674 Tahun 2026** dirancang untuk mengukur kemampuan individu dalam melihat pola hubungan dalam bentuk gambar yang bergerak secara berkesinambungan dari satu bingkai ke bingkai berikutnya. Secara psikometris, penalaran serial merupakan manifestasi dari *fluid intelligence* (kecerdasan cair), yaitu kapasitas bernalar secara abstrak dan induktif terhadap rangsangan nonverbal tanpa bergantung pada hafalan pengetahuan verbal atau rumus matematis yang rumit.

Pada soal figural serial, peserta disajikan rangkaian tiga hingga empat kotak gambar yang tersusun berurutan dari kiri ke kanan, diikuti satu kotak kosong bertanda tanya. Tugas utama peserta adalah mengekstrak aturan perubahan (transformasi) yang menghubungkan Gambar 1 ke Gambar 2, menguji konsistensi aturan tersebut dari Gambar 2 ke Gambar 3 dan Gambar 3 ke Gambar 4, lalu memproyeksikan aturan yang sama untuk menentukan wujud Gambar 5.

Kesalahan terbesar pemula adalah memandang setiap kotak sebagai satu gambar utuh yang "terasa cocok" secara intuisi. Padahal, setiap kotak dalam soal serial sejatinya tersusun dari beberapa **atribut independen** yang dapat berubah secara terpisah: bentuk geometri dasar, arah hadap (orientasi), posisi spasial di dalam bingkai, jumlah komponen, serta gaya isian atau arsir (*fill*). Dengan membedah satu atribut per satu langkah, pola yang awalnya tampak rumit akan berubah menjadi urutan mekanis yang pasti dan dapat diverifikasi secara objektif.

Dalam konstruksi soal CAT BKN mutakhir, deret serial tidak selalu berupa perubahan konstan satu langkah (seperti +90° terus-menerus). Pola juga dapat berbentuk **deret bertingkat** (misalnya sudut rotasi bertambah 45°, 90°, 135°), **pola selang-seling** (Gambar 1 berelasi dengan Gambar 3, sedangkan Gambar 2 berelasi dengan Gambar 4), atau **pola siklik** yang kembali ke posisi awal setelah tiga atau empat langkah. Memahami ragam struktur deret ini menjadi fondasi sebelum memetakan jenis transformasinya.`,
        sitasiBab: "KepmenPANRB Nomor 674 Tahun 2026; Gregory, Psychological Testing (2014)",
      },
      {
        id: "kerangka-utama",
        subjudul: "Enam Jenis Transformasi Utama dalam Figural Serial",
        kontenMarkdown: `Seluruh variasi soal figural serial pada dasarnya dibangun dari enam mekanisme transformasi baku. Mengenali keenam mekanisme ini sejak detik pertama membaca soal akan memangkas waktu analisis secara signifikan.

1. **Rotasi (Perputaran Sudut)**
   Objek berputar terhadap titik pusatnya atau terhadap pusat bingkai, baik searah jarum jam (*clockwise*, CW) maupun berlawanan arah jarum jam (*counter-clockwise*, CCW). Sudut yang paling lazim digunakan adalah 45°, 90°, 135°, dan 180°. Pada tingkat sedang hingga sulit, besar sudut putar dapat berubah secara progresif, misalnya berputar 45° dari kotak 1 ke 2, lalu 90° dari kotak 2 ke 3, kemudian 135° dari kotak 3 ke 4.

2. **Refleksi / Cermin (Pencerminan)**
   Objek dibalik secara horizontal (kiri menjadi kanan, seolah bercermin pada sumbu vertikal) atau vertikal (atas menjadi bawah, seolah bercermin pada sumbu horizontal). Berbeda dari rotasi 180°, refleksi mempertahankan salah satu sumbu tetap sama sementara sumbu lainnya berbalik arah. Pada serial, refleksi sering hadir secara bergantian: horizontal pada langkah ganjil, lalu vertikal pada langkah genap.

3. **Penambahan atau Pengurangan Elemen**
   Jumlah bagian di dalam kotak bertambah atau berkurang mengikuti pola hitung tertentu. Wujudnya bisa berupa pertambahan titik satelit (1, 2, 3, 4), penambahan garis penyusun bangun, atau peningkatan jumlah sisi poligon (segitiga → persegi → segilima → segienam). Sebaliknya, pengurangan elemen mengikis bagian gambar secara bertahap hingga tersisa satu komponen inti.

4. **Perubahan Warna dan Arsir (\`solid\`, \`outline\`, \`striped\`, \`half\`)**
   Gaya isian objek berubah mengikuti siklus tertentu. Empat variasi standar yang paling sering muncul adalah blok penuh (\`solid\`), garis tepi kosong (\`outline\`), arsiran garis sejajar (\`striped\`), dan terisi separuh (\`half\`). Perubahan arsir dapat terjadi secara serentak pada seluruh bangun ataupun berpindah dari satu bagian ke bagian lainnya secara bergilir.

5. **Pergeseran Posisi (Translasi Spasial)**
   Objek berpindah tempat di dalam bingkai tanpa harus mengubah bentuknya. Lintasan yang umum dipakai meliputi pergerakan menyusuri empat sudut bingkai searah atau berlawanan jarum jam, pergerakan maju-mundur sepanjang diagonal, serta langkah melompat (misalnya 1 sisi, lalu 2 sisi, lalu 3 sisi sepanjang tepi kotak).

6. **Gabungan Dua Aturan Sekaligus (Transformasi Ganda)**
   Pada soal kategori sulit dan HOTS, satu kotak memuat dua aturan yang berjalan bersamaan. Bentuknya dapat berupa **satu objek dengan dua perubahan** (contoh: panah berputar 90° searah jarum jam sekaligus berganti arsir \`solid\` → \`outline\` → \`striped\` → \`half\`) atau **dua objek independen** (contoh: bangun utama di tengah berotasi sementara titik kecil di tepi bergerak mengelilingi sudut kotak).`,
        tabelRingkasan: {
          judul: "Matriks Enam Transformasi Figural Serial",
          headers: ["Jenis Transformasi", "Ciri Visual Utama", "Contoh Pola Umum"],
          rows: [
            ["Rotasi", "Arah puncak/ujung berubah secara konsisten", "+45° CW, +90° CCW, atau bertingkat (+45°, +90°, +135°)"],
            ["Refleksi / Cermin", "Bentuk terbalik kiri-kanan atau atas-bawah", "Cermin horizontal → vertikal → horizontal"],
            ["Tambah / Kurang Elemen", "Jumlah titik, garis, atau sisi berubah", "Titik 1 → 2 → 3 → 4; atau sisi 3 → 4 → 5 → 6"],
            ["Perubahan Warna / Arsir", "Tekstur isian objek berganti teratur", "solid → outline → striped → half (siklus 4)"],
            ["Pergeseran Posisi", "Letak objek berpindah di dalam bingkai", "Sudut kiri atas → kanan atas → kanan bawah → kiri bawah"],
            ["Gabungan Dua Aturan", "Dua atribut berubah simultan & independen", "Panah rotasi +90° CW sambil titik berpindah sudut CCW"],
          ],
        },
        rumusAtauPola: [
          "Aturan Dekomposisi: Pisahkan objek menjadi [Bentuk] + [Orientasi/Rotasi] + [Posisi] + [Arsir/Fill] + [Jumlah Elemen]",
          "Uji Konsistensi Serial: Δ(G1 → G2) dan Δ(G2 → G3) harus membentuk kaidah konstan, progresif, atau selang-seling sebelum memprediksi G5",
          "Siklus Mod-n: Jika pola memiliki n keadaan (misal 4 jenis arsir), maka status pada langkah k ditentukan oleh (k - 1) mod n",
        ],
        contohSvg: {
          kind: "serial",
          caption: "Contoh Serial Gabungan: Panah berputar +90° searah jarum jam sementara arsir berganti solid → outline → striped → half.",
          cells: [
            {
              label: "1",
              elements: [
                { shape: "arrow", fill: "solid", rotation: 0, x: 50, y: 50, scale: 0.9 },
              ],
            },
            {
              label: "2",
              elements: [
                { shape: "arrow", fill: "outline", rotation: 90, x: 50, y: 50, scale: 0.9 },
              ],
            },
            {
              label: "3",
              elements: [
                { shape: "arrow", fill: "striped", rotation: 180, x: 50, y: 50, scale: 0.9 },
              ],
            },
            {
              label: "4",
              elements: [
                { shape: "arrow", fill: "half", rotation: 270, x: 50, y: 50, scale: 0.9 },
              ],
            },
            {
              label: "?",
              isBlank: true,
              elements: [],
            },
          ],
        },
        sitasiBab: "Anastasi & Urbina, Psychological Testing (1997)",
      },
      {
        id: "penerapan-kasus",
        subjudul: "Penerapan Kasus: Melacak Multi-Elemen dan Pergeseran Posisi",
        kontenMarkdown: `Pada soal serial tingkat menengah hingga HOTS, pembuat soal hampir selalu menggabungkan dua elemen di dalam satu kotak untuk menguji ketelitian fokus peserta. Mari kita bedah sebuah skenario khas: di dalam setiap kotak terdapat sebuah **segitiga** di tengah dan sebuah **titik hitam (\`dot\`)** di sudut bingkai.

Langkah pertama adalah mengabaikan titik terlebih dahulu dan hanya mengamati segitiga dari Kotak 1 ke Kotak 4. Jika pada Kotak 1 segitiga menghadap ke atas (0°) dengan isian \`solid\`, Kotak 2 menghadap ke kanan (90°) dengan isian \`outline\`, Kotak 3 menghadap ke bawah (180°) dengan isian \`solid\`, dan Kotak 4 menghadap ke kiri (270°) dengan isian \`outline\`, maka kita langsung menemukan dua kepastian untuk Kotak 5: segitiga pasti kembali menghadap ke atas (0°/360°) dan isiannya pasti \`solid\`.

Langkah kedua barulah melacak titik kecil di sudut bingkai. Pada Kotak 1 titik berada di sudut kiri atas, Kotak 2 bergeser ke kanan atas, Kotak 3 ke kanan bawah, dan Kotak 4 ke kiri bawah. Artinya, titik bergerak satu sudut searah jarum jam di setiap langkah. Maka pada Kotak 5, titik kembali ke sudut kiri atas. Jika pada soal ternyata jumlah titik ikut bertambah satu setiap kotak (1, 2, 3, 4), maka kita juga memprediksi adanya 5 titik pada Kotak 5.

Metode pelacakan terpisah (*single-element tracking*) ini sangat ampuh untuk mengeliminasi opsi jawaban secara cepat. Begitu Anda tahu segitiga di Kotak 5 harus \`solid\` dan menghadap atas, biasanya 2 hingga 3 pilihan jawaban dari A–E langsung gugur tanpa perlu Anda memeriksa posisi titiknya. Sisa opsi yang masih bertahan barulah dibandingkan berdasarkan posisi atau jumlah elemen kedua.

Kasus lain yang patut diwaspadai adalah **pola refleksi bergantian yang menyamar sebagai rotasi**. Pada bangun simetris seperti persegi atau belah ketupat (\`diamond\`), rotasi 180° tampak identik dengan refleksi vertikal maupun horizontal. Untuk membedakannya, selalu cari "penanda asimetris" seperti bagian yang diarsir \`half\`, arah garis \`striped\`, atau posisi satu titik satelit yang menempel pada salah satu sisi.`,
        contohSvg: {
          kind: "serial",
          caption: "Contoh Multi-Elemen: Segitiga tengah berotasi +90° CW dengan arsir selang-seling (solid/outline), sementara titik sudut bergeser searah jarum jam.",
          cells: [
            {
              label: "1",
              elements: [
                { shape: "triangle", fill: "solid", rotation: 0, x: 50, y: 50, scale: 0.75 },
                { shape: "dot", fill: "solid", x: 20, y: 20, scale: 0.5 },
              ],
            },
            {
              label: "2",
              elements: [
                { shape: "triangle", fill: "outline", rotation: 90, x: 50, y: 50, scale: 0.75 },
                { shape: "dot", fill: "solid", x: 80, y: 20, scale: 0.5 },
              ],
            },
            {
              label: "3",
              elements: [
                { shape: "triangle", fill: "solid", rotation: 180, x: 50, y: 50, scale: 0.75 },
                { shape: "dot", fill: "solid", x: 80, y: 80, scale: 0.5 },
              ],
            },
            {
              label: "4",
              elements: [
                { shape: "triangle", fill: "outline", rotation: 270, x: 50, y: 50, scale: 0.75 },
                { shape: "dot", fill: "solid", x: 20, y: 80, scale: 0.5 },
              ],
            },
            {
              label: "?",
              isBlank: true,
              elements: [],
            },
          ],
        },
        sitasiBab: "Raven, Raven, & Court, Manual for Raven's Progressive Matrices (2003)",
      },
      {
        id: "strategi-analisis",
        subjudul: "Prosedur 25 Detik dan Eliminasi Opsi pada CAT BKN",
        kontenMarkdown: `Dalam ujian SKD CAT BKN dengan alokasi 100 menit untuk 110 soal, setiap soal TIU Figural Serial idealnya diselesaikan dalam **25 hingga 35 detik**. Kecepatan ini tidak dicapai dengan menebak, melainkan dengan mengikuti urutan pemeriksaan yang disiplin dari fitur paling kontras ke fitur paling halus.

Gunakan urutan pemindaian **A-O-P-J (Arsir → Orientasi → Posisi → Jumlah)**:
- **Arsir / Warna terlebih dahulu**: Perubahan \`solid\`, \`outline\`, \`striped\`, dan \`half\` paling cepat ditangkap mata manusia dalam waktu kurang dari dua detik. Cek apakah arsir konstan, selang-seling, atau bersiklus 3–4 langkah, lalu segera coret opsi yang arsirnya salah.
- **Orientasi (Rotasi / Refleksi)**: Pilih satu ujung runcing atau garis penanda, lalu hitung perubahan sudutnya menggunakan arah mata angin atau angka jam (12 → 3 → 6 → 9 untuk +90° CW; 12 → 1.5 → 3 → 4.5 untuk +45° CW).
- **Posisi Spasial**: Jika elemen bergerak di tepi kotak, beri nomor imajiner 1–4 pada sudut atau 1–8 pada sudut plus titik tengah sisi, sehingga pergeseran berubah menjadi deret angka sederhana.
- **Jumlah Elemen**: Hitung titik, garis, atau sisi jika tiga fitur sebelumnya masih menyisakan dua opsi yang mirip.

Jika Anda menemukan bahwa perbandingan Kotak 1 → 2 → 3 terasa tidak konsisten sama sekali, jangan panik dan jangan mengulang perhitungan yang sama berulang-ulang. Segera uji **hipotesis deret lompat** (bandingkan Kotak 1 → 3 → 5 secara langsung, dan abaikan Kotak 2 serta 4). Pola lompat ini sering dipasang di soal-soal serial tingkat sulit untuk mengecoh peserta yang terpaku pada transisi bersebelahan.`,
        tabelRingkasan: {
          judul: "Urutan Pemindaian Cepat A-O-P-J",
          headers: ["Tahap", "Fokus Pemeriksaan", "Target Waktu"],
          rows: [
            ["1. Arsir (A)", "Bandingkan solid, outline, striped, half", "3–5 detik"],
            ["2. Orientasi (O)", "Ukur sudut rotasi (45°/90°/180°) atau cermin", "6–8 detik"],
            ["3. Posisi (P)", "Lacak lintasan sudut/tepi/diagonal elemen", "6–8 detik"],
            ["4. Jumlah (J)", "Hitung pertambahan/pengurangan komponen", "5–7 detik"],
          ],
        },
        rumusAtauPola: [
          "Konversi Arah Jam: 0° = jam 12, 45° = jam 1.30, 90° = jam 3, 135° = jam 4.30, 180° = jam 6, 270° = jam 9",
          "Jika G1→G2→G3 tampak kacau, langsung uji pola selang-seling: G1 → G3 → G5",
        ],
        sitasiBab: "KepmenPANRB Nomor 674 Tahun 2026",
      },
    ],
    contohTerpandu: [
      {
        soal: "Diberikan 4 kotak berurutan berisi sebuah panah di tengah kotak. Kotak 1: panah menghadap atas (0°) dengan arsir solid. Kotak 2: panah menghadap kanan (90°) dengan arsir outline. Kotak 3: panah menghadap bawah (180°) dengan arsir solid. Kotak 4: panah menghadap kiri (270°) dengan arsir outline. Bagaimanakah wujud Kotak 5?",
        kesulitan: "mudah",
        langkahPengerjaan: [
          "Pisahkan dua atribut yang berubah: arah panah (rotasi) dan jenis arsir.",
          "Lacak rotasi: 0° → 90° → 180° → 270°. Polanya adalah rotasi +90° searah jarum jam setiap langkah, sehingga Kotak 5 berada di 360° (0°, menghadap atas).",
          "Lacak arsir: solid → outline → solid → outline. Polanya selang-seling dua keadaan, sehingga Kotak 5 kembali solid.",
          "Gabungkan kedua hasil: panah menghadap atas dengan arsir solid.",
        ],
        jawaban: "Panah menghadap ke atas (0°) dengan arsir solid.",
        alasanPengecohSalah:
          "Pengecoh biasanya menampilkan panah menghadap atas tetapi berarsir outline (lupa pola selang-seling), atau panah berarsir solid tetapi menghadap kanan (kelebihan satu langkah rotasi).",
      },
      {
        soal: "Sebuah deret gambar memuat persegi di tengah dengan jumlah titik di dalamnya bertambah, serta sebuah lingkaran kecil di sudut bingkai. Kotak 1: persegi berisi 1 titik, lingkaran di sudut kiri atas (arsir solid). Kotak 2: persegi berisi 2 titik, lingkaran di sudut kanan atas (arsir striped). Kotak 3: persegi berisi 4 titik, lingkaran di sudut kanan bawah (arsir solid). Kotak 4: persegi berisi 7 titik, lingkaran di sudut kiri bawah (arsir striped). Tentukan isi Kotak 5.",
        kesulitan: "sedang",
        langkahPengerjaan: [
          "Amati deret jumlah titik di dalam persegi: 1, 2, 4, 7. Selisih antarsuku adalah +1, +2, +3, sehingga selisih berikutnya +4 → 7 + 4 = 11 titik.",
          "Lacak posisi lingkaran kecil: kiri atas → kanan atas → kanan bawah → kiri bawah (bergeser satu sudut searah jarum jam). Maka Kotak 5 kembali ke sudut kiri atas.",
          "Lacak arsir lingkaran: solid → striped → solid → striped. Maka Kotak 5 berarsir solid.",
          "Pastikan semua tiga atribut cocok pada satu pilihan jawaban.",
        ],
        jawaban: "Persegi berisi 11 titik dengan lingkaran kecil berarsir solid di sudut kiri atas.",
        alasanPengecohSalah:
          "Pengecoh terkuat menyediakan 10 titik (mengira selisih konstan +3) atau 11 titik dengan lingkaran di kanan atas (salah menghitung siklus 4 sudut).",
      },
      {
        soal: "Pada deret 4 kotak, setiap kotak memiliki bangun panah yang tidak simetris serta bintang kecil di tepi. Kotak 1→2: panah dicerminkan secara horizontal dan bintang bergerak 1 langkah searah jarum jam. Kotak 2→3: panah dicerminkan secara vertikal dan bintang bergerak 2 langkah searah jarum jam. Kotak 3→4: panah dicerminkan secara horizontal dan bintang bergerak 3 langkah searah jarum jam. Jika kotak memiliki 8 posisi tepi (4 sudut + 4 tengah sisi) dan pada Kotak 4 bintang berada di tengah sisi bawah, transformasi apa yang terjadi menuju Kotak 5 dan di mana posisi bintang?",
        kesulitan: "HOTS",
        langkahPengerjaan: [
          "Identifikasi pola refleksi panah: langkah 1 horizontal, langkah 2 vertikal, langkah 3 horizontal. Maka langkah 4 (menuju Kotak 5) adalah pencerminan vertikal terhadap Kotak 4.",
          "Identifikasi pola pergeseran bintang: +1, +2, +3 langkah searah jarum jam. Maka langkah menuju Kotak 5 adalah +4 langkah searah jarum jam.",
          "Pada lintasan 8 posisi, bergeser +4 langkah berarti berpindah tepat ke posisi berseberangan (180° dari posisi semula).",
          "Karena pada Kotak 4 bintang ada di tengah sisi bawah, +4 langkah menempatkannya tepat di tengah sisi atas.",
        ],
        jawaban: "Panah hasil pencerminan vertikal dari Kotak 4, dan bintang berada di tengah sisi atas.",
        alasanPengecohSalah:
          "Pengecoh sering memutar panah 180° alih-alih mencerminkannya secara vertikal (arah kiri-kanan ikut terbalik), atau hanya menggeser bintang 3 langkah sehingga jatuh di sudut kiri atas.",
      },
    ],
    jebakanUmum: [
      {
        judul: "Mengira Rotasi 180° Sama dengan Refleksi",
        penjelasan:
          "Pada gambar asimetris (seperti huruf L, panah bengkok, atau bangun berarsir separuh), rotasi 180° membalik sumbu vertikal sekaligus horizontal, sedangkan refleksi hanya membalik satu sumbu.",
        caraMenghindari:
          "Tandai satu sudut atau sisi khusus pada objek, lalu cek apakah posisi kiri-kanan dan atas-bawah keduanya berbalik atau hanya salah satunya.",
      },
      {
        judul: "Terjebak Mengamati Semua Elemen Sekaligus",
        penjelasan:
          "Mencoba memahami 3–4 komponen dalam satu pandangan membuat memori kerja penuh dan memicu salah lihat arah putaran.",
        caraMenghindari:
          "Lacak satu komponen dari Kotak 1 ke Kotak 4, langsung eliminasi opsi yang salah, baru pindah ke komponen berikutnya.",
      },
      {
        judul: "Mengabaikan Pola Deret Lompat (Selang-Seling)",
        penjelasan:
          "Peserta memaksakan aturan dari Kotak 1 ke Kotak 2 padahal pembuat soal menyusun dua sub-deret terpisah (1-3-5 dan 2-4).",
        caraMenghindari:
          "Jika perbandingan 1→2→3 tidak menunjukkan pola rasional dalam 8 detik, segera bandingkan langsung Kotak 1 dengan Kotak 3.",
      },
      {
        judul: "Salah Hitung Arah Jarum Jam (CW vs CCW)",
        penjelasan:
          "Di bawah tekanan waktu, peserta sering tertukar antara pergerakan searah jarum jam dan berlawanan arah jarum jam saat memindahkan elemen di tepi kotak.",
        caraMenghindari:
          "Gunakan patokan jam dinding (12 → 3 → 6 → 9 = searah jarum jam) secara eksplisit sebelum memilih opsi.",
      },
    ],
    trikCepat: [
      "Selalu mulai eliminasi dari perubahan arsir (solid/outline/striped/half) karena paling cepat dibedakan oleh mata.",
      "Untuk soal multi-elemen, selesaikan 1 elemen terlebih dahulu dan langsung coret opsi yang tidak cocok.",
      "Konversikan posisi sudut/tepi kotak menjadi angka 1–4 atau 1–8 agar pergeseran mudah dihitung seperti deret angka.",
      "Jika sudut putar terasa berubah-ubah, tulis selisih sudut antar-kotak (+45°, +90°, +135°) untuk mendeteksi rotasi bertingkat.",
      "Bandingkan langsung dua opsi tersisa yang paling mirip; perbedaan kecil di antara keduanya pasti menunjuk ke aturan penentu yang belum Anda cek.",
    ],
    rangkumanSatuMenit:
      "Figural Serial menguji kemampuan membaca aturan perubahan berkelanjutan dari satu kotak ke kotak berikutnya. Kunci keberhasilannya adalah memecah gambar menjadi atribut terpisah—arsir (solid, outline, striped, half), orientasi (rotasi dan refleksi), posisi spasial, jumlah elemen, serta kombinasi dua aturan sekaligus—lalu melacaknya satu per satu dengan urutan cepat A-O-P-J. Selalu uji konsistensi perubahan dari Kotak 1 hingga Kotak 4, waspadai perbedaan rotasi 180° dengan refleksi, dan segera periksa pola lompat (1-3-5) apabila transisi bersebelahan tampak tidak beraturan.",
    kartuIngat: [
      {
        depan: "Apa urutan pemindaian cepat A-O-P-J pada soal Figural Serial?",
        belakang: "Arsir/warna → Orientasi (rotasi/refleksi) → Posisi spasial → Jumlah elemen.",
      },
      {
        depan: "Apa perbedaan utama rotasi 180° dengan refleksi vertikal pada objek asimetris?",
        belakang: "Rotasi 180° membalik arah atas-bawah sekaligus kiri-kanan, sedangkan refleksi vertikal hanya membalik atas-bawah (kiri-kanan tetap).",
      },
      {
        depan: "Kapan kita harus menguji pola lompat (1 → 3 → 5) pada soal serial?",
        belakang: "Ketika perbandingan bersebelahan (1 → 2 → 3) tidak menunjukkan kaidah konstan atau progresif dalam 8 detik pertama.",
      },
      {
        depan: "Bagaimana menangani soal serial dengan dua aturan berjalan bersamaan?",
        belakang: "Lacak satu elemen/atribut saja sampai Kotak 5 untuk mengeliminasi 2–3 opsi, lalu verifikasi sisa opsi dengan atribut kedua.",
      },
    ],
    latihanMiniIds: [
      "serial-01",
      "serial-02",
      "serial-03",
      "serial-04",
      "serial-05",
    ],
    topikTerkaitBerikutnya: "analogi",
    sumber: [
      {
        judul: "Keputusan Menteri PANRB Nomor 674 Tahun 2026 tentang Nilai Ambang Batas dan Kisi-Kisi SKD CPNS Tahun Anggaran 2026",
        lembagaPenerbit: "Kementerian Pendayagunaan Aparatur Negara dan Reformasi Birokrasi RI",
        nomorDanTahun: "KepmenPANRB No. 674 Tahun 2026",
        isPrimer: true,
        dipakaiDiBab: ["konsep-inti", "strategi-analisis"],
      },
      {
        judul: "Manual for Raven's Progressive Matrices and Vocabulary Scales",
        lembagaPenerbit: "Harcourt Assessment / Pearson",
        nomorDanTahun: "Raven, Raven, & Court (2003)",
        isPrimer: false,
        dipakaiDiBab: ["penerapan-kasus"],
      },
      {
        judul: "Psychological Testing: History, Principles, and Applications (7th ed.)",
        lembagaPenerbit: "Pearson Education",
        nomorDanTahun: "Gregory (2014)",
        isPrimer: false,
        dipakaiDiBab: ["konsep-inti", "kerangka-utama"],
      },
    ],
  },

  {
    id: "analogi",
    subtes: "TIU",
    topik: "Analogi",
    judul: "Figural Analogi: Memetakan Relasi Transformasi Antar-Pasangan",
    estimasiMenitBaca: 8,
    tujuanBelajar:
      "Setelah mempelajari materi ini, peserta mampu mengekstrak aturan transformasi dari pasangan gambar acuan (A → B) dan menerapkannya secara persis dan proporsional pada gambar target (C → ?) untuk seluruh jenis operasi visual—rotasi, refleksi, penambahan/pengurangan elemen, pembalikan arsir, pergeseran posisi, hingga transformasi gabungan—sesuai kisi-kisi TIU Figural pada KepmenPANRB Nomor 674 Tahun 2026.",
    isiBab: [
      {
        id: "konsep-inti",
        subjudul: "Prinsip Penalaran Proporsional dalam Figural Analogi",
        kontenMarkdown: `Sesuai **KepmenPANRB Nomor 674 Tahun 2026**, topik **Analogi** pada subtes TIU Figural bertujuan mengukur kemampuan individu dalam bernalar melalui perbandingan dua gambar yang memiliki hubungan tertentu, kemudian menggunakan konsep hubungan tersebut pada situasi gambar yang lain. Format bakunya ditulis secara simbolis sebagai **A : B :: C : ?** (dibaca: "A berhubungan dengan B sebagaimana C berhubungan dengan ?").

Secara kognitif, figural analogi menguji dua tahap pemrosesan yang berbeda dari figural serial. Jika pada serial Anda mengamati satu objek yang berevolusi terus-menerus, maka pada analogi Anda harus **mengabstraksikan operator perubahan** dari pasangan pertama (A → B), melepaskan operator tersebut dari bentuk spesifik A, lalu menerapkannya ke bentuk baru C yang sering kali memiliki geometri berbeda sama sekali.

Sebagai ilustrasi, apabila Gambar A adalah segitiga \`solid\` yang menghadap atas dan Gambar B adalah segitiga \`outline\` yang menghadap kanan, maka operator hubungannya bukanlah "ubah menjadi segitiga menghadap kanan", melainkan **"putar 90° searah jarum jam dan balikkan arsir dari \`solid\` menjadi \`outline\`"**. Ketika operator yang sama diterapkan pada Gambar C berupa panah \`solid\` menghadap kanan, maka hasilnya adalah panah \`outline\` menghadap bawah.

Kemampuan merumuskan operator secara netral—bebas dari wujud spesifik A—merupakan pembeda utama antara peserta yang konsisten menjawab benar dan peserta yang sering terkecoh oleh kemiripan permukaan. Selain hubungan horizontal (A → B diterapkan ke C → ?), sebagian soal analogi juga memungkinkan pengecekan silang secara analogis (A → C diterapkan ke B → ?). Kedua jalur ini akan selalu menghasilkan jawaban identik apabila operator yang ditemukan benar-benar valid.`,
        sitasiBab: "KepmenPANRB Nomor 674 Tahun 2026; Sternberg, Intelligence, Information Processing, and Analogical Reasoning (1977)",
      },
      {
        id: "kerangka-utama",
        subjudul: "Klasifikasi Operator Transformasi pada Pasangan A → B",
        kontenMarkdown: `Agar proses ekstraksi operator A → B berlangsung presisi, petakan perubahan yang terjadi ke dalam enam kategori transformasi utama berikut:

1. **Operator Rotasi**
   Bentuk B merupakan hasil pemutaran bentuk A sebesar sudut tertentu (45°, 90°, 135°, atau 180°) searah atau berlawanan jarum jam. Perhatikan bahwa saat diterapkan pada C, sudut dan arah putarnya harus persis sama dengan A → B. Jika C sudah dalam posisi miring 45°, memutar +90° akan membawanya ke 135°, bukan 90°.

2. **Operator Refleksi / Pencerminan**
   Bentuk B merupakan bayangan cermin horizontal (sumbu Y) atau vertikal (sumbu X) dari A. Pada soal analogi, pencerminan sering diterapkan pada objek asimetris seperti panah, segitiga siku-siku, atau gabungan dua bangun berbeda di sisi kiri dan kanan.

3. **Operator Penambahan atau Pengurangan Elemen**
   Jumlah bagian pada B lebih banyak atau lebih sedikit dibanding A. Contohnya: jumlah sisi poligon bertambah satu (segitiga → persegi, sehingga segilima → segienam), satu bangun digandakan menjadi dua, atau garis pembagi di dalam bangun dihilangkan.

4. **Operator Perubahan Warna dan Arsir (\`solid\`, \`outline\`, \`striped\`, \`half\`)**
   Terjadi inversi atau pergeseran gaya isian antara A dan B. Pola yang sering dipakai antara lain inversi penuh (\`solid\` ↔ \`outline\`), transisi tekstur (\`outline\` → \`striped\`, atau \`solid\` → \`half\`), serta **pertukaran arsir** antara bangun luar dan bangun dalam (luar \`solid\` + dalam \`outline\` berubah menjadi luar \`outline\` + dalam \`solid\`).

5. **Operator Pergeseran Posisi dan Pertukaran Letak (Inversi Spasial)**
   Komponen berpindah posisi dari kiri ke kanan, atas ke bawah, sudut ke pusat, atau **bertukar peran luar-dalam**: bangun besar di luar mengecil dan masuk ke dalam, sementara bangun kecil di dalam membesar dan membungkus di luar.

6. **Operator Gabungan Dua Aturan Sekaligus**
   Mayoritas soal analogi CPNS modern memadukan minimal dua operator sekaligus dalam satu pasangan A → B. Misalnya, bangun luar dan bangun dalam bertukar posisi (pergeseran/inversi spasial) **sekaligus** mengalami perubahan arsir, atau objek berotasi 90° **sekaligus** bertambah satu elemen titik di pusatnya.`,
        tabelRingkasan: {
          judul: "Katalog Operator Transformasi Figural Analogi (A → B)",
          headers: ["Kategori Operator", "Perubahan A → B", "Penerapan Tepat pada C → ?"],
          rows: [
            ["Rotasi", "Objek berputar θ° CW/CCW", "Putar C sebesar θ° dengan arah yang sama"],
            ["Refleksi / Cermin", "Objek terbalik kiri-kanan / atas-bawah", "Cerminkan C pada sumbu yang identik"],
            ["Tambah / Kurang", "Sisi +1 atau elemen satelit -1", "Ubah jumlah sisi/elemen C dengan selisih sama"],
            ["Warna / Arsir", "solid ↔ outline atau tukar arsir luar-dalam", "Terapkan inversi/pertukaran arsir yang sama ke C"],
            ["Pergeseran Posisi", "Bangun dalam keluar & bangun luar ke dalam", "Tukar peran ukuran & posisi dua bangun pada C"],
            ["Gabungan Dua Aturan", "Rotasi +90° + tambah 1 titik + ubah arsir", "Pastikan seluruh aturan terpenuhi serentak pada ?"],
          ],
        },
        rumusAtauPola: [
          "Rumus Abstraksi: B = T(A)  ⇒  ? = T(C), dengan T adalah himpunan seluruh operator perubahan",
          "Uji Silang (Cross-Check): Jika T₁(A) = B dan T₂(A) = C, maka jawaban harus memenuhi T₁(C) = T₂(B)",
          "Checklist Inversi Luar-Dalam: Cek 3 hal sekaligus — Ukuran (besar↔kecil), Bentuk (luar↔dalam), dan Arsir (ikut bentuk atau tetap di posisi)",
        ],
        contohSvg: {
          kind: "analogi",
          caption: "Contoh Analogi Inversi Luar-Dalam & Arsir: Bangun dalam keluar menjadi outline, bangun luar masuk ke dalam menjadi solid.",
          cells: [
            {
              label: "A",
              elements: [
                { shape: "square", fill: "outline", x: 50, y: 50, scale: 1.0 },
                { shape: "circle", fill: "solid", x: 50, y: 50, scale: 0.45 },
              ],
            },
            {
              label: "B",
              elements: [
                { shape: "circle", fill: "outline", x: 50, y: 50, scale: 1.0 },
                { shape: "square", fill: "solid", x: 50, y: 50, scale: 0.45 },
              ],
            },
            {
              label: "C",
              elements: [
                { shape: "diamond", fill: "outline", x: 50, y: 50, scale: 1.0 },
                { shape: "triangle", fill: "solid", x: 50, y: 50, scale: 0.45 },
              ],
            },
            {
              label: "?",
              isBlank: true,
              elements: [],
            },
          ],
        },
        sitasiBab: "Sternberg, Intelligence, Information Processing, and Analogical Reasoning (1977)",
      },
      {
        id: "penerapan-kasus",
        subjudul: "Penerapan Kasus: Membedah Transformasi Ganda dan Aspek Invarian",
        kontenMarkdown: `Salah satu jebakan paling halus dalam soal figural analogi adalah pertanyaan tentang **atribut yang ikut terbawa bentuk** versus **atribut yang melekat pada posisi**. Mari kita perhatikan contoh dua bangun konsentris (luar dan dalam) yang bertukar tempat.

Misalkan pada Gambar A terdapat persegi \`outline\` di luar dan lingkaran \`solid\` di dalam. Pada Gambar B, terlihat lingkaran \`outline\` di luar dan persegi \`solid\` di dalam. Jika diamati sekilas, kedua bangun memang bertukar posisi luar-dalam. Namun perhatikan arsirnya: pada A maupun B, **posisi luar selalu \`outline\`** dan **posisi dalam selalu \`solid\`**. Artinya, arsir melekat pada *posisi*, bukan terbawa oleh bentuk bangunnya! Jika pada soal lain Gambar B justru menampilkan lingkaran \`solid\` di luar dan persegi \`outline\` di dalam, barulah itu berarti arsir ikut terbawa oleh bentuk masing-masing.

Kasus kedua yang sering membedakan nilai tinggi dan rata-rata adalah **gabungan rotasi, pencerminan, dan penambahan elemen**. Misalkan pada Gambar A terdapat panah \`striped\` menghadap ke atas dengan 1 titik di sebelah kirinya. Pada Gambar B, panah \`striped\` menghadap ke bawah dengan 2 titik di sebelah kanannya. Sekilas, ini bisa ditafsirkan sebagai rotasi 180° ditambah 1 titik, atau refleksi vertikal ditambah pergeseran titik ke kanan dan penambahan 1 titik.

Bagaimana membedakan kedua tafsir tersebut? Lihat Gambar C! Jika Gambar C berupa segitiga asimetris atau panah menghadap kanan dengan 2 titik di atasnya, maka opsi jawaban akan memperlihatkan apakah seluruh sistem berotasi 180° secara utuh atau dicerminkan terhadap sumbu tertentu. Di sinilah pentingnya mengidentifikasi **aspek invarian** (hal yang sengaja TIDAK berubah dari A ke B, seperti jenis arsir \`striped\` atau ukuran bangun) agar Anda langsung mencoret opsi yang melanggar sifat invarian tersebut.`,
        contohSvg: {
          kind: "analogi",
          caption: "Contoh Analogi Gabungan: Bangun utama berotasi +90° CW dengan arsir berubah solid → striped, sementara titik satelit bertambah 1.",
          cells: [
            {
              label: "A",
              elements: [
                { shape: "arrow", fill: "solid", rotation: 0, x: 45, y: 50, scale: 0.75 },
                { shape: "dot", fill: "solid", x: 80, y: 30, scale: 0.4 },
              ],
            },
            {
              label: "B",
              elements: [
                { shape: "arrow", fill: "striped", rotation: 90, x: 45, y: 50, scale: 0.75 },
                { shape: "dot", fill: "solid", x: 80, y: 30, scale: 0.4 },
                { shape: "dot", fill: "solid", x: 80, y: 70, scale: 0.4 },
              ],
            },
            {
              label: "C",
              elements: [
                { shape: "triangle", fill: "solid", rotation: 90, x: 45, y: 50, scale: 0.75 },
                { shape: "dot", fill: "solid", x: 80, y: 30, scale: 0.4 },
                { shape: "dot", fill: "solid", x: 80, y: 70, scale: 0.4 },
              ],
            },
            {
              label: "?",
              isBlank: true,
              elements: [],
            },
          ],
        },
        sitasiBab: "Raven, Raven, & Court, Manual for Raven's Progressive Matrices (2003)",
      },
      {
        id: "strategi-analisis",
        subjudul: "Strategi Verbalisasi Operator dan Eliminasi Terarah",
        kontenMarkdown: `Teknik paling efektif untuk menaklukkan figural analogi di bawah tekanan waktu CAT BKN adalah **verbalisasi operator dalam satu kalimat pendek** di dalam benak sebelum melihat pilihan jawaban A–E. Mengapa melihat opsi terlalu cepat berbahaya? Karena pembuat soal sengaja menyisipkan pengecoh yang memenuhi 2 dari 3 aturan sehingga tampak sangat meyakinkan secara visual.

Ikuti alur kerja 4 langkah berikut dalam rentang 25–30 detik:
1. **Daftar Perubahan A → B (Maksimal 10 detik)**: Catat secara mental apa yang berubah (misalnya: "putar 90° CW, arsir jadi \`striped\`, titik +1") dan apa yang **tetap/invarian** (misalnya: "bentuk dasar tidak berubah").
2. **Proyeksikan ke C (Maksimal 5 detik)**: Terapkan kalimat operator tersebut ke Gambar C untuk membentuk bayangan jawaban ideal di kepala Anda.
3. **Eliminasi Berbasis Invarian & Arsir (Maksimal 5 detik)**: Pindai opsi A–E, langsung buang opsi yang melanggar sifat invarian atau salah arsir/jumlah elemen.
4. **Verifikasi Detail Orientasi pada Sisa Opsi (Maksimal 5–10 detik)**: Jika tersisa 2 opsi, cek perbedaan presisi sudut rotasi atau sumbu refleksi.

Apabila pasangan A → B masih menyisakan dua tafsiran yang sama-sama masuk akal (misalnya bangun simetris yang bisa dibaca sebagai rotasi 180° atau refleksi horizontal), segera lakukan **uji hubungan vertikal A → C**. Terkadang hubungan A ke C jauh lebih transparan—misalnya C hanya merupakan hasil pergantian bentuk dari A—sehingga jawaban ? langsung ditemukan dengan mengganti bentuk pada B secara analogis.`,
        tabelRingkasan: {
          judul: "Perbandingan Jalur Analisis Analogi",
          headers: ["Jalur Analisis", "Kapan Digunakan", "Keunggulan Utama"],
          rows: [
            ["Horizontal (A → B ⇒ C → ?)", "Default untuk hampir semua soal analogi", "Langsung mengekstrak operator transformasi utama"],
            ["Vertikal (A → C ⇒ B → ?)", "Saat A → B ambigu (misal bangun terlalu simetris)", "Memecah kebuntuan tafsir rotasi vs refleksi"],
            ["Cek Invarian", "Sebelum membandingkan detail sudut pada opsi", "Menggugurkan 2–3 pengecoh dalam < 5 detik"],
          ],
        },
        rumusAtauPola: [
          "Kalimat Operator: 'Dari A ke B, [Objek] mengalami [Aturan 1] + [Aturan 2], sementara [Atribut X] tetap'",
          "Aturan Emas: Jangan pernah menerapkan perubahan baru pada C yang tidak terjadi pada A → B",
        ],
        sitasiBab: "KepmenPANRB Nomor 674 Tahun 2026",
      },
    ],
    contohTerpandu: [
      {
        soal: "Gambar A: sebuah persegi outline dengan 1 titik solid di tengah. Gambar B: sebuah segilima (5 sisi) solid dengan 2 titik outline di tengah. Gambar C: sebuah segitiga outline dengan 2 titik solid di tengah. Manakah wujud Gambar D (?) yang tepat?",
        kesulitan: "mudah",
        langkahPengerjaan: [
          "Rumuskan operator A → B: jumlah sisi bangun luar bertambah 1 (4 → 5), arsir bangun luar berubah outline → solid, jumlah titik di dalam bertambah 1 (1 → 2), dan arsir titik berubah solid → outline.",
          "Terapkan pada Gambar C (segitiga = 3 sisi, outline; 2 titik solid).",
          "Bangun luar: 3 + 1 = 4 sisi (persegi) dengan arsir solid.",
          "Elemen dalam: 2 + 1 = 3 titik dengan arsir outline.",
        ],
        jawaban: "Persegi solid dengan 3 titik outline di tengah.",
        alasanPengecohSalah:
          "Pengecoh biasanya mempertahankan jumlah titik tetap 2 atau lupa membalik arsir titik menjadi outline.",
      },
      {
        soal: "Gambar A: belah ketupat (diamond) besar berarsir half (sisi kiri terisi) di luar, berisi tanda tambah (cross) kecil di dalamnya. Gambar B: tanda tambah besar di luar, berisi belah ketupat kecil berarsir half (sisi kanan terisi) di dalamnya. Gambar C: segienam (hexagon) besar berarsir striped di luar, berisi bintang kecil solid di dalamnya. Jika operator pencerminan horizontal berlaku pada bangun yang masuk ke dalam, bagaimanakah wujud Gambar D?",
        kesulitan: "sedang",
        langkahPengerjaan: [
          "Ekstrak operator A → B: (1) bangun luar dan bangun dalam bertukar ukuran dan posisi; (2) arsir masing-masing bangun ikut terbawa oleh bentuknya; (3) bangun yang berpindah dari luar ke dalam mengalami refleksi horizontal (half kiri → half kanan).",
          "Terapkan pada C: bintang kecil solid keluar menjadi bintang besar solid di luar.",
          "Segienam besar striped masuk ke dalam menjadi segienam kecil striped yang dicerminkan secara horizontal (arah kemiringan garis arsiran berbalik dari miring kanan menjadi miring kiri atau sebaliknya).",
        ],
        jawaban: "Bintang besar solid di luar, berisi segienam kecil striped dengan arah arsiran terbalik secara horizontal.",
        alasanPengecohSalah:
          "Pengecoh terkuat menampilkan segienam kecil striped dengan arah arsiran yang sama persis seperti C (lupa menerapkan refleksi horizontal).",
      },
      {
        soal: "Gambar A: panah mengarah ke kanan atas (45°) dengan arsir solid dan sebuah garis pendek menempel tegak lurus di sisi kiri pangkalnya. Gambar B: panah mengarah ke kiri bawah (225°) dengan arsir outline dan garis pendek menempel di sisi kiri pangkalnya (relatif terhadap arah panah), disertai tambahan 1 lingkaran kecil di ujung panah. Gambar C: panah mengarah ke kanan bawah (135°) dengan arsir half dan garis pendek di sisi kanan pangkalnya. Tentukan Gambar D.",
        kesulitan: "HOTS",
        langkahPengerjaan: [
          "Cek perubahan orientasi A → B: 45° ke 225° adalah rotasi 180°. Pastikan bahwa garis pendek tetap berada di sisi kiri relatif terhadap arah hadap panah (ciri khas rotasi 180°, bukan refleksi).",
          "Cek perubahan arsir: solid → outline (atau jika pada opsi arsir berubah satu tingkat, cek konsistensi; di sini solid→outline adalah pengurangan kepadatan arsir, atau inversi terhadap pola opsi).",
          "Cek elemen tambahan: bertambah 1 lingkaran kecil tepat di ujung runcing panah.",
          "Terapkan rotasi 180° pada C (135° + 180° = 315°, yaitu arah kiri atas). Garis pendek tetap berada di sisi kanan relatif terhadap arah panah baru (yang secara global tampak di sisi kanan atas pangkal). Tambahkan 1 lingkaran kecil di ujung panah, dan sesuaikan inversi arsir half menjadi bagian yang berlawanan atau outline sesuai pasangan opsi.",
        ],
        jawaban: "Panah mengarah ke kiri atas (315°) dengan garis pendek tetap di sisi kanan relatif terhadap arah panah, arsir mengalami inversi, dan 1 lingkaran kecil di ujung panah.",
        alasanPengecohSalah:
          "Pengecoh utama mencerminkan panah sehingga garis pendek berpindah ke sisi kiri relatif terhadap panah, bukan memutarnya 180° secara kaku.",
      },
    ],
    jebakanUmum: [
      {
        judul: "Menganggap Hasil D Harus Mirip Bentuk B",
        penjelasan:
          "Peserta memilih opsi yang secara bentuk menyerupai B, padahal yang harus sama adalah hubungannya (operatornya), bukan wujud geometrinya.",
        caraMenghindari:
          "Rumuskan operator A → B dengan kata kerja netral tanpa menyebut nama bangun A.",
      },
      {
        judul: "Tertukar Antara Arsir Melekat pada Bentuk vs Posisi",
        penjelasan:
          "Pada soal pertukaran bangun luar-dalam, peserta sering lupa mengecek apakah arsir ikut pindah bersama bangun atau tetap menempel pada posisi luar/dalam.",
        caraMenghindari:
          "Bandingkan langsung warna/arsir bangun luar A dengan bangun dalam B sebelum memindahkannya ke C.",
      },
      {
        judul: "Hanya Menerapkan Satu dari Dua Aturan",
        penjelasan:
          "Ketika sudah menemukan aturan rotasi, peserta langsung memilih opsi yang rotasinya benar tanpa menyadari ada perubahan jumlah elemen atau arsir.",
        caraMenghindari:
          "Selalu periksa seluruh 4 dimensi (bentuk/jumlah, orientasi, posisi, arsir) pada pasangan A → B sebelum melompat ke C.",
      },
      {
        judul: "Salah Arah Hubungan (Membalik B → A)",
        penjelasan:
          "Pada soal penambahan atau pengurangan elemen, peserta keliru menerapkan kebalikan operator (misal +1 dibaca -1).",
        caraMenghindari:
          "Baca panah secara konsisten dari kiri ke kanan (A menjadi B, maka C menjadi ?).",
      },
    ],
    trikCepat: [
      "Ucapkan operator A → B dalam satu kalimat kerja singkat sebelum melirik pilihan jawaban A–E.",
      "Cek sifat invarian (hal yang tidak berubah dari A ke B) terlebih dahulu untuk mengeliminasi opsi paling cepat.",
      "Jika A → B tampak memiliki dua tafsir (misal rotasi 180° vs refleksi), segera uji jalur vertikal A → C untuk memastikannya.",
      "Pada analogi bangun bertumpuk (luar-dalam), periksa terpisah tiga aspek: pertukaran bentuk, perubahan ukuran, dan aturan arsir.",
      "Hitung selisih sisi poligon secara numerik (misal +1 sisi atau ×2 elemen) agar tidak terkecoh oleh perubahan skala visual.",
    ],
    rangkumanSatuMenit:
      "Figural Analogi (A : B :: C : ?) menuntut peserta mengekstrak operator transformasi dari pasangan pertama lalu menerapkannya secara persis ke gambar ketiga. Kunci ketepatannya adalah merumuskan perubahan secara netral—baik rotasi, refleksi, penambahan/pengurangan elemen, perubahan arsir (solid, outline, striped, half), pergeseran posisi, maupun gabungan dua aturan sekaligus—sambil memperhatikan aspek invarian yang tidak berubah. Bila jalur horizontal A → B terasa ambigu, gunakan uji silang vertikal A → C untuk mengunci jawaban tunggal yang valid.",
    kartuIngat: [
      {
        depan: "Apa prinsip inti dalam menyelesaikan soal Figural Analogi A : B :: C : ? ?",
        belakang: "Ekstrak operator transformasi netral T dari A → B, lalu terapkan operator T yang sama persis pada C untuk memperoleh jawaban.",
      },
      {
        depan: "Apa yang harus dicek pada soal analogi pertukaran bangun luar-dalam?",
        belakang: "Pertukaran bentuk luar-dalam, perubahan ukuran, serta apakah arsir melekat pada posisi atau terbawa oleh bentuk bangunnya.",
      },
      {
        depan: "Apa fungsi uji silang vertikal (A → C diterapkan ke B → ?) pada Figural Analogi?",
        belakang: "Untuk memvalidasi jawaban atau memecah ambiguitas saat pasangan A → B bisa ditafsirkan lebih dari satu cara.",
      },
      {
        depan: "Mengapa aspek invarian (hal yang tidak berubah) sangat berguna saat mengeliminasi opsi?",
        belakang: "Karena setiap opsi yang mengubah atribut invarian dapat langsung dicoret dalam hitungan detik tanpa analisis mendalam.",
      },
    ],
    latihanMiniIds: [
      "analogi-01",
      "analogi-02",
      "analogi-03",
      "analogi-04",
      "analogi-05",
    ],
    topikTerkaitBerikutnya: "penalaran-matriks",
    sumber: [
      {
        judul: "Keputusan Menteri PANRB Nomor 674 Tahun 2026 tentang Nilai Ambang Batas dan Kisi-Kisi SKD CPNS Tahun Anggaran 2026",
        lembagaPenerbit: "Kementerian Pendayagunaan Aparatur Negara dan Reformasi Birokrasi RI",
        nomorDanTahun: "KepmenPANRB No. 674 Tahun 2026",
        isPrimer: true,
        dipakaiDiBab: ["konsep-inti", "strategi-analisis"],
      },
      {
        judul: "Intelligence, Information Processing, and Analogical Reasoning: The Componential Analysis of Human Abilities",
        lembagaPenerbit: "Lawrence Erlbaum Associates / Routledge",
        nomorDanTahun: "Sternberg (1977)",
        isPrimer: false,
        dipakaiDiBab: ["konsep-inti", "kerangka-utama"],
      },
      {
        judul: "Manual for Raven's Progressive Matrices and Vocabulary Scales",
        lembagaPenerbit: "Harcourt Assessment / Pearson",
        nomorDanTahun: "Raven, Raven, & Court (2003)",
        isPrimer: false,
        dipakaiDiBab: ["penerapan-kasus"],
      },
    ],
  },

  {
    id: "penalaran-matriks",
    subtes: "TIU",
    topik: "Penalaran matriks",
    judul: "Penalaran Matriks 3×3: Dekomposisi Aturan Baris, Kolom, dan Logika Visual",
    estimasiMenitBaca: 9,
    tujuanBelajar:
      "Setelah mempelajari materi ini, peserta mampu menganalisis kisi gambar 3×3 secara sistematis melalui pembacaan baris, kolom, dan diagonal—mencakup distribusi bentuk/arsir, progresi rotasi dan refleksi, penambahan/pengurangan elemen, pergeseran posisi, operasi gabungan (superposisi/XOR), serta kombinasi dua aturan independen—untuk menentukan sel ke-9 secara akurat sesuai standar TIU Figural pada KepmenPANRB Nomor 674 Tahun 2026.",
    isiBab: [
      {
        id: "konsep-inti",
        subjudul: "Arsitektur Kognitif Penalaran Matriks 3×3 dalam TIU 2026",
        kontenMarkdown: `**Penalaran matriks** merupakan salah satu topik kunci pada subtes TIU Figural dalam **KepmenPANRB Nomor 674 Tahun 2026**. Format soalnya berupa kisi (grid) berisi 3 baris dan 3 kolom (total 9 sel), dengan 8 sel terisi gambar dan 1 sel terakhir di pojok kanan bawah dibiarkan kosong bertanda tanya. Format ini berakar langsung dari tradisi psikometri klasik *Raven's Progressive Matrices* (RPM) yang secara luas diakui sebagai salah satu indikator paling murni bagi penalaran induktif abstrak.

Berbeda dari serial (satu dimensi kiri ke kanan) dan analogi (dua pasang perbandingan), penalaran matriks bekerja dalam **dua dimensi simultan**: hubungan horizontal sepanjang baris (Baris 1, Baris 2, Baris 3) dan hubungan vertikal sepanjang kolom (Kolom 1, Kolom 2, Kolom 3). Terkadang, aturan juga tersusun secara diagonal. Artinya, sel ke-9 bukan sekadar kelanjutan dari sel ke-7 dan ke-8 di Baris 3, melainkan juga titik temu yang harus konsisten dengan sel ke-3 dan ke-6 di Kolom 3.

Penelitian psikologi kognitif oleh Carpenter, Just, dan Shell (1990) menunjukkan bahwa kesulitan soal matriks 3×3 bukan disebabkan oleh rumitnya bentuk gambar, melainkan oleh **jumlah aturan independen yang bekerja bersamaan** serta kemampuan peserta melakukan **dekomposisi fitur** (memisahkan bentuk, arsir, rotasi, posisi, dan jumlah elemen). Peserta yang mencoba membaca seluruh isi kotak sekaligus akan cepat kewalahan, sedangkan peserta yang memecah matriks menjadi satu aturan per satu dimensi dapat menuntaskan soal HOTS sekalipun dalam waktu kurang dari 40 detik.

Pada struktur matriks 3×3, Baris 1 dan Baris 2 berfungsi sebagai **data pembuktian aturan**: Anda menemukan hipotesis di Baris 1, lalu wajib memverifikasinya di Baris 2. Baru setelah teruji konsisten di kedua baris tersebut, aturan diterapkan ke Baris 3 untuk mengisi sel ke-9.`,
        sitasiBab: "KepmenPANRB Nomor 674 Tahun 2026; Carpenter, Just, & Shell, Psychological Review (1990)",
      },
      {
        id: "kerangka-utama",
        subjudul: "Taksonomi Aturan dan Enam Transformasi pada Matriks 3×3",
        kontenMarkdown: `Menurut taksonomi psikometris Raven serta pengembangan soal CAT BKN, aturan yang mengatur perubahan antar-sel dalam matriks 3×3 mencakup seluruh enam jenis transformasi visual ditambah dua kaidah struktural khas matriks (distribusi 3 nilai dan operasi penjumlahan/XOR):

1. **Distribusi Tiga Nilai (Kaidah Sudoku Visual)**
   Setiap baris dan setiap kolom memuat tepat tiga variasi berbeda tanpa pengulangan—misalnya tiga bentuk (\`circle\`, \`square\`, \`triangle\`) atau tiga jenis arsir (\`solid\`, \`outline\`, \`striped\`). Jika pada Baris 3 sudah muncul \`circle\` dan \`square\`, maka sel ke-9 wajib berisi \`triangle\`.

2. **Progresi Rotasi dan Refleksi**
   Elemen di dalam sel berputar secara teratur dari kiri ke kanan (misalnya +90° searah jarum jam per kolom) atau dicerminkan horizontal/vertikal dari sel 1 ke sel 2 lalu ke sel 3. Dalam matriks, rotasi baris dan rotasi kolom dapat memiliki besar sudut berbeda.

3. **Penambahan, Pengurangan, dan Operasi Superposisi (Gabung / XOR)**
   Jumlah elemen (titik, garis, atau bangun) bertambah atau berkurang secara aritmetis sepanjang baris (contoh: 1 → 2 → 3 titik, atau Kolom 1 + Kolom 2 = Kolom 3). Pada tingkat HOTS, berlaku **superposisi visual**: Kolom 1 dan Kolom 2 ditumpuk menjadi Kolom 3. Variasinya ada dua: **Union (OR)** di mana semua garis digabungkan, dan **Exclusive-OR (XOR)** di mana garis yang sama/tumpang tindih saling menghapus sementara garis yang berbeda tetap dipertahankan.

4. **Perubahan Warna dan Arsir (\`solid\`, \`outline\`, \`striped\`, \`half\`)**
   Jenis isian dapat mengikuti distribusi tiga nilai (\`solid\`, \`outline\`, \`striped\`), progresi kepadatan (\`outline\` → \`half\` → \`solid\`), ataupun aturan logika (misalnya \`solid\` + \`outline\` = \`half\`).

5. **Pergeseran Posisi (Translasi dalam Sel)**
   Satu elemen kecil (seperti titik atau bintang) bergeser dari kiri ke tengah ke kanan, atau bergerak mengelilingi sudut bingkai searah jarum jam di setiap kolom.

6. **Gabungan Dua Aturan Independen Sekaligus**
   Ciri khas soal matriks tingkat sedang hingga HOTS adalah dua atau tiga aturan berjalan serentak tanpa saling mengganggu. Contohnya: bentuk bangun mengikuti distribusi tiga nilai per baris, arsir mengikuti distribusi tiga nilai per kolom, **sekaligus** arah panah di dalamnya berotasi +90° dari kiri ke kanan.`,
        tabelRingkasan: {
          judul: "Taksonomi Aturan Matriks 3×3 (Adaptasi Raven & Carpenter et al.)",
          headers: ["Jenis Aturan", "Mekanisme Kerja", "Cara Verifikasi Cepat"],
          rows: [
            ["Distribusi 3 Nilai", "Tiap baris/kolom berisi 3 varian lengkap (bentuk/arsir)", "Cari elemen yang belum muncul di Baris 3 & Kolom 3"],
            ["Progresi Rotasi / Refleksi", "Sudut bertambah konsisten atau objek dicerminkan", "Ukur perubahan sel 1→2→3 di Baris 1 & 2"],
            ["Tambah / Kurang Elemen", "Jumlah komponen naik/turun atau Sel 1 ± Sel 2 = Sel 3", "Hitung angka elemen tiap sel, bentuk tabel 3×3 angka"],
            ["Perubahan Warna / Arsir", "solid, outline, striped, half bersiklus atau distribusi", "Cek apakah tiap baris memuat kombinasi arsir identik"],
            ["Pergeseran Posisi", "Objek berpindah teratur (kiri→tengah→kanan / sudut)", "Lacak koordinat 1 objek saja sepanjang baris"],
            ["Gabungan / Superposisi (XOR)", "Sel 1 & Sel 2 ditumpuk; bagian sama hilang/bertahan", "Tumpuk mental Sel 7 + Sel 8, lalu cek aturan sama/beda"],
          ],
        },
        rumusAtauPola: [
          "Prinsip Distribusi Lengkap: Himpunan(Baris 1) = Himpunan(Baris 2) = Himpunan(Baris 3) = {X, Y, Z}",
          "Superposisi Union (OR): Sel 3 = Sel 1 ∪ Sel 2 (semua elemen dipertahankan)",
          "Superposisi XOR (Hapus Sama): Sel 3 = (Sel 1 ∪ Sel 2) \\ (Sel 1 ∩ Sel 2)",
          "Verifikasi Dua Arah: Jawaban Sel 9 hasil pembacaan Baris 3 HARUS konsisten dengan pembacaan Kolom 3",
        ],
        contohSvg: {
          kind: "matriks",
          caption: "Contoh Matriks 3×3 Distribusi Ganda: Setiap baris dan kolom memuat 3 bentuk lengkap (circle, square, triangle) dan 3 arsir lengkap (solid, outline, striped).",
          cells: [
            { label: "1", elements: [{ shape: "circle", fill: "solid", x: 50, y: 50, scale: 0.8 }] },
            { label: "2", elements: [{ shape: "square", fill: "outline", x: 50, y: 50, scale: 0.8 }] },
            { label: "3", elements: [{ shape: "triangle", fill: "striped", x: 50, y: 50, scale: 0.8 }] },
            { label: "4", elements: [{ shape: "square", fill: "striped", x: 50, y: 50, scale: 0.8 }] },
            { label: "5", elements: [{ shape: "triangle", fill: "solid", x: 50, y: 50, scale: 0.8 }] },
            { label: "6", elements: [{ shape: "circle", fill: "outline", x: 50, y: 50, scale: 0.8 }] },
            { label: "7", elements: [{ shape: "triangle", fill: "outline", x: 50, y: 50, scale: 0.8 }] },
            { label: "8", elements: [{ shape: "circle", fill: "striped", x: 50, y: 50, scale: 0.8 }] },
            { label: "?", isBlank: true, elements: [] },
          ],
        },
        sitasiBab: "Carpenter, Just, & Shell, Psychological Review (1990); Raven et al. (2003)",
      },
      {
        id: "penerapan-kasus",
        subjudul: "Penerapan Kasus: Membongkar Matriks Multi-Aturan (Rotasi + Posisi + Arsir)",
        kontenMarkdown: `Mari kita telaah sebuah matriks 3×3 tingkat HOTS yang menggabungkan tiga mekanisme sekaligus: **rotasi panah**, **pergeseran posisi titik satelit**, dan **perubahan arsir**.

Perhatikan matriks contoh di bawah ini secara baris per baris:
- **Aturan 1 — Rotasi Panah**: Pada Baris 1, panah menghadap 0° (atas) di Kolom 1, lalu 90° (kanan) di Kolom 2, dan 180° (bawah) di Kolom 3. Terjadi rotasi +90° searah jarum jam per kolom. Cek Baris 2: 90° → 180° → 270° (konsisten +90°). Maka di Baris 3 (180° → 270° → ?), sel ke-9 pasti mengarah ke 360° (0°, menghadap atas). Cek juga secara vertikal di Kolom 3: 180° → 270° → 0° (konsisten +90° ke bawah!).
- **Aturan 2 — Arsir Panah**: Pada Baris 1, arsir berurutan \`solid\` → \`outline\` → \`half\`. Pada Baris 2, \`outline\` → \`half\` → \`solid\`. Ini adalah distribusi tiga nilai yang bergeser satu posisi tiap baris. Pada Baris 3 yang sudah memuat \`half\` dan \`solid\`, maka sel ke-9 wajib berarsir \`outline\`.
- **Aturan 3 — Pergeseran Posisi Titik**: Titik kecil pada Baris 1 berada di sudut kiri atas (x=20, y=20), lalu kanan atas (x=80, y=20), lalu kanan bawah (x=80, y=80)—artinya bergerak searah jarum jam per kolom. Pada Baris 2, titik berpindah kanan atas → kanan bawah → kiri bawah. Pada Baris 3, titik berpindah kanan bawah → kiri bawah → ?, sehingga di sel ke-9 titik pasti mendarat di sudut kiri atas.

Dengan memisahkan ketiga atribut di atas, sel ke-9 teridentifikasi tanpa keraguan sedikit pun: **panah menghadap atas (0°), arsir \`outline\`, dengan titik di sudut kiri atas**. Perhatikan bagaimana verifikasi vertikal (Kolom 3) memperkuat hasil pembacaan horizontal (Baris 3) sehingga tingkat keyakinan jawaban mencapai 100%.`,
        contohSvg: {
          kind: "matriks",
          caption: "Contoh Matriks 3×3 Multi-Aturan: Panah berotasi +90° CW per kolom & per baris, arsir mengikuti distribusi (solid/outline/half), dan titik berpindah sudut searah jarum jam.",
          cells: [
            {
              label: "1",
              elements: [
                { shape: "arrow", fill: "solid", rotation: 0, x: 50, y: 50, scale: 0.65 },
                { shape: "dot", fill: "solid", x: 20, y: 20, scale: 0.4 },
              ],
            },
            {
              label: "2",
              elements: [
                { shape: "arrow", fill: "outline", rotation: 90, x: 50, y: 50, scale: 0.65 },
                { shape: "dot", fill: "solid", x: 80, y: 20, scale: 0.4 },
              ],
            },
            {
              label: "3",
              elements: [
                { shape: "arrow", fill: "half", rotation: 180, x: 50, y: 50, scale: 0.65 },
                { shape: "dot", fill: "solid", x: 80, y: 80, scale: 0.4 },
              ],
            },
            {
              label: "4",
              elements: [
                { shape: "arrow", fill: "outline", rotation: 90, x: 50, y: 50, scale: 0.65 },
                { shape: "dot", fill: "solid", x: 80, y: 20, scale: 0.4 },
              ],
            },
            {
              label: "5",
              elements: [
                { shape: "arrow", fill: "half", rotation: 180, x: 50, y: 50, scale: 0.65 },
                { shape: "dot", fill: "solid", x: 80, y: 80, scale: 0.4 },
              ],
            },
            {
              label: "6",
              elements: [
                { shape: "arrow", fill: "solid", rotation: 270, x: 50, y: 50, scale: 0.65 },
                { shape: "dot", fill: "solid", x: 20, y: 80, scale: 0.4 },
              ],
            },
            {
              label: "7",
              elements: [
                { shape: "arrow", fill: "half", rotation: 180, x: 50, y: 50, scale: 0.65 },
                { shape: "dot", fill: "solid", x: 80, y: 80, scale: 0.4 },
              ],
            },
            {
              label: "8",
              elements: [
                { shape: "arrow", fill: "solid", rotation: 270, x: 50, y: 50, scale: 0.65 },
                { shape: "dot", fill: "solid", x: 20, y: 80, scale: 0.4 },
              ],
            },
            {
              label: "?",
              isBlank: true,
              elements: [],
            },
          ],
        },
        sitasiBab: "Raven, Raven, & Court, Manual for Raven's Progressive Matrices (2003)",
      },
      {
        id: "strategi-analisis",
        subjudul: "Protokol Pemindaian Matriks 3×3 di Bawah Tekanan Waktu",
        kontenMarkdown: `Karena memuat 8 gambar acuan sekaligus, soal penalaran matriks berpotensi menyedot waktu paling lama di antara semua soal figural jika dikerjakan tanpa protokol. Terapkan **Protokol 4-Pintu Matriks** berikut agar rata-rata waktu pengerjaan terjaga di kisaran 30–40 detik:

- **Pintu 1 — Cek Distribusi 3 Nilai (5 detik)**: Pindai cepat apakah tiga bentuk utama atau tiga jenis arsir muncul lengkap di Baris 1 dan Baris 2. Jika ya, langsung kunci bentuk dan arsir yang hilang di Baris 3, lalu eliminasi opsi A–E yang tidak sesuai.
- **Pintu 2 — Cek Aritmetika Elemen (5–8 detik)**: Jika jumlah titik, garis, atau sisi berbeda-beda di tiap sel, ubah matriks gambar menjadi matriks angka 3×3 di kepala (misalnya Baris 1: 2, 3, 5 → pola penjumlahan; atau 6, 4, 2 → pola pengurangan).
- **Pintu 3 — Cek Rotasi, Refleksi, atau Pergeseran (10 detik)**: Lacak satu komponen saja sepanjang Baris 1 lalu konfirmasi di Baris 2. Jika baris tidak menunjukkan pola jelas, segera alihkan arah baca ke **Kolom 1 → Kolom 2** atau **diagonal utama**.
- **Pintu 4 — Cek Superposisi Gabung/XOR (10 detik)**: Jika gambar terdiri dari garis-garis di dalam kotak yang tampak acak, bayangkan Sel 1 dan Sel 2 ditumpuk menjadi satu. Perhatikan apakah garis yang bertumpuk hilang (XOR) atau tetap ada (Union).

Ingatlah selalu: pada soal matriks, **pilihan jawaban adalah alat bantu diagnostik**. Jika Anda sudah mengunci satu aturan (misalnya bentuk harus \`triangle\`), langsung saring opsi A–E. Sering kali hanya tersisa 2 opsi, sehingga Anda cukup mencari satu aturan pembeda di antara kedua opsi tersebut tanpa harus memecahkan semua elemen di dalam matriks.`,
        tabelRingkasan: {
          judul: "Protokol 4-Pintu Penalaran Matriks 3×3",
          headers: ["Pintu", "Indikator Visual pada Kisi", "Aksi Cepat"],
          rows: [
            ["1. Distribusi", "Bentuk/arsir berulang 3 kali dalam posisi acak", "Lengkapi item yang hilang di Baris 3 & Kolom 3"],
            ["2. Aritmetika", "Jumlah titik/garis/sisi berubah-ubah", "Konversi sel ke angka, cek jumlah baris/kolom"],
            ["3. Gerak/Sudut", "Objek sama tapi arah/letaknya bergeser", "Ukur rotasi, cermin, atau langkah sudut"],
            ["4. Superposisi", "Banyak garis/ruas di dalam kisi tetap", "Uji tumpukan Sel 1 + Sel 2 = Sel 3 (OR vs XOR)"],
          ],
        },
        rumusAtauPola: [
          "Aturan Validasi Wajib: Hipotesis dari Baris 1 WAJIB lulus uji di Baris 2 sebelum dipakai di Baris 3",
          "Jika Baris Buntu → Langsung Baca Kolom (atas ke bawah) → Jika Masih Buntu, Uji Diagonal",
        ],
        sitasiBab: "KepmenPANRB Nomor 674 Tahun 2026; Carpenter, Just, & Shell (1990)",
      },
    ],
    contohTerpandu: [
      {
        soal: "Sebuah matriks 3×3 menampilkan tiga bangun (lingkaran, persegi, segitiga) dengan tiga jenis arsir (solid, outline, striped). Baris 1: lingkaran solid, persegi outline, segitiga striped. Baris 2: persegi striped, segitiga solid, lingkaran outline. Baris 3: segitiga outline, lingkaran striped, [?]. Tentukan isi sel ke-9.",
        kesulitan: "mudah",
        langkahPengerjaan: [
          "Uji Pintu 1 (Distribusi bentuk): Baris 1 dan Baris 2 masing-masing memuat lengkap {lingkaran, persegi, segitiga}. Pada Baris 3 sudah ada segitiga dan lingkaran, maka sel ke-9 wajib persegi.",
          "Uji distribusi arsir: Baris 1 dan Baris 2 masing-masing memuat lengkap {solid, outline, striped}. Pada Baris 3 sudah ada outline dan striped, maka sel ke-9 wajib solid.",
          "Verifikasi dengan Kolom 3: bentuk yang sudah ada adalah segitiga dan lingkaran (kurang persegi); arsir yang sudah ada adalah striped dan outline (kurang solid). Kedua arah 100% cocok.",
        ],
        jawaban: "Persegi dengan arsir solid.",
        alasanPengecohSalah:
          "Pengecoh biasanya menampilkan persegi outline (mengulang arsir di Baris 3) atau lingkaran solid (mengulang bentuk di Baris 3).",
      },
      {
        soal: "Pada matriks 3×3, setiap sel berisi potongan garis lurus di dalam bingkai persegi (atas, bawah, kiri, kanan, diagonal). Di Baris 1, Sel 1 memiliki garis atas & kiri; Sel 2 memiliki garis kiri & bawah; Sel 3 hanya memiliki garis atas & bawah. Di Baris 2, Sel 4 memiliki garis kanan & diagonal; Sel 5 memiliki garis bawah & diagonal; Sel 6 memiliki garis kanan & bawah. Jika di Baris 3, Sel 7 memiliki garis atas, kanan, & kiri, sedangkan Sel 8 memiliki garis kanan & bawah, garis apa saja yang muncul di Sel 9?",
        kesulitan: "sedang",
        langkahPengerjaan: [
          "Uji Pintu 4 (Superposisi): Bandingkan Sel 1 + Sel 2 terhadap Sel 3 di Baris 1. Garis 'kiri' muncul di keduanya dan HILANG di Sel 3, sedangkan 'atas' dan 'bawah' tetap ada → aturan XOR (hapus yang sama, simpan yang berbeda).",
          "Verifikasi di Baris 2: Sel 4 (kanan, diagonal) XOR Sel 5 (bawah, diagonal) → 'diagonal' hilang, tersisa 'kanan' dan 'bawah' (cocok dengan Sel 6).",
          "Terapkan XOR pada Baris 3: Sel 7 (atas, kanan, kiri) XOR Sel 8 (kanan, bawah).",
          "Garis 'kanan' muncul di keduanya sehingga terhapus. Garis yang tersisa adalah atas, kiri, dan bawah.",
        ],
        jawaban: "Bingkai berisi garis atas, kiri, dan bawah (membentuk huruf C menghadap kanan).",
        alasanPengecohSalah:
          "Pengecoh utama tetap menyertakan garis kanan (menggunakan aturan Union/OR alih-alih XOR) atau justru hanya menampilkan garis kanan (mengambil irisan/AND).",
      },
      {
        soal: "Pada matriks 3×3, setiap sel memiliki sebuah panah di tengah dan sejumlah titik di sudut bingkai. Baris 1: (panah 0°, 2 titik), (panah 90°, 3 titik), (panah 180°, 5 titik). Baris 2: (panah 45°, 1 titik), (panah 135°, 4 titik), (panah 225°, 5 titik). Baris 3: (panah 90°, 3 titik), (panah 180°, 4 titik), [?]. Selain itu, arsir panah pada tiap baris mengikuti urutan outline → half → solid. Tentukan wujud lengkap Sel 9.",
        kesulitan: "HOTS",
        langkahPengerjaan: [
          "Dekomposisi menjadi 3 aturan independen: rotasi panah, jumlah titik, dan arsir panah.",
          "Aturan Rotasi: Baris 1 (0° → 90° → 180°, +90° per kolom), Baris 2 (45° → 135° → 225°, +90° per kolom). Maka Baris 3: 90° → 180° → 270° (menghadap kiri).",
          "Aturan Jumlah Titik: Baris 1 (2 + 3 = 5), Baris 2 (1 + 4 = 5). Polanya adalah Kolom 1 + Kolom 2 = Kolom 3. Maka Baris 3: 3 + 4 = 7 titik.",
          "Aturan Arsir: Setiap baris mengikuti outline → half → solid, sehingga Kolom 3 (Sel 9) pasti berarsir solid.",
        ],
        jawaban: "Panah menghadap ke kiri (270°) berarsir solid dengan 7 titik.",
        alasanPengecohSalah:
          "Pengecoh HOTS umumnya memasang 5 titik (terjebak mengira Kolom 3 selalu berjumlah 5 seperti Baris 1 dan 2) atau panah 270° berarsir half.",
      },
    ],
    jebakanUmum: [
      {
        judul: "Menarik Kesimpulan Hanya dari Baris 1",
        penjelasan:
          "Sering kali Baris 1 tampak cocok dengan dua aturan berbeda (misalnya jumlah selalu 5 vs Kolom 1 + Kolom 2 = Kolom 3). Tanpa mengecek Baris 2, peserta mudah memilih aturan yang keliru.",
        caraMenghindari:
          "Jadikan verifikasi di Baris 2 sebagai syarat mutlak sebelum menerapkan aturan ke Baris 3.",
      },
      {
        judul: "Tertukar Antara Operasi Union (OR) dan XOR",
        penjelasan:
          "Pada matriks garis bertumpuk, peserta sering tidak teliti mengecek nasib garis yang muncul di kedua sel pertama: apakah tetap ada atau saling menghapus.",
        caraMenghindari:
          "Pilih tepat satu garis yang muncul sama di Sel 1 dan Sel 2, lalu lihat apakah garis itu masih ada di Sel 3.",
      },
      {
        judul: "Hanya Membaca Horizontal Padahal Aturannya Vertikal",
        penjelasan:
          "Sebagian soal matriks menyusun progresi rotasi atau penambahan elemen dari atas ke bawah (per kolom), bukan kiri ke kanan.",
        caraMenghindari:
          "Jika Baris 1 dan Baris 2 tidak membentuk aturan bersih dalam 10 detik, segera putar arah baca ke Kolom 1 dan Kolom 2.",
      },
      {
        judul: "Kewalahan oleh Visual Padat Tanpa Dekomposisi",
        penjelasan:
          "Mencoba memproses bentuk, arsir, sudut, dan posisi secara bersamaan membuat otak gagal melihat pola sederhana di balik tiap fitur.",
        caraMenghindari:
          "Pecah gambar menjadi satu fitur per lintasan, dan langsung eliminasi opsi A–E begitu satu fitur terkunci.",
      },
    ],
    trikCepat: [
      "Selalu cek Pintu 1 (distribusi 3 bentuk/arsir) terlebih dahulu karena itu pola tercepat untuk menggugurkan 2–3 opsi.",
      "Konversikan jumlah elemen tiap sel menjadi tabel angka 3×3 di benak untuk mendeteksi pola penjumlahan, pengurangan, atau deret.",
      "Gunakan Sel 9 sebagai titik uji silang: hasil dari Baris 3 harus selaras dengan hasil dari Kolom 3.",
      "Pada matriks garis tumpang tindih, cukup cek satu segmen garis yang sama antara Sel 1 dan Sel 2 untuk membedakan OR dan XOR.",
      "Jika tersisa dua opsi, bandingkan langsung perbedaan keduanya lalu cek fitur pembeda itu saja pada Baris 1 dan Baris 2.",
    ],
    rangkumanSatuMenit:
      "Penalaran Matriks 3×3 menguji kemampuan menemukan aturan dua dimensi (baris dan kolom) untuk melengkapi sel ke-9. Strategi paling andal adalah melakukan dekomposisi fitur—memisahkan distribusi bentuk/arsir (solid, outline, striped, half), rotasi dan refleksi, penambahan/pengurangan elemen, pergeseran posisi, hingga superposisi (OR/XOR)—lalu mengujinya melalui Protokol 4-Pintu. Setiap hipotesis dari Baris 1 wajib diverifikasi pada Baris 2 dan diuji silang dengan Kolom 3 agar jawaban akhir bebas dari jebakan pengecoh.",
    kartuIngat: [
      {
        depan: "Apa perbedaan aturan superposisi Union (OR) dan XOR pada matriks 3×3?",
        belakang: "Pada Union (OR), semua garis dari Sel 1 dan Sel 2 digabungkan; pada XOR, garis yang sama/tumpang tindih saling menghapus dan hanya garis yang berbeda yang tersisa.",
      },
      {
        depan: "Mengapa hipotesis pola dari Baris 1 tidak boleh langsung dipakai untuk Sel 9?",
        belakang: "Karena satu baris saja sering bisa dijelaskan oleh dua aturan berbeda; Baris 2 wajib digunakan untuk memverifikasi aturan yang sebenarnya.",
      },
      {
        depan: "Apa yang dimaksud dengan kaidah distribusi tiga nilai (Sudoku visual) pada matriks?",
        belakang: "Setiap baris dan setiap kolom memuat tepat tiga variasi bentuk atau arsir yang lengkap tanpa pengulangan.",
      },
      {
        depan: "Apa langkah cepat jika pembacaan baris (horizontal) pada matriks 3×3 terasa buntu?",
        belakang: "Segera alihkan pembacaan ke arah kolom (vertikal dari atas ke bawah), atau uji pola diagonal dan superposisi garis.",
      },
    ],
    latihanMiniIds: [
      "penalaran-matriks-01",
      "penalaran-matriks-02",
      "penalaran-matriks-03",
      "penalaran-matriks-04",
      "penalaran-matriks-05",
    ],
    topikTerkaitBerikutnya: "pelayanan-publik",
    sumber: [
      {
        judul: "Keputusan Menteri PANRB Nomor 674 Tahun 2026 tentang Nilai Ambang Batas dan Kisi-Kisi SKD CPNS Tahun Anggaran 2026",
        lembagaPenerbit: "Kementerian Pendayagunaan Aparatur Negara dan Reformasi Birokrasi RI",
        nomorDanTahun: "KepmenPANRB No. 674 Tahun 2026",
        isPrimer: true,
        dipakaiDiBab: ["konsep-inti", "strategi-analisis"],
      },
      {
        judul: "What One Intelligence Test Measures: A Theoretical Account of the Processing in the Raven Progressive Matrices Test",
        lembagaPenerbit: "American Psychological Association (Psychological Review, Vol. 97, No. 3)",
        nomorDanTahun: "Carpenter, Just, & Shell (1990)",
        isPrimer: false,
        dipakaiDiBab: ["konsep-inti", "kerangka-utama", "strategi-analisis"],
      },
      {
        judul: "Manual for Raven's Progressive Matrices and Vocabulary Scales",
        lembagaPenerbit: "Harcourt Assessment / Pearson",
        nomorDanTahun: "Raven, Raven, & Court (2003)",
        isPrimer: false,
        dipakaiDiBab: ["kerangka-utama", "penerapan-kasus"],
      },
    ],
  },
];
