import type { Question } from "@/types/question";

export const SOAL_TIU_FIGURAL: Question[] = [
  // =========================================================================
  // TOPIK 1: SERIAL (10 Soal: 6 Pilihan Ganda + 4 Drag Susun)
  // =========================================================================
  {
    id: "serial-01",
    subtes: "TIU",
    topik: "Serial",
    subtopik: "Rotasi Searah Jarum Jam",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "mudah",
    pertanyaan:
      "Perhatikan urutan gambar panah berikut. Tentukan gambar yang paling tepat untuk melengkapi kotak keempat!",
    figuralSvg: {
      kind: "serial",
      caption: "Amati perubahan arah panah dari kotak 1 hingga kotak 3.",
      cells: [
        { label: "1", elements: [{ shape: "arrow", fill: "solid", rotation: 0, scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        { label: "2", elements: [{ shape: "arrow", fill: "solid", rotation: 90, scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        { label: "3", elements: [{ shape: "arrow", fill: "solid", rotation: 180, scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        { label: "?", isBlank: true, elements: [] },
      ],
      optionCells: {
        A: { elements: [{ shape: "arrow", fill: "solid", rotation: 0, scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        B: { elements: [{ shape: "arrow", fill: "solid", rotation: 90, scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        C: { elements: [{ shape: "arrow", fill: "solid", rotation: 270, scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        D: { elements: [{ shape: "arrow", fill: "solid", rotation: 180, scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        E: { elements: [{ shape: "arrow", fill: "outline", rotation: 270, scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
      },
    },
    opsi: {
      A: "Panah solid menghadap ke atas (0°)",
      B: "Panah solid menghadap ke kanan (90°)",
      C: "Panah solid menghadap ke kiri (270°)",
      D: "Panah solid menghadap ke bawah (180°)",
      E: "Panah outline menghadap ke kiri (270°)",
    },
    kunciJawaban: "C",
    pembahasan:
      "Panah berotasi 90° searah jarum jam pada setiap langkah: atas (0°) → kanan (90°) → bawah (180°). Oleh karena itu, langkah keempat harus menghadap ke kiri (270°). Isi panah tetap solid di seluruh urutan, sehingga jawaban yang tepat adalah C.",
    trik: "Ubah arah panah menjadi angka jam: 12 → 3 → 6 → 9 (kiri).",
    estimasiDetik: 35,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan biasanya terjadi karena keliru membaca arah putaran (mengira berlawanan jarum jam) atau mengabaikan jenis arsiran panah.",
      kenapaJawabanBenarTepat:
        "Dari 0° ke 90° lalu 180° terjadi penambahan konstan +90° searah jarum jam dengan isi tetap solid, sehingga 180° + 90° = 270° (kiri) solid.",
      kenapaPengecohTerdekatSalah:
        "Opsi E memiliki arah yang sama (270°/kiri), tetapi isinya berubah menjadi outline padahal pola isi tidak pernah berubah.",
      trik: "Cek arah rotasi terlebih dahulu, lalu pastikan atribut lain (isi/warna) tetap konsisten.",
    },
    materiId: "serial",
    babMateriId: "konsep-inti",
  },
  {
    id: "serial-02",
    subtes: "TIU",
    topik: "Serial",
    subtopik: "Pergeseran Posisi Sudut",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Perhatikan perpindahan titik hitam di dalam persegi berikut. Manakah posisi yang tepat untuk kotak keempat?",
    figuralSvg: {
      kind: "serial",
      caption: "Titik berpindah dari satu sudut ke sudut berikutnya.",
      cells: [
        {
          label: "1",
          elements: [
            { shape: "square", fill: "outline", scale: 1.0, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.35, x: 25, y: 25, color: "#2563eb" },
          ],
        },
        {
          label: "2",
          elements: [
            { shape: "square", fill: "outline", scale: 1.0, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.35, x: 75, y: 25, color: "#2563eb" },
          ],
        },
        {
          label: "3",
          elements: [
            { shape: "square", fill: "outline", scale: 1.0, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.35, x: 75, y: 75, color: "#2563eb" },
          ],
        },
        { label: "?", isBlank: true, elements: [] },
      ],
      optionCells: {
        A: {
          elements: [
            { shape: "square", fill: "outline", scale: 1.0, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.35, x: 25, y: 25, color: "#2563eb" },
          ],
        },
        B: {
          elements: [
            { shape: "square", fill: "outline", scale: 1.0, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.35, x: 25, y: 75, color: "#2563eb" },
          ],
        },
        C: {
          elements: [
            { shape: "square", fill: "outline", scale: 1.0, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.35, x: 75, y: 25, color: "#2563eb" },
          ],
        },
        D: {
          elements: [
            { shape: "square", fill: "outline", scale: 1.0, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.35, x: 75, y: 75, color: "#2563eb" },
          ],
        },
        E: {
          elements: [
            { shape: "square", fill: "outline", scale: 1.0, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.35, x: 50, y: 50, color: "#2563eb" },
          ],
        },
      },
    },
    opsi: {
      A: "Titik berada di sudut kiri-atas",
      B: "Titik berada di sudut kiri-bawah",
      C: "Titik berada di sudut kanan-atas",
      D: "Titik berada di sudut kanan-bawah",
      E: "Titik berada di tengah persegi",
    },
    kunciJawaban: "B",
    pembahasan:
      "Titik bergerak searah jarum jam mengelilingi keempat sudut persegi: kiri-atas → kanan-atas → kanan-bawah. Melanjutkan lintasan yang sama, posisi keempat adalah sudut kiri-bawah. Jadi, jawaban yang benar adalah B.",
    trik: "Tandai 4 sudut sebagai 1-2-3-4 searah jarum jam; setelah sudut 3 pasti sudut 4 (kiri-bawah).",
    estimasiDetik: 45,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering terkecoh memilih sudut awal (kiri-atas) karena mengira pola langsung berulang pada langkah keempat.",
      kenapaJawabanBenarTepat:
        "Persegi memiliki 4 sudut unik sehingga satu siklus penuh membutuhkan 4 langkah: kiri-atas, kanan-atas, kanan-bawah, lalu kiri-bawah.",
      kenapaPengecohTerdekatSalah:
        "Opsi A (kiri-atas) baru muncul pada langkah kelima jika siklus dilanjutkan, bukan pada langkah keempat.",
      trik: "Hitung jumlah posisi yang tersedia (4 sudut) agar tidak terlalu cepat mengulang siklus.",
    },
    materiId: "serial",
    babMateriId: "kerangka-utama",
  },
  {
    id: "serial-03",
    subtes: "TIU",
    topik: "Serial",
    subtopik: "Penambahan Elemen Progresif",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Amati perkembangan jumlah titik satelit di sekitar bintang pada deret gambar berikut. Tentukan gambar pada kotak kelima!",
    figuralSvg: {
      kind: "serial",
      caption: "Hitung jumlah titik di sekeliling bintang pada setiap kotak.",
      cells: [
        { label: "1", elements: [{ shape: "star", fill: "outline", scale: 0.75, x: 50, y: 50, count: 1, color: "#1e293b" }] },
        { label: "2", elements: [{ shape: "star", fill: "outline", scale: 0.75, x: 50, y: 50, count: 2, color: "#1e293b" }] },
        { label: "3", elements: [{ shape: "star", fill: "outline", scale: 0.75, x: 50, y: 50, count: 3, color: "#1e293b" }] },
        { label: "4", elements: [{ shape: "star", fill: "outline", scale: 0.75, x: 50, y: 50, count: 4, color: "#1e293b" }] },
        { label: "?", isBlank: true, elements: [] },
      ],
      optionCells: {
        A: { elements: [{ shape: "star", fill: "outline", scale: 0.75, x: 50, y: 50, count: 3, color: "#1e293b" }] },
        B: { elements: [{ shape: "star", fill: "outline", scale: 0.75, x: 50, y: 50, count: 4, color: "#1e293b" }] },
        C: { elements: [{ shape: "star", fill: "outline", scale: 0.75, x: 50, y: 50, count: 6, color: "#1e293b" }] },
        D: { elements: [{ shape: "star", fill: "outline", scale: 0.75, x: 50, y: 50, count: 5, color: "#1e293b" }] },
        E: { elements: [{ shape: "star", fill: "solid", scale: 0.75, x: 50, y: 50, count: 5, color: "#1e293b" }] },
      },
    },
    opsi: {
      A: "Bintang outline dengan 3 titik",
      B: "Bintang outline dengan 4 titik",
      C: "Bintang outline dengan 6 titik",
      D: "Bintang outline dengan 5 titik",
      E: "Bintang solid dengan 5 titik",
    },
    kunciJawaban: "D",
    pembahasan:
      "Jumlah titik di sekitar bintang bertambah secara teratur +1 pada setiap kotak: 1 → 2 → 3 → 4. Maka pada kotak kelima harus terdapat 5 titik. Karena bentuk bintang selalu berupa garis tepi (outline), jawaban yang tepat adalah D.",
    trik: "Ubah elemen yang bertambah menjadi deret angka sederhana (1, 2, 3, 4, ? → 5).",
    estimasiDetik: 45,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan sering terjadi karena terburu-buru memilih gambar dengan 5 titik tanpa memeriksa apakah bintangnya outline atau solid.",
      kenapaJawabanBenarTepat:
        "Pola aritmetika +1 menghasilkan 5 titik pada langkah kelima, sementara bintang tetap mempertahankan gaya outline yang konsisten.",
      kenapaPengecohTerdekatSalah:
        "Opsi E memiliki jumlah titik benar (5), tetapi bintangnya berubah menjadi solid padahal tidak ada pola perubahan isi.",
      trik: "Selalu verifikasi objek statis (bintang outline) setelah menemukan pola objek dinamis (jumlah titik).",
    },
    materiId: "serial",
    babMateriId: "kerangka-utama",
  },
  {
    id: "serial-04",
    subtes: "TIU",
    topik: "Serial",
    subtopik: "Rotasi 45° + Alternasi Isi",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Perhatikan dua perubahan sekaligus pada segitiga berikut: arah rotasi dan pola arsirannya. Tentukan gambar yang tepat untuk kotak kelima!",
    figuralSvg: {
      kind: "serial",
      caption: "Amati perubahan sudut dan isi segitiga secara bersamaan.",
      cells: [
        { label: "1", elements: [{ shape: "triangle", fill: "solid", rotation: 0, scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        { label: "2", elements: [{ shape: "triangle", fill: "outline", rotation: 45, scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        { label: "3", elements: [{ shape: "triangle", fill: "solid", rotation: 90, scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        { label: "4", elements: [{ shape: "triangle", fill: "outline", rotation: 135, scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        { label: "?", isBlank: true, elements: [] },
      ],
      optionCells: {
        A: { elements: [{ shape: "triangle", fill: "solid", rotation: 180, scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        B: { elements: [{ shape: "triangle", fill: "outline", rotation: 180, scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        C: { elements: [{ shape: "triangle", fill: "solid", rotation: 135, scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        D: { elements: [{ shape: "triangle", fill: "solid", rotation: 225, scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        E: { elements: [{ shape: "triangle", fill: "striped", rotation: 180, scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
      },
    },
    opsi: {
      A: "Segitiga solid menghadap bawah (180°)",
      B: "Segitiga outline menghadap bawah (180°)",
      C: "Segitiga solid miring kanan-bawah (135°)",
      D: "Segitiga solid miring kiri-bawah (225°)",
      E: "Segitiga bergaris menghadap bawah (180°)",
    },
    kunciJawaban: "A",
    pembahasan:
      "Terdapat dua aturan simultan. Pertama, segitiga berotasi +45° searah jarum jam: 0° → 45° → 90° → 135° → 180° (menghadap bawah). Kedua, pola isi berganti selang-seling: solid → outline → solid → outline → solid. Gabungan keduanya menghasilkan segitiga solid 180° (opsi A).",
    trik: "Pisahkan analisis: cek pola isi dulu (ganjil = solid, genap = outline) untuk mengeliminasi opsi B dan E secara instan.",
    estimasiDetik: 65,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Sering kali peserta hanya fokus menghitung sudut rotasi hingga benar (180°), tetapi lupa melacak pergantian solid–outline.",
      kenapaJawabanBenarTepat:
        "Langkah ke-5 (posisi ganjil) wajib berpola solid, dan penambahan sudut 135° + 45° menghasilkan 180° tepat menghadap ke bawah.",
      kenapaPengecohTerdekatSalah:
        "Opsi B memiliki rotasi benar (180°) tetapi isinya outline, sedangkan opsi D memiliki isi benar (solid) tetapi kelebihan putaran 45° (225°).",
      trik: "Gunakan eliminasi bertahap: saring berdasarkan atribut termudah (isi), lalu kunci jawaban dengan atribut rotasi.",
    },
    materiId: "serial",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "serial-05",
    subtes: "TIU",
    topik: "Serial",
    subtopik: "Rotasi Berlawanan + Deret Titik",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Amati perubahan arah panah dan jumlah titik satelit pada urutan berikut. Manakah gambar yang tepat untuk melengkapi kotak keempat?",
    figuralSvg: {
      kind: "serial",
      caption: "Perhatikan arah putaran panah dan lonjakan jumlah titik.",
      cells: [
        { label: "1", elements: [{ shape: "arrow", fill: "solid", rotation: 0, scale: 0.75, x: 50, y: 50, count: 1, color: "#0f766e" }] },
        { label: "2", elements: [{ shape: "arrow", fill: "solid", rotation: 270, scale: 0.75, x: 50, y: 50, count: 3, color: "#0f766e" }] },
        { label: "3", elements: [{ shape: "arrow", fill: "solid", rotation: 180, scale: 0.75, x: 50, y: 50, count: 5, color: "#0f766e" }] },
        { label: "?", isBlank: true, elements: [] },
      ],
      optionCells: {
        A: { elements: [{ shape: "arrow", fill: "solid", rotation: 90, scale: 0.75, x: 50, y: 50, count: 6, color: "#0f766e" }] },
        B: { elements: [{ shape: "arrow", fill: "solid", rotation: 270, scale: 0.75, x: 50, y: 50, count: 7, color: "#0f766e" }] },
        C: { elements: [{ shape: "arrow", fill: "solid", rotation: 90, scale: 0.75, x: 50, y: 50, count: 5, color: "#0f766e" }] },
        D: { elements: [{ shape: "arrow", fill: "solid", rotation: 0, scale: 0.75, x: 50, y: 50, count: 7, color: "#0f766e" }] },
        E: { elements: [{ shape: "arrow", fill: "solid", rotation: 90, scale: 0.75, x: 50, y: 50, count: 7, color: "#0f766e" }] },
      },
    },
    opsi: {
      A: "Panah menghadap kanan (90°) dengan 6 titik",
      B: "Panah menghadap kiri (270°) dengan 7 titik",
      C: "Panah menghadap kanan (90°) dengan 5 titik",
      D: "Panah menghadap atas (0°) dengan 7 titik",
      E: "Panah menghadap kanan (90°) dengan 7 titik",
    },
    kunciJawaban: "E",
    pembahasan:
      "Aturan pertama: panah berotasi 90° berlawanan arah jarum jam: atas (0°) → kiri (270°) → bawah (180°) → kanan (90°). Aturan kedua: jumlah titik membentuk deret bilangan ganjil (+2): 1 → 3 → 5 → 7. Jadi, gambar keempat adalah panah menghadap kanan dengan 7 titik (opsi E).",
    trik: "Cek jumlah titik dulu (1, 3, 5 → 7) untuk menyisakan opsi B, D, E, lalu tentukan arah rotasi berlawanan jarum jam.",
    estimasiDetik: 65,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering keliru mengira panah berputar searah jarum jam atau salah menghitung selisih titik (+1 alih-alih +2).",
      kenapaJawabanBenarTepat:
        "Rotasi -90° dari bawah (180°) menghasilkan arah kanan (90°), dan deret 1, 3, 5 bertambah +2 menjadi 7 titik.",
      kenapaPengecohTerdekatSalah:
        "Opsi A benar pada arah panah (90°) tetapi salah jumlah titik (6), sedangkan opsi B benar jumlah titik (7) tetapi salah arah putaran.",
      trik: "Pastikan arah putaran antara gambar 1 dan 2 (atas ke kiri = berlawanan jarum jam) sebelum memprediksi gambar akhir.",
    },
    materiId: "serial",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "serial-06",
    subtes: "TIU",
    topik: "Serial",
    subtopik: "Rotasi Progresif + Pergeseran Titik",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan:
      "Perhatikan perubahan sudut garis di pusat, posisi titik di tepi, dan isi titik pada deret berikut. Tentukan gambar keempat yang paling tepat!",
    figuralSvg: {
      kind: "serial",
      caption: "Tiga atribut berubah serentak: sudut garis, posisi titik, dan isi titik.",
      cells: [
        {
          label: "1",
          elements: [
            { shape: "line", fill: "solid", rotation: 0, scale: 0.85, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.3, x: 50, y: 18, color: "#dc2626" },
          ],
        },
        {
          label: "2",
          elements: [
            { shape: "line", fill: "solid", rotation: 45, scale: 0.85, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "outline", scale: 0.3, x: 18, y: 50, color: "#dc2626" },
          ],
        },
        {
          label: "3",
          elements: [
            { shape: "line", fill: "solid", rotation: 135, scale: 0.85, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.3, x: 50, y: 82, color: "#dc2626" },
          ],
        },
        { label: "?", isBlank: true, elements: [] },
      ],
      optionCells: {
        A: {
          elements: [
            { shape: "line", fill: "solid", rotation: 270, scale: 0.85, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.3, x: 82, y: 50, color: "#dc2626" },
          ],
        },
        B: {
          elements: [
            { shape: "line", fill: "solid", rotation: 225, scale: 0.85, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "outline", scale: 0.3, x: 82, y: 50, color: "#dc2626" },
          ],
        },
        C: {
          elements: [
            { shape: "line", fill: "solid", rotation: 270, scale: 0.85, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "outline", scale: 0.3, x: 82, y: 50, color: "#dc2626" },
          ],
        },
        D: {
          elements: [
            { shape: "line", fill: "solid", rotation: 270, scale: 0.85, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "outline", scale: 0.3, x: 18, y: 50, color: "#dc2626" },
          ],
        },
        E: {
          elements: [
            { shape: "line", fill: "solid", rotation: 180, scale: 0.85, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "outline", scale: 0.3, x: 82, y: 50, color: "#dc2626" },
          ],
        },
      },
    },
    opsi: {
      A: "Garis horizontal (270°) dengan titik solid di kanan",
      B: "Garis miring (225°) dengan titik outline di kanan",
      C: "Garis horizontal (270°) dengan titik outline di kanan",
      D: "Garis horizontal (270°) dengan titik outline di kiri",
      E: "Garis vertikal (180°) dengan titik outline di kanan",
    },
    kunciJawaban: "C",
    pembahasan:
      "Tiga aturan bekerja bersamaan. (1) Garis berotasi progresif dengan kenaikan sudut +45°, +90°, lalu +135°: 0° → 45° → 135° → 270° (horizontal). (2) Titik berpindah 90° berlawanan jarum jam: atas → kiri → bawah → kanan. (3) Isi titik berganti selang-seling: solid → outline → solid → outline. Hasilnya adalah opsi C.",
    trik: "Selisih rotasi tidak selalu konstan! Hitung beda sudut antar-kotak: +45°, +90°, maka berikutnya +135°.",
    estimasiDetik: 85,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Banyak peserta menganggap kenaikan sudut tetap +90° (sehingga memilih 225°) atau lupa mengecek pergantian solid–outline pada titik.",
      kenapaJawabanBenarTepat:
        "Kenaikan sudut membentuk deret aritmetika (+45°, +90°, +135°) sehingga 135° + 135° = 270°, disertai titik outline di tepi kanan.",
      kenapaPengecohTerdekatSalah:
        "Opsi A hanya salah pada isi titik (solid alih-alih outline), sedangkan opsi B hanya salah pada sudut garis (225° alih-alih 270°).",
      trik: "Untuk soal HOTS multi-aturan, buat tabel mental cepat: [Garis: 270°, Posisi: kanan, Isi: outline].",
    },
    materiId: "serial",
    babMateriId: "strategi-analisis",
  },
  {
    id: "serial-07",
    subtes: "TIU",
    topik: "Serial",
    subtopik: "Siklus Pola Arsiran",
    tipeInteraksi: "drag-susun",
    kesulitan: "sedang",
    pertanyaan:
      "Seret dan letakkan gambar yang tepat untuk melengkapi siklus perubahan arsiran wajik pada kotak keempat!",
    figuralSvg: {
      kind: "serial",
      caption: "Pola isi wajik berubah secara teratur dari padat hingga kosong.",
      cells: [
        { label: "1", elements: [{ shape: "diamond", fill: "solid", scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        { label: "2", elements: [{ shape: "diamond", fill: "half", scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        { label: "3", elements: [{ shape: "diamond", fill: "striped", scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        { label: "?", isBlank: true, elements: [] },
      ],
    },
    modeSusun: "serial",
    potonganSusun: [
      {
        id: "p1",
        teks: "Wajik solid",
        svg: { elements: [{ shape: "diamond", fill: "solid", scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
      },
      {
        id: "p2",
        teks: "Wajik outline",
        svg: { elements: [{ shape: "diamond", fill: "outline", scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
      },
      {
        id: "p3",
        teks: "Wajik bergaris",
        svg: { elements: [{ shape: "diamond", fill: "striped", scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
      },
      {
        id: "p4",
        teks: "Wajik setengah isi",
        svg: { elements: [{ shape: "diamond", fill: "half", scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
      },
    ],
    susunanBenar: ["p2"],
    pembahasan:
      "Kepadatan isi wajik berkurang secara bertahap dari penuh hingga kosong: solid (penuh) → half (setengah) → striped (bergaris) → outline (kosong). Setiap jenis isi hanya muncul sekali dalam empat kotak pertama. Oleh karena itu, gambar yang tepat adalah wajik outline.",
    trik: "Urutkan tingkat kepadatan arsiran dari paling gelap (solid) ke paling terang (outline).",
    estimasiDetik: 45,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta terkadang mengira pola langsung kembali ke solid pada langkah keempat.",
      kenapaJawabanBenarTepat:
        "Terdapat 4 variasi arsiran baku (solid, half, striped, outline), sehingga urutan keempat melengkapi variasi terakhir yaitu outline.",
      kenapaPengecohTerdekatSalah:
        "Wajik solid (p1) sudah muncul di kotak pertama, sehingga tidak melengkapi gradasi kepadatan yang sedang menurun.",
      trik: "Kenali 4 tingkat arsiran figural: solid, half, striped, dan outline.",
    },
    materiId: "serial",
    babMateriId: "kerangka-utama",
  },
  {
    id: "serial-08",
    subtes: "TIU",
    topik: "Serial",
    subtopik: "Skala Menyusut + Rotasi 45°",
    tipeInteraksi: "drag-susun",
    kesulitan: "sulit",
    pertanyaan:
      "Seret gambar yang tepat untuk melengkapi kotak keempat berdasarkan perubahan ukuran dan rotasi persegi berikut!",
    figuralSvg: {
      kind: "serial",
      caption: "Perhatikan ukuran persegi dan sudut kemiringannya secara bersamaan.",
      cells: [
        { label: "1", elements: [{ shape: "square", fill: "outline", rotation: 0, scale: 1.0, x: 50, y: 50, color: "#2563eb" }] },
        { label: "2", elements: [{ shape: "square", fill: "outline", rotation: 45, scale: 0.8, x: 50, y: 50, color: "#2563eb" }] },
        { label: "3", elements: [{ shape: "square", fill: "outline", rotation: 90, scale: 0.6, x: 50, y: 50, color: "#2563eb" }] },
        { label: "?", isBlank: true, elements: [] },
      ],
    },
    modeSusun: "serial",
    potonganSusun: [
      {
        id: "p1",
        teks: "Persegi kecil miring 135°",
        svg: { elements: [{ shape: "square", fill: "outline", rotation: 135, scale: 0.4, x: 50, y: 50, color: "#2563eb" }] },
      },
      {
        id: "p2",
        teks: "Persegi kecil tegak 90°",
        svg: { elements: [{ shape: "square", fill: "outline", rotation: 90, scale: 0.4, x: 50, y: 50, color: "#2563eb" }] },
      },
      {
        id: "p3",
        teks: "Persegi sedang miring 135°",
        svg: { elements: [{ shape: "square", fill: "outline", rotation: 135, scale: 0.6, x: 50, y: 50, color: "#2563eb" }] },
      },
      {
        id: "p4",
        teks: "Persegi kecil tegak 180°",
        svg: { elements: [{ shape: "square", fill: "outline", rotation: 180, scale: 0.4, x: 50, y: 50, color: "#2563eb" }] },
      },
    ],
    susunanBenar: ["p1"],
    pembahasan:
      "Persegi mengalami dua transformasi serentak. Ukuran (skala) menyusut konstan -0,2 tiap langkah: 1,0 → 0,8 → 0,6 → 0,4. Sementara itu, sudut rotasi bertambah +45° searah jarum jam: 0° (tegak) → 45° (miring) → 90° (tegak) → 135° (miring). Jadi jawaban yang tepat adalah persegi kecil miring 135°.",
    trik: "Perhatikan pola orientasi persegi: tegak → miring → tegak → miring, sambil ukurannya terus mengecil.",
    estimasiDetik: 65,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Karena persegi simetris setiap 90°, peserta sering lupa bahwa rotasi 45° membuat bentuknya bergantian antara tegak dan miring (seperti wajik).",
      kenapaJawabanBenarTepat:
        "Kotak keempat harus lebih kecil dari kotak ketiga (skala 0,4) sekaligus berorientasi miring (135°).",
      kenapaPengecohTerdekatSalah:
        "Potongan p3 memiliki orientasi miring yang benar tetapi ukurannya tidak mengecil dari kotak ketiga; p2 ukurannya benar tetapi tidak berotasi.",
      trik: "Untuk bentuk simetris seperti persegi, cek alternasi tegak–miring (kelipatan 45°) serta perbandingan ukuran terhadap kotak sebelumnya.",
    },
    materiId: "serial",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "serial-09",
    subtes: "TIU",
    topik: "Serial",
    subtopik: "Dua Objek Bergerak Berlawanan",
    tipeInteraksi: "drag-susun",
    kesulitan: "sulit",
    pertanyaan:
      "Dua objek dalam kotak bergerak dengan arah berlawanan secara independen. Seret gambar yang tepat untuk melengkapi kotak keempat!",
    figuralSvg: {
      kind: "serial",
      caption: "Lacak pergerakan lingkaran di baris atas dan tanda plus di baris bawah secara terpisah.",
      cells: [
        {
          label: "1",
          elements: [
            { shape: "circle", fill: "solid", scale: 0.35, x: 20, y: 25, color: "#1e293b" },
            { shape: "cross", fill: "outline", scale: 0.4, x: 80, y: 75, color: "#dc2626" },
          ],
        },
        {
          label: "2",
          elements: [
            { shape: "circle", fill: "solid", scale: 0.35, x: 40, y: 25, color: "#1e293b" },
            { shape: "cross", fill: "outline", scale: 0.4, x: 60, y: 75, color: "#dc2626" },
          ],
        },
        {
          label: "3",
          elements: [
            { shape: "circle", fill: "solid", scale: 0.35, x: 60, y: 25, color: "#1e293b" },
            { shape: "cross", fill: "outline", scale: 0.4, x: 40, y: 75, color: "#dc2626" },
          ],
        },
        { label: "?", isBlank: true, elements: [] },
      ],
    },
    modeSusun: "serial",
    potonganSusun: [
      {
        id: "p1",
        teks: "Lingkaran di kanan-atas, plus tetap di kiri-tengah",
        svg: {
          elements: [
            { shape: "circle", fill: "solid", scale: 0.35, x: 80, y: 25, color: "#1e293b" },
            { shape: "cross", fill: "outline", scale: 0.4, x: 40, y: 75, color: "#dc2626" },
          ],
        },
      },
      {
        id: "p2",
        teks: "Lingkaran tetap di kanan-tengah, plus di kiri-bawah",
        svg: {
          elements: [
            { shape: "circle", fill: "solid", scale: 0.35, x: 60, y: 25, color: "#1e293b" },
            { shape: "cross", fill: "outline", scale: 0.4, x: 20, y: 75, color: "#dc2626" },
          ],
        },
      },
      {
        id: "p3",
        teks: "Lingkaran di kanan-atas, plus di kiri-bawah",
        svg: {
          elements: [
            { shape: "circle", fill: "solid", scale: 0.35, x: 80, y: 25, color: "#1e293b" },
            { shape: "cross", fill: "outline", scale: 0.4, x: 20, y: 75, color: "#dc2626" },
          ],
        },
      },
      {
        id: "p4",
        teks: "Lingkaran di kiri-atas, plus di kanan-bawah",
        svg: {
          elements: [
            { shape: "circle", fill: "solid", scale: 0.35, x: 20, y: 25, color: "#1e293b" },
            { shape: "cross", fill: "outline", scale: 0.4, x: 80, y: 75, color: "#dc2626" },
          ],
        },
      },
    ],
    susunanBenar: ["p3"],
    pembahasan:
      "Lingkaran hitam di baris atas bergeser konstan ke kanan (+20 satuan per langkah): posisi 20 → 40 → 60 → 80 (ujung kanan-atas). Tanda plus merah di baris bawah bergeser konstan ke kiri (-20 satuan per langkah): posisi 80 → 60 → 40 → 20 (ujung kiri-bawah). Jadi potongan yang tepat adalah p3.",
    trik: "Jangan melihat keduanya sekaligus; ikuti lintasan objek atas dulu, lalu verifikasi objek bawah.",
    estimasiDetik: 70,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering tertukar melihat objek mana yang bergerak ke kanan dan mana yang ke kiri, atau hanya memastikan salah satu objek bergerak.",
      kenapaJawabanBenarTepat:
        "Pada langkah keempat, kedua objek mencapai ujung berlawanan dari posisi awalnya: lingkaran di kanan-atas (x=80) dan plus di kiri-bawah (x=20).",
      kenapaPengecohTerdekatSalah:
        "Potongan p1 dan p2 masing-masing hanya menggerakkan satu objek, sedangkan p4 adalah pengulangan kotak pertama.",
      trik: "Pecah gambar majemuk menjadi dua lintasan satu dimensi (baris atas ke kanan, baris bawah ke kiri).",
    },
    materiId: "serial",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "serial-10",
    subtes: "TIU",
    topik: "Serial",
    subtopik: "Tiga Aturan Simultan (Isi + Rotasi + Titik)",
    tipeInteraksi: "drag-susun",
    kesulitan: "HOTS",
    pertanyaan:
      "Amati tiga perubahan simultan: arsiran segienam, jumlah titik satelit, dan arah panah di dalamnya. Seret gambar yang tepat untuk kotak keempat!",
    figuralSvg: {
      kind: "serial",
      caption: "Analisis arsiran segienam, jumlah titik, dan arah panah secara terpisah.",
      cells: [
        {
          label: "1",
          elements: [
            { shape: "hexagon", fill: "outline", scale: 0.9, x: 50, y: 50, count: 4, color: "#1e293b" },
            { shape: "arrow", fill: "solid", rotation: 0, scale: 0.45, x: 50, y: 50, color: "#2563eb" },
          ],
        },
        {
          label: "2",
          elements: [
            { shape: "hexagon", fill: "striped", scale: 0.9, x: 50, y: 50, count: 3, color: "#1e293b" },
            { shape: "arrow", fill: "solid", rotation: 90, scale: 0.45, x: 50, y: 50, color: "#2563eb" },
          ],
        },
        {
          label: "3",
          elements: [
            { shape: "hexagon", fill: "solid", scale: 0.9, x: 50, y: 50, count: 2, color: "#1e293b" },
            { shape: "arrow", fill: "solid", rotation: 180, scale: 0.45, x: 50, y: 50, color: "#2563eb" },
          ],
        },
        { label: "?", isBlank: true, elements: [] },
      ],
    },
    modeSusun: "serial",
    potonganSusun: [
      {
        id: "p1",
        teks: "Segienam outline (1 titik) + panah kiri (270°)",
        svg: {
          elements: [
            { shape: "hexagon", fill: "outline", scale: 0.9, x: 50, y: 50, count: 1, color: "#1e293b" },
            { shape: "arrow", fill: "solid", rotation: 270, scale: 0.45, x: 50, y: 50, color: "#2563eb" },
          ],
        },
      },
      {
        id: "p2",
        teks: "Segienam solid (1 titik) + panah kiri (270°)",
        svg: {
          elements: [
            { shape: "hexagon", fill: "solid", scale: 0.9, x: 50, y: 50, count: 1, color: "#1e293b" },
            { shape: "arrow", fill: "solid", rotation: 270, scale: 0.45, x: 50, y: 50, color: "#2563eb" },
          ],
        },
      },
      {
        id: "p3",
        teks: "Segienam outline (2 titik) + panah kiri (270°)",
        svg: {
          elements: [
            { shape: "hexagon", fill: "outline", scale: 0.9, x: 50, y: 50, count: 2, color: "#1e293b" },
            { shape: "arrow", fill: "solid", rotation: 270, scale: 0.45, x: 50, y: 50, color: "#2563eb" },
          ],
        },
      },
      {
        id: "p4",
        teks: "Segienam outline (1 titik) + panah kanan (90°)",
        svg: {
          elements: [
            { shape: "hexagon", fill: "outline", scale: 0.9, x: 50, y: 50, count: 1, color: "#1e293b" },
            { shape: "arrow", fill: "solid", rotation: 90, scale: 0.45, x: 50, y: 50, color: "#2563eb" },
          ],
        },
      },
    ],
    susunanBenar: ["p1"],
    pembahasan:
      "Tiga aturan berjalan bersama. (1) Arsiran segienam mengikuti siklus 3 tahap: outline → striped → solid → kembali ke outline. (2) Jumlah titik berkurang -1 tiap langkah: 4 → 3 → 2 → 1. (3) Panah di tengah berotasi +90° searah jarum jam: 0° → 90° → 180° → 270° (kiri). Kombinasi ketiganya tepat pada potongan p1.",
    trik: "Uji setiap atribut satu per satu terhadap 4 pilihan; setiap pengecoh pada soal HOTS biasanya hanya salah pada 1 atribut.",
    estimasiDetik: 85,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Karena ketiga pengecoh sangat mirip, peserta yang melewatkan satu saja dari tiga aturan (arsiran, titik, atau rotasi) akan langsung terjebak.",
      kenapaJawabanBenarTepat:
        "Hanya p1 yang memenuhi seluruh aturan: siklus arsiran kembali ke outline, titik menyusut menjadi 1, dan panah menunjuk ke kiri (270°).",
      kenapaPengecohTerdekatSalah:
        "p2 salah pada arsiran (masih solid), p3 salah pada jumlah titik (masih 2), dan p4 salah pada arah panah (90° alih-alih 270°).",
      trik: "Buat daftar cek 3 syarat: [Outline ✓, 1 Titik ✓, Panah Kiri ✓] sebelum melepaskan jawaban.",
    },
    materiId: "serial",
    babMateriId: "strategi-analisis",
  },

  // =========================================================================
  // TOPIK 2: ANALOGI (10 Soal: 6 Pilihan Ganda + 4 Drag Pasangkan)
  // =========================================================================
  {
    id: "analogi-01",
    subtes: "TIU",
    topik: "Analogi",
    subtopik: "Inversi Pola Isi",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "mudah",
    pertanyaan:
      "Tentukan gambar D yang memiliki hubungan transformasi dengan C sebagaimana hubungan A terhadap B!",
    figuralSvg: {
      kind: "analogi",
      caption: "A berhubungan dengan B sebagaimana C berhubungan dengan D.",
      cells: [
        { label: "A", elements: [{ shape: "circle", fill: "solid", scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        { label: "B", elements: [{ shape: "circle", fill: "outline", scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        { label: "C", elements: [{ shape: "square", fill: "solid", scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        { label: "?", isBlank: true, elements: [] },
      ],
      optionCells: {
        A: { elements: [{ shape: "square", fill: "solid", scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        B: { elements: [{ shape: "square", fill: "outline", scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        C: { elements: [{ shape: "square", fill: "striped", scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        D: { elements: [{ shape: "circle", fill: "outline", scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        E: { elements: [{ shape: "diamond", fill: "outline", scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
      },
    },
    opsi: {
      A: "Persegi solid",
      B: "Persegi outline",
      C: "Persegi bergaris",
      D: "Lingkaran outline",
      E: "Wajik outline",
    },
    kunciJawaban: "B",
    pembahasan:
      "Transformasi dari A ke B mempertahankan bentuk lingkaran, tetapi mengubah isinya dari solid menjadi outline. Menerapkan aturan yang sama pada C (persegi solid) akan menghasilkan persegi outline. Jawaban yang tepat adalah B.",
    trik: "Identifikasi apa yang berubah (isi: solid → outline) dan apa yang tetap (bentuk dasar).",
    estimasiDetik: 35,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan terjadi jika peserta mengubah bentuk persegi atau memilih arsiran bergaris yang tidak sesuai pola A → B.",
      kenapaJawabanBenarTepat:
        "Hubungan A → B murni perubahan isi solid ke outline tanpa mengubah bangun datar, sehingga C (persegi solid) menjadi persegi outline.",
      kenapaPengecohTerdekatSalah:
        "Opsi C mengubah solid menjadi bergaris, sedangkan opsi D meniru bentuk B (lingkaran) alih-alih mempertahankan bentuk C (persegi).",
      trik: "Rumuskan aturan A → B dalam satu kalimat singkat sebelum diterapkan pada C.",
    },
    materiId: "analogi",
    babMateriId: "konsep-inti",
  },
  {
    id: "analogi-02",
    subtes: "TIU",
    topik: "Analogi",
    subtopik: "Rotasi 180° (Pembalikan Arah)",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Amati hubungan antara gambar A dan B, lalu terapkan transformasi yang identik pada gambar C untuk menemukan D!",
    figuralSvg: {
      kind: "analogi",
      caption: "Perhatikan perubahan orientasi bangun dari A ke B.",
      cells: [
        { label: "A", elements: [{ shape: "triangle", fill: "solid", rotation: 0, scale: 0.85, x: 50, y: 50, color: "#2563eb" }] },
        { label: "B", elements: [{ shape: "triangle", fill: "solid", rotation: 180, scale: 0.85, x: 50, y: 50, color: "#2563eb" }] },
        { label: "C", elements: [{ shape: "arrow", fill: "solid", rotation: 90, scale: 0.85, x: 50, y: 50, color: "#2563eb" }] },
        { label: "?", isBlank: true, elements: [] },
      ],
      optionCells: {
        A: { elements: [{ shape: "arrow", fill: "solid", rotation: 0, scale: 0.85, x: 50, y: 50, color: "#2563eb" }] },
        B: { elements: [{ shape: "arrow", fill: "solid", rotation: 90, scale: 0.85, x: 50, y: 50, color: "#2563eb" }] },
        C: { elements: [{ shape: "arrow", fill: "solid", rotation: 180, scale: 0.85, x: 50, y: 50, color: "#2563eb" }] },
        D: { elements: [{ shape: "arrow", fill: "solid", rotation: 270, scale: 0.85, x: 50, y: 50, color: "#2563eb" }] },
        E: { elements: [{ shape: "arrow", fill: "outline", rotation: 270, scale: 0.85, x: 50, y: 50, color: "#2563eb" }] },
      },
    },
    opsi: {
      A: "Panah solid menghadap ke atas (0°)",
      B: "Panah solid menghadap ke kanan (90°)",
      C: "Panah solid menghadap ke bawah (180°)",
      D: "Panah solid menghadap ke kiri (270°)",
      E: "Panah outline menghadap ke kiri (270°)",
    },
    kunciJawaban: "D",
    pembahasan:
      "Dari A ke B, segitiga berbalik arah 180° (dari menghadap atas menjadi menghadap bawah) dengan isi tetap solid. Jika aturan rotasi 180° diterapkan pada panah C yang menghadap kanan (90°), maka hasilnya adalah panah solid menghadap kiri (270°). Jawaban yang tepat adalah D.",
    trik: "Rotasi 180° selalu membalik arah ke sisi berlawanan: atas ↔ bawah, kanan ↔ kiri.",
    estimasiDetik: 45,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta kadang mengira aturan A → B adalah 'menghadap bawah' secara absolut, sehingga memilih panah menghadap bawah (opsi C).",
      kenapaJawabanBenarTepat:
        "Aturan analogi bersifat relatif (berotasi 180°), sehingga arah kanan (90°) + 180° menjadi arah kiri (270°) dengan isi tetap solid.",
      kenapaPengecohTerdekatSalah:
        "Opsi E berarah benar (kiri) tetapi mengubah isi menjadi outline, sedangkan opsi C menerapkan arah absolut 'bawah' alih-alih rotasi 180°.",
      trik: "Selalu nyatakan aturan sebagai transformasi relatif (+180°), bukan posisi akhir absolut.",
    },
    materiId: "analogi",
    babMateriId: "kerangka-utama",
  },
  {
    id: "analogi-03",
    subtes: "TIU",
    topik: "Analogi",
    subtopik: "Perubahan Skala + Penambahan Titik",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Berdasarkan hubungan perubahan ukuran dan jumlah titik dari A ke B, tentukan gambar yang tepat untuk melengkapi pasangan C!",
    figuralSvg: {
      kind: "analogi",
      caption: "Bandingkan ukuran bangun utama dan jumlah titik satelit antara A dan B.",
      cells: [
        { label: "A", elements: [{ shape: "hexagon", fill: "outline", scale: 1.0, x: 50, y: 50, count: 1, color: "#1e293b" }] },
        { label: "B", elements: [{ shape: "hexagon", fill: "outline", scale: 0.5, x: 50, y: 50, count: 3, color: "#1e293b" }] },
        { label: "C", elements: [{ shape: "star", fill: "outline", scale: 1.0, x: 50, y: 50, count: 2, color: "#1e293b" }] },
        { label: "?", isBlank: true, elements: [] },
      ],
      optionCells: {
        A: { elements: [{ shape: "star", fill: "outline", scale: 0.5, x: 50, y: 50, count: 4, color: "#1e293b" }] },
        B: { elements: [{ shape: "star", fill: "outline", scale: 1.0, x: 50, y: 50, count: 4, color: "#1e293b" }] },
        C: { elements: [{ shape: "star", fill: "outline", scale: 0.5, x: 50, y: 50, count: 3, color: "#1e293b" }] },
        D: { elements: [{ shape: "star", fill: "outline", scale: 0.5, x: 50, y: 50, count: 5, color: "#1e293b" }] },
        E: { elements: [{ shape: "star", fill: "solid", scale: 0.5, x: 50, y: 50, count: 4, color: "#1e293b" }] },
      },
    },
    opsi: {
      A: "Bintang outline kecil dengan 4 titik",
      B: "Bintang outline besar dengan 4 titik",
      C: "Bintang outline kecil dengan 3 titik",
      D: "Bintang outline kecil dengan 5 titik",
      E: "Bintang solid kecil dengan 4 titik",
    },
    kunciJawaban: "A",
    pembahasan:
      "Dari A ke B, bangun utama mengecil menjadi setengahnya (skala 1,0 → 0,5) dan jumlah titik satelit bertambah +2 (1 → 3). Menerapkan pola yang sama pada C (bintang outline besar dengan 2 titik) menghasilkan bintang outline kecil dengan 2 + 2 = 4 titik. Jawaban yang tepat adalah A.",
    trik: "Catat dua perubahan numerik: skala ÷2 dan titik +2.",
    estimasiDetik: 50,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan umum terjadi saat peserta mengira jumlah titik dikali 3 (sehingga mencari 6 titik) atau lupa mengecilkan ukuran bintang.",
      kenapaJawabanBenarTepat:
        "Hubungan penjumlahan +2 titik (1 → 3 dan 2 → 4) disertai penyusutan ukuran setengahnya dan mempertahankan outline hanya dipenuhi opsi A.",
      kenapaPengecohTerdekatSalah:
        "Opsi B benar jumlah titiknya (4) tetapi tidak mengecil, sedangkan opsi E benar ukuran dan titiknya tetapi mengubah outline menjadi solid.",
      trik: "Periksa perubahan ukuran dan isi terlebih dahulu karena keduanya paling mudah dilihat sekilas.",
    },
    materiId: "analogi",
    babMateriId: "kerangka-utama",
  },
  {
    id: "analogi-04",
    subtes: "TIU",
    topik: "Analogi",
    subtopik: "Rotasi 90° + Perubahan Arsiran",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Temukan dua aturan transformasi yang mengubah A menjadi B, lalu terapkan keduanya secara bersamaan pada gambar C!",
    figuralSvg: {
      kind: "analogi",
      caption: "Perhatikan perubahan arah hadap dan pola arsiran dari A ke B.",
      cells: [
        { label: "A", elements: [{ shape: "triangle", fill: "solid", rotation: 0, scale: 0.85, x: 50, y: 50, color: "#0f766e" }] },
        { label: "B", elements: [{ shape: "triangle", fill: "striped", rotation: 90, scale: 0.85, x: 50, y: 50, color: "#0f766e" }] },
        { label: "C", elements: [{ shape: "arrow", fill: "solid", rotation: 180, scale: 0.85, x: 50, y: 50, color: "#0f766e" }] },
        { label: "?", isBlank: true, elements: [] },
      ],
      optionCells: {
        A: { elements: [{ shape: "arrow", fill: "solid", rotation: 270, scale: 0.85, x: 50, y: 50, color: "#0f766e" }] },
        B: { elements: [{ shape: "arrow", fill: "striped", rotation: 90, scale: 0.85, x: 50, y: 50, color: "#0f766e" }] },
        C: { elements: [{ shape: "arrow", fill: "striped", rotation: 270, scale: 0.85, x: 50, y: 50, color: "#0f766e" }] },
        D: { elements: [{ shape: "arrow", fill: "outline", rotation: 270, scale: 0.85, x: 50, y: 50, color: "#0f766e" }] },
        E: { elements: [{ shape: "arrow", fill: "striped", rotation: 0, scale: 0.85, x: 50, y: 50, color: "#0f766e" }] },
      },
    },
    opsi: {
      A: "Panah solid menghadap kiri (270°)",
      B: "Panah bergaris menghadap kanan (90°)",
      C: "Panah bergaris menghadap kiri (270°)",
      D: "Panah outline menghadap kiri (270°)",
      E: "Panah bergaris menghadap atas (0°)",
    },
    kunciJawaban: "C",
    pembahasan:
      "Transformasi A → B terdiri atas dua aturan: (1) rotasi 90° searah jarum jam (0° → 90°), dan (2) perubahan isi dari solid menjadi bergaris (striped). Jika panah C yang menghadap bawah (180°) diputar +90° searah jarum jam, arahnya menjadi kiri (270°), dan isinya berubah menjadi bergaris. Jawaban yang tepat adalah C.",
    trik: "Ingat arah jam: dari jam 6 (180°) berputar searah jarum jam 90° menuju jam 9 (kiri/270°).",
    estimasiDetik: 65,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Saat bangun menghadap ke bawah (180°), peserta sering keliru menentukan arah putaran searah jarum jam dan justru mengarahkannya ke kanan (90°).",
      kenapaJawabanBenarTepat:
        "Penambahan sudut +90° dari 180° menghasilkan 270° (kiri), disertai perubahan arsiran solid → striped.",
      kenapaPengecohTerdekatSalah:
        "Opsi B berarsiran benar (striped) tetapi berotasi -90° (berlawanan jarum jam), sedangkan opsi A dan D berarah benar (270°) tetapi salah arsiran.",
      trik: "Bayangkan jarum jam di angka 6; bergerak searah jarum jam berarti menuju angka 9 (kiri), bukan angka 3.",
    },
    materiId: "analogi",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "analogi-05",
    subtes: "TIU",
    topik: "Analogi",
    subtopik: "Pertukaran Bentuk Luar–Dalam dan Isi",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Perhatikan bagaimana bangun luar dan bangun dalam saling bertukar posisi dari A ke B. Terapkan aturan yang sama pada C!",
    figuralSvg: {
      kind: "analogi",
      caption: "Amati pertukaran ukuran dan pola isi antara bangun luar dan bangun dalam.",
      cells: [
        {
          label: "A",
          elements: [
            { shape: "square", fill: "outline", scale: 1.0, x: 50, y: 50, color: "#1e293b" },
            { shape: "circle", fill: "solid", scale: 0.4, x: 50, y: 50, color: "#2563eb" },
          ],
        },
        {
          label: "B",
          elements: [
            { shape: "circle", fill: "outline", scale: 1.0, x: 50, y: 50, color: "#1e293b" },
            { shape: "square", fill: "solid", scale: 0.4, x: 50, y: 50, color: "#2563eb" },
          ],
        },
        {
          label: "C",
          elements: [
            { shape: "hexagon", fill: "outline", scale: 1.0, x: 50, y: 50, color: "#1e293b" },
            { shape: "triangle", fill: "solid", scale: 0.4, x: 50, y: 50, color: "#2563eb" },
          ],
        },
        { label: "?", isBlank: true, elements: [] },
      ],
      optionCells: {
        A: {
          elements: [
            { shape: "triangle", fill: "solid", scale: 1.0, x: 50, y: 50, color: "#1e293b" },
            { shape: "hexagon", fill: "outline", scale: 0.4, x: 50, y: 50, color: "#2563eb" },
          ],
        },
        B: {
          elements: [
            { shape: "hexagon", fill: "solid", scale: 1.0, x: 50, y: 50, color: "#1e293b" },
            { shape: "triangle", fill: "outline", scale: 0.4, x: 50, y: 50, color: "#2563eb" },
          ],
        },
        C: {
          elements: [
            { shape: "triangle", fill: "outline", scale: 1.0, x: 50, y: 50, color: "#1e293b" },
            { shape: "hexagon", fill: "outline", scale: 0.4, x: 50, y: 50, color: "#2563eb" },
          ],
        },
        D: {
          elements: [
            { shape: "triangle", fill: "outline", scale: 1.0, x: 50, y: 50, color: "#1e293b" },
            { shape: "square", fill: "solid", scale: 0.4, x: 50, y: 50, color: "#2563eb" },
          ],
        },
        E: {
          elements: [
            { shape: "triangle", fill: "outline", scale: 1.0, x: 50, y: 50, color: "#1e293b" },
            { shape: "hexagon", fill: "solid", scale: 0.4, x: 50, y: 50, color: "#2563eb" },
          ],
        },
      },
    },
    opsi: {
      A: "Segitiga solid besar di luar, segienam outline kecil di dalam",
      B: "Segienam solid besar di luar, segitiga outline kecil di dalam",
      C: "Segitiga outline besar di luar, segienam outline kecil di dalam",
      D: "Segitiga outline besar di luar, persegi solid kecil di dalam",
      E: "Segitiga outline besar di luar, segienam solid kecil di dalam",
    },
    kunciJawaban: "E",
    pembahasan:
      "Dari A ke B, bangun dalam (lingkaran) membesar menjadi bangun luar berpola outline, sedangkan bangun luar (persegi) mengecil menjadi bangun dalam berpola solid. Menerapkan aturan ini pada C (segienam luar, segitiga dalam) menghasilkan segitiga outline besar di luar dan segienam solid kecil di dalam (opsi E).",
    trik: "Ingat rumus pertukaran: 'luar selalu outline, dalam selalu solid; hanya bentuknya yang bertukar tempat'.",
    estimasiDetik: 70,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering ikut memindahkan pola isi (solid/outline) bersama bentuknya, sehingga menghasilkan bangun luar yang solid.",
      kenapaJawabanBenarTepat:
        "Di A dan B, posisi luar selalu outline dan posisi dalam selalu solid, sementara kedua bangun datar saling bertukar posisi luar–dalam.",
      kenapaPengecohTerdekatSalah:
        "Opsi A menukar bentuk dengan benar tetapi keliru mempertahankan isi solid pada segitiga luar; opsi C keliru menjadikan segienam dalam sebagai outline.",
      trik: "Cek atribut posisi terlebih dahulu (luar = outline, dalam = solid) untuk menyingkirkan opsi A, B, dan C secara cepat.",
    },
    materiId: "analogi",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "analogi-06",
    subtes: "TIU",
    topik: "Analogi",
    subtopik: "Tiga Transformasi Simultan",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan:
      "Analisis tiga perubahan sekaligus antara A dan B (rotasi bangun utama, perubahan arsiran, dan perpindahan titik sudut), lalu terapkan pada C!",
    figuralSvg: {
      kind: "analogi",
      caption: "Amati rotasi bangun utama, isi bangun, dan perpindahan titik sudut secara serentak.",
      cells: [
        {
          label: "A",
          elements: [
            { shape: "triangle", fill: "half", rotation: 90, scale: 0.75, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 22, y: 22, color: "#dc2626" },
          ],
        },
        {
          label: "B",
          elements: [
            { shape: "triangle", fill: "solid", rotation: 0, scale: 0.75, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 78, y: 78, color: "#dc2626" },
          ],
        },
        {
          label: "C",
          elements: [
            { shape: "arrow", fill: "half", rotation: 180, scale: 0.75, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 78, y: 22, color: "#dc2626" },
          ],
        },
        { label: "?", isBlank: true, elements: [] },
      ],
      optionCells: {
        A: {
          elements: [
            { shape: "arrow", fill: "solid", rotation: 270, scale: 0.75, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 22, y: 78, color: "#dc2626" },
          ],
        },
        B: {
          elements: [
            { shape: "arrow", fill: "solid", rotation: 90, scale: 0.75, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 22, y: 78, color: "#dc2626" },
          ],
        },
        C: {
          elements: [
            { shape: "arrow", fill: "half", rotation: 90, scale: 0.75, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 22, y: 78, color: "#dc2626" },
          ],
        },
        D: {
          elements: [
            { shape: "arrow", fill: "solid", rotation: 90, scale: 0.75, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 78, y: 78, color: "#dc2626" },
          ],
        },
        E: {
          elements: [
            { shape: "arrow", fill: "outline", rotation: 90, scale: 0.75, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 22, y: 78, color: "#dc2626" },
          ],
        },
      },
    },
    opsi: {
      A: "Panah solid ke kiri (270°) + titik di kiri-bawah",
      B: "Panah solid ke kanan (90°) + titik di kiri-bawah",
      C: "Panah setengah isi ke kanan (90°) + titik di kiri-bawah",
      D: "Panah solid ke kanan (90°) + titik di kanan-bawah",
      E: "Panah outline ke kanan (90°) + titik di kiri-bawah",
    },
    kunciJawaban: "B",
    pembahasan:
      "Tiga transformasi dari A ke B: (1) bangun utama berotasi 90° berlawanan jarum jam (90° → 0°); (2) arsiran berubah dari setengah isi (half) menjadi penuh (solid); (3) titik merah berpindah diagonal ke sudut seberangnya (kiri-atas → kanan-bawah). Pada C: panah 180° diputar -90° menjadi 90° (kanan), isi menjadi solid, dan titik dari kanan-atas berpindah diagonal ke kiri-bawah (opsi B).",
    trik: "Uraikan ke dalam 3 skor cek: rotasi -90° (180° → 90°), isi (half → solid), dan titik (diagonal seberang).",
    estimasiDetik: 85,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering tertukar arah rotasi (-90° dikira +90°) atau memindahkan titik ke kanan-bawah (meniru posisi B) alih-alih diagonal dari posisi C.",
      kenapaJawabanBenarTepat:
        "Dari 180° berputar 90° berlawanan jarum jam mengarah ke kanan (90°), isi penuh (solid), dan diagonal dari kanan-atas adalah kiri-bawah.",
      kenapaPengecohTerdekatSalah:
        "Opsi A salah arah putaran (+90°), opsi C dan E salah arsiran, sedangkan opsi D hanya memindahkan titik vertikal ke bawah alih-alih diagonal.",
      trik: "Pada analogi posisi sudut, tanyakan: apakah titik selalu berakhir di sudut yang sama, atau berpindah secara relatif (diagonal/rotasi)?",
    },
    materiId: "analogi",
    babMateriId: "strategi-analisis",
  },
  {
    id: "analogi-07",
    subtes: "TIU",
    topik: "Analogi",
    subtopik: "Identifikasi Aturan Transformasi Dasar",
    tipeInteraksi: "drag-pasangkan",
    kesulitan: "sedang",
    pertanyaan:
      "Perhatikan Gambar Asal (panah solid menghadap ke atas). Pasangkan setiap gambar hasil di sisi kiri dengan aturan transformasi yang tepat di sisi kanan!",
    figuralSvg: {
      kind: "analogi",
      caption: "Gambar Asal: Panah solid menghadap ke atas (0°).",
      cells: [
        { label: "Asal", elements: [{ shape: "arrow", fill: "solid", rotation: 0, scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
        { label: "Hasil", isBlank: true, elements: [] },
      ],
    },
    pasangan: [
      {
        id: "p1",
        kiri: "Panah solid menghadap kanan (90°)",
        kanan: "Rotasi 90° searah jarum jam",
        kiriSvg: { elements: [{ shape: "arrow", fill: "solid", rotation: 90, scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
      },
      {
        id: "p2",
        kiri: "Panah solid menghadap bawah (180°)",
        kanan: "Rotasi 180° (berbalik arah)",
        kiriSvg: { elements: [{ shape: "arrow", fill: "solid", rotation: 180, scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
      },
      {
        id: "p3",
        kiri: "Panah outline menghadap atas (0°)",
        kanan: "Ubah isi solid menjadi outline",
        kiriSvg: { elements: [{ shape: "arrow", fill: "outline", rotation: 0, scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
      },
      {
        id: "p4",
        kiri: "Panah bergaris menghadap kiri (270°)",
        kanan: "Rotasi 90° berlawanan jarum jam + arsiran garis",
        kiriSvg: { elements: [{ shape: "arrow", fill: "striped", rotation: 270, scale: 0.85, x: 50, y: 50, color: "#1e293b" }] },
      },
    ],
    pembahasan:
      "Dari panah solid 0° (atas): memutar +90° menghasilkan arah kanan (90°), memutar 180° menghasilkan arah bawah, mengubah isi tanpa memutar menghasilkan panah outline 0°, dan memutar -90° disertai arsiran menghasilkan panah bergaris menghadap kiri (270°).",
    trik: "Cocokkan aturan yang memiliki ciri visual paling khas dulu (seperti outline atau bergaris), baru bedakan rotasi 90° dan 180°.",
    estimasiDetik: 55,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan sering terjadi karena tertukar antara rotasi 90° searah jarum jam (ke kanan) dan berlawanan jarum jam (ke kiri).",
      kenapaJawabanBenarTepat:
        "Setiap gambar hasil di kiri mencerminkan secara persis perubahan sudut dan/atau arsiran terhadap gambar asal (panah solid 0°).",
      kenapaPengecohTerdekatSalah:
        "Panah menghadap kanan (90°) dan kiri (270°) sama-sama berotasi 90°, tetapi dibedakan oleh arah putaran serta arsiran bergaris.",
      trik: "Patokan dari arah atas (0°): searah jarum jam = kanan (90°), berlawanan jarum jam = kiri (270°).",
    },
    materiId: "analogi",
    babMateriId: "kerangka-utama",
  },
  {
    id: "analogi-08",
    subtes: "TIU",
    topik: "Analogi",
    subtopik: "Pasangan Transformasi Ganda Segitiga",
    tipeInteraksi: "drag-pasangkan",
    kesulitan: "sulit",
    pertanyaan:
      "Perhatikan Gambar Asal (segitiga solid menghadap atas dengan 1 titik satelit). Pasangkan tiap hasil transformasi dengan dua aturan yang bekerja!",
    figuralSvg: {
      kind: "analogi",
      caption: "Gambar Asal: Segitiga solid (0°), ukuran besar, 1 titik satelit.",
      cells: [
        { label: "Asal", elements: [{ shape: "triangle", fill: "solid", rotation: 0, scale: 0.85, x: 50, y: 50, count: 1, color: "#2563eb" }] },
        { label: "Hasil", isBlank: true, elements: [] },
      ],
    },
    pasangan: [
      {
        id: "p1",
        kiri: "Segitiga outline 90° (1 titik)",
        kanan: "Rotasi 90° searah jarum jam + ubah solid ke outline",
        kiriSvg: { elements: [{ shape: "triangle", fill: "outline", rotation: 90, scale: 0.85, x: 50, y: 50, count: 1, color: "#2563eb" }] },
      },
      {
        id: "p2",
        kiri: "Segitiga solid 180° (3 titik)",
        kanan: "Rotasi 180° + tambah 2 titik satelit",
        kiriSvg: { elements: [{ shape: "triangle", fill: "solid", rotation: 180, scale: 0.85, x: 50, y: 50, count: 3, color: "#2563eb" }] },
      },
      {
        id: "p3",
        kiri: "Segitiga bergaris 270° (1 titik)",
        kanan: "Rotasi 90° berlawanan jarum jam + ubah solid ke bergaris",
        kiriSvg: { elements: [{ shape: "triangle", fill: "striped", rotation: 270, scale: 0.85, x: 50, y: 50, count: 1, color: "#2563eb" }] },
      },
      {
        id: "p4",
        kiri: "Segitiga setengah isi kecil 0° (1 titik)",
        kanan: "Perkecil ukuran + ubah solid ke setengah isi",
        kiriSvg: { elements: [{ shape: "triangle", fill: "half", rotation: 0, scale: 0.45, x: 50, y: 50, count: 1, color: "#2563eb" }] },
      },
    ],
    pembahasan:
      "Masing-masing hasil menerapkan kombinasi dua aturan dari segitiga asal (solid, 0°, besar, 1 titik): p1 memutar +90° dan mengubah ke outline; p2 membalik 180° dan menambah +2 titik; p3 memutar -90° dan mengubah ke bergaris; p4 mengecilkan ukuran dan mengubah ke setengah isi.",
    trik: "Cari satu atribut unik tiap gambar (outline, 3 titik, bergaris, kecil) untuk memasangkan dengan cepat lalu verifikasi atribut keduanya.",
    estimasiDetik: 70,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan muncul saat peserta tertukar antara deskripsi rotasi searah jarum jam (+90°) dan berlawanan jarum jam (-90°).",
      kenapaJawabanBenarTepat:
        "Setiap pasangan menyelaraskan kedua perubahan (orientasi/ukuran/jumlah titik dan pola isi) secara akurat terhadap gambar asal.",
      kenapaPengecohTerdekatSalah:
        "Pasangan p1 dan p3 sama-sama berotasi 90° dengan 1 titik, tetapi dibedakan oleh arah puncak segitiga (kanan vs kiri) serta pola isi (outline vs bergaris).",
      trik: "Gunakan pola arsiran (outline, solid, bergaris, half) sebagai kunci utama karena keempatnya berbeda semua.",
    },
    materiId: "analogi",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "analogi-09",
    subtes: "TIU",
    topik: "Analogi",
    subtopik: "Transformasi Persegi dan Titik Sudut",
    tipeInteraksi: "drag-pasangkan",
    kesulitan: "sulit",
    pertanyaan:
      "Perhatikan Gambar Asal (persegi outline dengan titik solid di sudut kiri-atas). Pasangkan tiap gambar hasil dengan pasangan aturan transformasinya!",
    figuralSvg: {
      kind: "analogi",
      caption: "Gambar Asal: Persegi outline (0°) + titik solid di kiri-atas.",
      cells: [
        {
          label: "Asal",
          elements: [
            { shape: "square", fill: "outline", rotation: 0, scale: 0.9, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.3, x: 25, y: 25, color: "#dc2626" },
          ],
        },
        { label: "Hasil", isBlank: true, elements: [] },
      ],
    },
    pasangan: [
      {
        id: "p1",
        kiri: "Persegi solid + titik outline di kanan-atas",
        kanan: "Geser titik ke kanan-atas + tukar isi persegi dan titik",
        kiriSvg: {
          elements: [
            { shape: "square", fill: "solid", rotation: 0, scale: 0.9, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "outline", scale: 0.3, x: 75, y: 25, color: "#dc2626" },
          ],
        },
      },
      {
        id: "p2",
        kiri: "Persegi miring 45° + titik solid di kanan-bawah",
        kanan: "Rotasi persegi 45° + pindahkan titik secara diagonal",
        kiriSvg: {
          elements: [
            { shape: "square", fill: "outline", rotation: 45, scale: 0.9, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.3, x: 75, y: 75, color: "#dc2626" },
          ],
        },
      },
      {
        id: "p3",
        kiri: "Persegi bergaris + titik solid di kiri-bawah",
        kanan: "Ubah persegi menjadi bergaris + geser titik ke kiri-bawah",
        kiriSvg: {
          elements: [
            { shape: "square", fill: "striped", rotation: 0, scale: 0.9, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.3, x: 25, y: 75, color: "#dc2626" },
          ],
        },
      },
      {
        id: "p4",
        kiri: "Persegi setengah isi + titik solid di pusat",
        kanan: "Ubah persegi menjadi setengah isi + pindahkan titik ke pusat",
        kiriSvg: {
          elements: [
            { shape: "square", fill: "half", rotation: 0, scale: 0.9, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.3, x: 50, y: 50, color: "#dc2626" },
          ],
        },
      },
    ],
    pembahasan:
      "Dari persegi outline dengan titik solid di kiri-atas: p1 menukar isi (persegi menjadi solid, titik menjadi outline) dan menggeser titik ke kanan-atas; p2 merotasi persegi 45° dan memindahkan titik diagonal ke kanan-bawah; p3 memberi arsiran garis dan menurunkan titik ke kiri-bawah; p4 memberi setengah isi dan memusatkan titik.",
    trik: "Lacak posisi titik merah (kanan-atas, kanan-bawah, kiri-bawah, pusat) karena keempatnya menempati koordinat berbeda.",
    estimasiDetik: 70,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta terkadang salah mengidentifikasi perpindahan diagonal (kiri-atas ke kanan-bawah) sebagai perpindahan vertikal ke kiri-bawah.",
      kenapaJawabanBenarTepat:
        "Setiap gambar hasil secara unik memenuhi kedua syarat perubahan pada persegi sekaligus koordinat titik merah.",
      kenapaPengecohTerdekatSalah:
        "p2 dan p3 sama-sama menempatkan titik di bagian bawah, tetapi p2 di kanan-bawah (diagonal) dengan persegi miring 45°, sedangkan p3 di kiri-bawah dengan persegi bergaris.",
      trik: "Ingat: perpindahan diagonal selalu mengubah sisi horizontal DAN vertikal sekaligus (kiri-atas → kanan-bawah).",
    },
    materiId: "analogi",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "analogi-10",
    subtes: "TIU",
    topik: "Analogi",
    subtopik: "Kombinasi Tiga Aturan pada Dua Objek",
    tipeInteraksi: "drag-pasangkan",
    kesulitan: "HOTS",
    pertanyaan:
      "Perhatikan Gambar Asal (panah setengah isi menghadap atas + lingkaran solid di kiri-atas). Pasangkan tiap hasil dengan aturan transformasi majemuknya!",
    figuralSvg: {
      kind: "analogi",
      caption: "Gambar Asal: Panah setengah isi (0°) + lingkaran solid di kiri-atas.",
      cells: [
        {
          label: "Asal",
          elements: [
            { shape: "arrow", fill: "half", rotation: 0, scale: 0.75, x: 50, y: 50, color: "#0f766e" },
            { shape: "circle", fill: "solid", scale: 0.28, x: 24, y: 24, color: "#1e293b" },
          ],
        },
        { label: "Hasil", isBlank: true, elements: [] },
      ],
    },
    pasangan: [
      {
        id: "p1",
        kiri: "Panah solid 90° + lingkaran outline di kanan-atas",
        kanan: "Panah +90° (solid) & lingkaran ke kanan-atas (outline)",
        kiriSvg: {
          elements: [
            { shape: "arrow", fill: "solid", rotation: 90, scale: 0.75, x: 50, y: 50, color: "#0f766e" },
            { shape: "circle", fill: "outline", scale: 0.28, x: 76, y: 24, color: "#1e293b" },
          ],
        },
      },
      {
        id: "p2",
        kiri: "Panah outline 180° + lingkaran solid di kanan-bawah",
        kanan: "Panah 180° (outline) & lingkaran pindah diagonal ke kanan-bawah",
        kiriSvg: {
          elements: [
            { shape: "arrow", fill: "outline", rotation: 180, scale: 0.75, x: 50, y: 50, color: "#0f766e" },
            { shape: "circle", fill: "solid", scale: 0.28, x: 76, y: 76, color: "#1e293b" },
          ],
        },
      },
      {
        id: "p3",
        kiri: "Panah bergaris 270° + lingkaran solid di kiri-bawah",
        kanan: "Panah -90° (bergaris) & lingkaran turun ke kiri-bawah",
        kiriSvg: {
          elements: [
            { shape: "arrow", fill: "striped", rotation: 270, scale: 0.75, x: 50, y: 50, color: "#0f766e" },
            { shape: "circle", fill: "solid", scale: 0.28, x: 24, y: 76, color: "#1e293b" },
          ],
        },
      },
      {
        id: "p4",
        kiri: "Panah setengah isi 45° + lingkaran bergaris di pusat",
        kanan: "Panah +45° (tetap setengah isi) & lingkaran ke pusat (bergaris)",
        kiriSvg: {
          elements: [
            { shape: "arrow", fill: "half", rotation: 45, scale: 0.75, x: 50, y: 50, color: "#0f766e" },
            { shape: "circle", fill: "striped", scale: 0.28, x: 50, y: 50, color: "#1e293b" },
          ],
        },
      },
    ],
    pembahasan:
      "Setiap pasangan menggabungkan perubahan orientasi dan arsiran panah dengan perpindahan dan arsiran lingkaran. p1 memutar panah +90° (solid) dan menggeser lingkaran ke kanan-atas (outline); p2 membalik panah 180° (outline) dan memindahkan lingkaran diagonal ke kanan-bawah; p3 memutar panah -90° (bergaris) dan menurunkan lingkaran ke kiri-bawah; p4 memutar panah +45° (tetap half) dan memusatkan lingkaran (bergaris).",
    trik: "Fokus pada sudut panah terlebih dahulu (+90°, 180°, -90°, +45°), lalu konfirmasi posisi dan arsiran lingkaran kecil.",
    estimasiDetik: 85,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Pada soal HOTS dua objek, membaca seluruh deskripsi sekaligus sering membingungkan jika tidak memisahkan analisis panah dan lingkaran.",
      kenapaJawabanBenarTepat:
        "Keempat sudut panah (90°, 180°, 270°, 45°) serta empat posisi lingkaran (kanan-atas, kanan-bawah, kiri-bawah, pusat) berkorespondensi 1-ke-1 dengan aturan di kanan.",
      kenapaPengecohTerdekatSalah:
        "Arah +90° (kanan) dan -90° (kiri) sering tertukar apabila peserta tidak mencocokkan arsiran panah (solid vs bergaris).",
      trik: "Gunakan metode dua lapis: kunci pasangan dari sudut panah, lalu verifikasi posisi lingkaran.",
    },
    materiId: "analogi",
    babMateriId: "strategi-analisis",
  },

  // =========================================================================
  // TOPIK 3: PENALARAN MATRIKS (10 Soal: 6 Pilihan Ganda + 4 Drag Susun)
  // =========================================================================
  {
    id: "penalaran-matriks-01",
    subtes: "TIU",
    topik: "Penalaran matriks",
    subtopik: "Permutasi Bentuk Baris dan Kolom",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "mudah",
    pertanyaan:
      "Perhatikan matriks 3×3 berikut. Tentukan gambar yang paling tepat untuk mengisi sel kosong di pojok kanan-bawah!",
    figuralSvg: {
      kind: "matriks",
      caption: "Setiap baris dan kolom memuat kombinasi bangun datar yang lengkap.",
      cells: [
        { elements: [{ shape: "circle", fill: "solid", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "square", fill: "solid", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "triangle", fill: "solid", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "square", fill: "solid", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "triangle", fill: "solid", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "circle", fill: "solid", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "triangle", fill: "solid", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "circle", fill: "solid", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { label: "?", isBlank: true, elements: [] },
      ],
      optionCells: {
        A: { elements: [{ shape: "circle", fill: "solid", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        B: { elements: [{ shape: "triangle", fill: "solid", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        C: { elements: [{ shape: "square", fill: "outline", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        D: { elements: [{ shape: "square", fill: "solid", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        E: { elements: [{ shape: "diamond", fill: "solid", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
      },
    },
    opsi: {
      A: "Lingkaran solid",
      B: "Segitiga solid",
      C: "Persegi outline",
      D: "Persegi solid",
      E: "Wajik solid",
    },
    kunciJawaban: "D",
    pembahasan:
      "Matriks mengikuti pola distribusi lengkap (persegi Latin): setiap baris dan setiap kolom memuat tepat satu lingkaran, satu persegi, dan satu segitiga berpola solid. Baris ke-3 sudah memiliki segitiga dan lingkaran, sehingga bentuk yang kurang adalah persegi solid. Jawaban yang tepat adalah D.",
    trik: "Coret dua bentuk yang sudah muncul di baris terakhir (segitiga, lingkaran) → tersisa persegi.",
    estimasiDetik: 35,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta terkadang hanya melihat bentuk persegi tanpa memastikan isinya tetap solid seperti seluruh sel lain.",
      kenapaJawabanBenarTepat:
        "Baik secara horizontal (baris 3) maupun vertikal (kolom 3), bentuk yang belum muncul adalah persegi, dan seluruh sel berpola solid.",
      kenapaPengecohTerdekatSalah:
        "Opsi C memiliki bentuk benar (persegi) tetapi isinya berubah menjadi outline tanpa ada pola perubahan isi.",
      trik: "Pada matriks distribusi, selalu cocokkan baris ke-3 dan kolom ke-3 sekaligus untuk kepastian ganda.",
    },
    materiId: "penalaran-matriks",
    babMateriId: "konsep-inti",
  },
  {
    id: "penalaran-matriks-02",
    subtes: "TIU",
    topik: "Penalaran matriks",
    subtopik: "Penjumlahan Elemen per Baris",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Amati hubungan jumlah titik satelit antar-kolom pada setiap baris matriks 3×3 berikut. Tentukan gambar untuk sel kosong!",
    figuralSvg: {
      kind: "matriks",
      caption: "Hitung jumlah titik pada kolom 1, kolom 2, dan kolom 3 di tiap baris.",
      cells: [
        { elements: [{ shape: "hexagon", fill: "outline", scale: 0.75, x: 50, y: 50, count: 1, color: "#2563eb" }] },
        { elements: [{ shape: "hexagon", fill: "outline", scale: 0.75, x: 50, y: 50, count: 2, color: "#2563eb" }] },
        { elements: [{ shape: "hexagon", fill: "outline", scale: 0.75, x: 50, y: 50, count: 3, color: "#2563eb" }] },
        { elements: [{ shape: "hexagon", fill: "outline", scale: 0.75, x: 50, y: 50, count: 2, color: "#2563eb" }] },
        { elements: [{ shape: "hexagon", fill: "outline", scale: 0.75, x: 50, y: 50, count: 3, color: "#2563eb" }] },
        { elements: [{ shape: "hexagon", fill: "outline", scale: 0.75, x: 50, y: 50, count: 5, color: "#2563eb" }] },
        { elements: [{ shape: "hexagon", fill: "outline", scale: 0.75, x: 50, y: 50, count: 3, color: "#2563eb" }] },
        { elements: [{ shape: "hexagon", fill: "outline", scale: 0.75, x: 50, y: 50, count: 1, color: "#2563eb" }] },
        { label: "?", isBlank: true, elements: [] },
      ],
      optionCells: {
        A: { elements: [{ shape: "hexagon", fill: "outline", scale: 0.75, x: 50, y: 50, count: 4, color: "#2563eb" }] },
        B: { elements: [{ shape: "hexagon", fill: "outline", scale: 0.75, x: 50, y: 50, count: 3, color: "#2563eb" }] },
        C: { elements: [{ shape: "hexagon", fill: "outline", scale: 0.75, x: 50, y: 50, count: 5, color: "#2563eb" }] },
        D: { elements: [{ shape: "hexagon", fill: "outline", scale: 0.75, x: 50, y: 50, count: 2, color: "#2563eb" }] },
        E: { elements: [{ shape: "hexagon", fill: "solid", scale: 0.75, x: 50, y: 50, count: 4, color: "#2563eb" }] },
      },
    },
    opsi: {
      A: "Segienam outline dengan 4 titik",
      B: "Segienam outline dengan 3 titik",
      C: "Segienam outline dengan 5 titik",
      D: "Segienam outline dengan 2 titik",
      E: "Segienam solid dengan 4 titik",
    },
    kunciJawaban: "A",
    pembahasan:
      "Pada setiap baris, jumlah titik pada kolom ketiga merupakan penjumlahan kolom pertama dan kolom kedua: baris 1 (1 + 2 = 3), baris 2 (2 + 3 = 5). Maka pada baris 3 berlaku 3 + 1 = 4 titik dengan segienam tetap outline. Jawaban yang tepat adalah A.",
    trik: "Konversi matriks gambar ke matriks angka: [1, 2, 3], [2, 3, 5], [3, 1, ?] → 3 + 1 = 4.",
    estimasiDetik: 45,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan terjadi jika peserta mencoba mencari pola vertikal pada kolom 3 saja (3, 5, ?) dan menebak 7, padahal hubungan kolom 1 + kolom 2 = kolom 3 berlaku eksak di baris 1 dan 2.",
      kenapaJawabanBenarTepat:
        "Operasi penjumlahan horizontal Kolom 1 + Kolom 2 = Kolom 3 konsisten di dua baris pertama, sehingga baris 3 menghasilkan 3 + 1 = 4 titik pada segienam outline.",
      kenapaPengecohTerdekatSalah:
        "Opsi E memiliki jumlah titik yang tepat (4) tetapi mengubah arsiran segienam menjadi solid.",
      trik: "Uji pola horizontal (K1 + K2 = K3) terlebih dahulu setiap kali bangun utama di seluruh matriks identik.",
    },
    materiId: "penalaran-matriks",
    babMateriId: "kerangka-utama",
  },
  {
    id: "penalaran-matriks-03",
    subtes: "TIU",
    topik: "Penalaran matriks",
    subtopik: "Rotasi Konsisten per Baris dan Kolom",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sedang",
    pertanyaan:
      "Amati arah panah pada setiap baris dan kolom matriks 3×3 berikut. Tentukan panah yang tepat untuk mengisi sel kosong!",
    figuralSvg: {
      kind: "matriks",
      caption: "Panah berotasi dengan sudut tetap setiap berpindah ke kanan atau ke bawah.",
      cells: [
        { elements: [{ shape: "arrow", fill: "solid", rotation: 0, scale: 0.8, x: 50, y: 50, color: "#0f766e" }] },
        { elements: [{ shape: "arrow", fill: "solid", rotation: 90, scale: 0.8, x: 50, y: 50, color: "#0f766e" }] },
        { elements: [{ shape: "arrow", fill: "solid", rotation: 180, scale: 0.8, x: 50, y: 50, color: "#0f766e" }] },
        { elements: [{ shape: "arrow", fill: "solid", rotation: 90, scale: 0.8, x: 50, y: 50, color: "#0f766e" }] },
        { elements: [{ shape: "arrow", fill: "solid", rotation: 180, scale: 0.8, x: 50, y: 50, color: "#0f766e" }] },
        { elements: [{ shape: "arrow", fill: "solid", rotation: 270, scale: 0.8, x: 50, y: 50, color: "#0f766e" }] },
        { elements: [{ shape: "arrow", fill: "solid", rotation: 180, scale: 0.8, x: 50, y: 50, color: "#0f766e" }] },
        { elements: [{ shape: "arrow", fill: "solid", rotation: 270, scale: 0.8, x: 50, y: 50, color: "#0f766e" }] },
        { label: "?", isBlank: true, elements: [] },
      ],
      optionCells: {
        A: { elements: [{ shape: "arrow", fill: "solid", rotation: 90, scale: 0.8, x: 50, y: 50, color: "#0f766e" }] },
        B: { elements: [{ shape: "arrow", fill: "solid", rotation: 180, scale: 0.8, x: 50, y: 50, color: "#0f766e" }] },
        C: { elements: [{ shape: "arrow", fill: "solid", rotation: 0, scale: 0.8, x: 50, y: 50, color: "#0f766e" }] },
        D: { elements: [{ shape: "arrow", fill: "solid", rotation: 270, scale: 0.8, x: 50, y: 50, color: "#0f766e" }] },
        E: { elements: [{ shape: "arrow", fill: "outline", rotation: 0, scale: 0.8, x: 50, y: 50, color: "#0f766e" }] },
      },
    },
    opsi: {
      A: "Panah solid menghadap kanan (90°)",
      B: "Panah solid menghadap bawah (180°)",
      C: "Panah solid menghadap atas (0°)",
      D: "Panah solid menghadap kiri (270°)",
      E: "Panah outline menghadap atas (0°)",
    },
    kunciJawaban: "C",
    pembahasan:
      "Setiap bergeser satu kolom ke kanan (maupun satu baris ke bawah), panah berotasi +90° searah jarum jam. Pada baris ke-3: bawah (180°) → kiri (270°) → atas (0°). Hal yang sama terverifikasi dari kolom ke-3: 180° → 270° → 0°. Jadi jawaban yang tepat adalah C.",
    trik: "Perhatikan diagonal anti-utama yang selalu seragam (90°, 180°, 270°), maka pojok kanan-bawah kembali ke 0° (atas).",
    estimasiDetik: 45,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan biasanya terjadi karena salah menjumlahkan 270° + 90° = 360° (kembali ke 0°/atas) atau tergiur memilih panah outline.",
      kenapaJawabanBenarTepat:
        "Rotasi +90° dari 270° (kiri) menghasilkan 360° ≡ 0° (menghadap atas) dengan isi tetap solid.",
      kenapaPengecohTerdekatSalah:
        "Opsi E memiliki arah benar (atas) tetapi mengubah isi panah menjadi outline.",
      trik: "Selalu verifikasi hasil dari dua arah (baris ke-3 dan kolom ke-3); keduanya harus bertemu di sudut yang sama.",
    },
    materiId: "penalaran-matriks",
    babMateriId: "kerangka-utama",
  },
  {
    id: "penalaran-matriks-04",
    subtes: "TIU",
    topik: "Penalaran matriks",
    subtopik: "Permutasi Ganda (Bentuk + Arsiran)",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Setiap baris dan kolom matriks 3×3 berikut memuat distribusi lengkap bentuk dan pola arsiran. Tentukan isi sel kosong!",
    figuralSvg: {
      kind: "matriks",
      caption: "Lacak distribusi bentuk datar dan distribusi arsiran secara terpisah.",
      cells: [
        { elements: [{ shape: "circle", fill: "solid", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "square", fill: "outline", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "diamond", fill: "striped", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "square", fill: "striped", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "diamond", fill: "solid", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "circle", fill: "outline", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "diamond", fill: "outline", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "circle", fill: "striped", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { label: "?", isBlank: true, elements: [] },
      ],
      optionCells: {
        A: { elements: [{ shape: "square", fill: "outline", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        B: { elements: [{ shape: "square", fill: "solid", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        C: { elements: [{ shape: "diamond", fill: "solid", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        D: { elements: [{ shape: "square", fill: "striped", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        E: { elements: [{ shape: "circle", fill: "solid", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
      },
    },
    opsi: {
      A: "Persegi outline",
      B: "Persegi solid",
      C: "Wajik solid",
      D: "Persegi bergaris",
      E: "Lingkaran solid",
    },
    kunciJawaban: "B",
    pembahasan:
      "Dua aturan distribusi berlaku serentak. Untuk bentuk: setiap baris dan kolom memuat {lingkaran, persegi, wajik}, sehingga baris ke-3 yang sudah berisi wajik dan lingkaran membutuhkan persegi. Untuk arsiran: setiap baris dan kolom memuat {solid, outline, bergaris}, sehingga baris ke-3 yang sudah berisi outline dan bergaris membutuhkan solid. Hasilnya persegi solid (opsi B).",
    trik: "Selesaikan seperti dua Sudoku mini terpisah: cari bentuk yang hilang (persegi), lalu cari arsiran yang hilang (solid).",
    estimasiDetik: 65,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering sudah menemukan bentuk yang tepat (persegi), tetapi keliru menentukan arsiran karena lupa mengecek baris ketiga secara cermat.",
      kenapaJawabanBenarTepat:
        "Baik pada baris 3 maupun kolom 3, unsur bentuk yang belum ada adalah persegi dan unsur arsiran yang belum ada adalah solid.",
      kenapaPengecohTerdekatSalah:
        "Opsi A dan D benar pada bentuk (persegi) tetapi salah arsiran, sedangkan opsi C dan E benar pada arsiran (solid) tetapi salah bentuk.",
      trik: "Tuliskan 3 pasangan di baris ke-3: (wajik, outline), (lingkaran, bergaris), maka pasangan ketiga wajib (persegi, solid).",
    },
    materiId: "penalaran-matriks",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "penalaran-matriks-05",
    subtes: "TIU",
    topik: "Penalaran matriks",
    subtopik: "Superposisi (Penggabungan Kolom)",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan:
      "Amati hubungan penggabungan antara kolom 1, kolom 2, dan kolom 3 pada setiap baris matriks berikut. Tentukan isi sel kosong!",
    figuralSvg: {
      kind: "matriks",
      caption: "Bandingkan elemen di kolom 1 dan kolom 2 terhadap hasil di kolom 3.",
      cells: [
        { elements: [{ shape: "square", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "dot", fill: "solid", scale: 0.35, x: 50, y: 50, color: "#2563eb" }] },
        {
          elements: [
            { shape: "square", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.35, x: 50, y: 50, color: "#2563eb" },
          ],
        },
        { elements: [{ shape: "circle", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "cross", fill: "solid", scale: 0.45, x: 50, y: 50, color: "#2563eb" }] },
        {
          elements: [
            { shape: "circle", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "cross", fill: "solid", scale: 0.45, x: 50, y: 50, color: "#2563eb" },
          ],
        },
        { elements: [{ shape: "hexagon", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "star", fill: "solid", scale: 0.45, x: 50, y: 50, color: "#2563eb" }] },
        { label: "?", isBlank: true, elements: [] },
      ],
      optionCells: {
        A: {
          elements: [
            { shape: "hexagon", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "star", fill: "outline", scale: 0.45, x: 50, y: 50, color: "#2563eb" },
          ],
        },
        B: {
          elements: [
            { shape: "hexagon", fill: "solid", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "star", fill: "solid", scale: 0.45, x: 50, y: 50, color: "#2563eb" },
          ],
        },
        C: {
          elements: [
            { shape: "circle", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "star", fill: "solid", scale: 0.45, x: 50, y: 50, color: "#2563eb" },
          ],
        },
        D: {
          elements: [
            { shape: "hexagon", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "cross", fill: "solid", scale: 0.45, x: 50, y: 50, color: "#2563eb" },
          ],
        },
        E: {
          elements: [
            { shape: "hexagon", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "star", fill: "solid", scale: 0.45, x: 50, y: 50, color: "#2563eb" },
          ],
        },
      },
    },
    opsi: {
      A: "Segienam outline di luar + bintang outline di dalam",
      B: "Segienam solid di luar + bintang solid di dalam",
      C: "Lingkaran outline di luar + bintang solid di dalam",
      D: "Segienam outline di luar + tanda plus solid di dalam",
      E: "Segienam outline di luar + bintang solid di dalam",
    },
    kunciJawaban: "E",
    pembahasan:
      "Aturan superposisi berlaku pada setiap baris: sel di kolom 3 merupakan hasil penumpukan (gabungan) bangun luar dari kolom 1 dengan bangun dalam dari kolom 2 tanpa mengubah bentuk maupun arsirannya. Pada baris ke-3, menggabungkan segienam outline (kolom 1) dan bintang solid (kolom 2) menghasilkan opsi E.",
    trik: "Tumpuk langsung gambar kolom 1 dan kolom 2 secara mental; pastikan arsiran masing-masing tidak berubah.",
    estimasiDetik: 60,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan umum terjadi saat peserta mengira arsiran objek dalam berubah menjadi outline atau objek luar berubah menjadi solid.",
      kenapaJawabanBenarTepat:
        "Pada baris 1 dan 2, penggabungan bersifat murni (kolom 1 tetap outline, kolom 2 tetap solid), sehingga baris 3 menghasilkan segienam outline + bintang solid.",
      kenapaPengecohTerdekatSalah:
        "Opsi A hanya salah pada isi bintang (outline), sedangkan opsi B salah pada isi segienam (solid).",
      trik: "Pada matriks superposisi, periksa apakah ada perubahan warna/isi saat digabung; di sini tidak ada perubahan sama sekali.",
    },
    materiId: "penalaran-matriks",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "penalaran-matriks-06",
    subtes: "TIU",
    topik: "Penalaran matriks",
    subtopik: "Operasi XOR (Hapus Elemen yang Sama)",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan:
      "Perhatikan posisi titik di dalam persegi pada kolom 1, 2, dan 3 di setiap baris. Temukan aturan logika yang berlaku untuk mengisi sel kosong!",
    figuralSvg: {
      kind: "matriks",
      caption: "Amati titik mana yang bertahan dan titik mana yang hilang saat kolom 1 dan 2 digabungkan.",
      cells: [
        // Row 0: {TL, TR} XOR {TR, BR} = {TL, BR}
        {
          elements: [
            { shape: "square", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 25, y: 25, color: "#dc2626" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 75, y: 25, color: "#dc2626" },
          ],
        },
        {
          elements: [
            { shape: "square", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 75, y: 25, color: "#dc2626" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 75, y: 75, color: "#dc2626" },
          ],
        },
        {
          elements: [
            { shape: "square", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 25, y: 25, color: "#dc2626" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 75, y: 75, color: "#dc2626" },
          ],
        },
        // Row 1: {TL, BL, BR} XOR {TL, BR} = {BL}
        {
          elements: [
            { shape: "square", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 25, y: 25, color: "#dc2626" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 25, y: 75, color: "#dc2626" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 75, y: 75, color: "#dc2626" },
          ],
        },
        {
          elements: [
            { shape: "square", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 25, y: 25, color: "#dc2626" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 75, y: 75, color: "#dc2626" },
          ],
        },
        {
          elements: [
            { shape: "square", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 25, y: 75, color: "#dc2626" },
          ],
        },
        // Row 2: {TR, BL} XOR {TL, TR, BR} = {TL, BR, BL}
        {
          elements: [
            { shape: "square", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 75, y: 25, color: "#dc2626" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 25, y: 75, color: "#dc2626" },
          ],
        },
        {
          elements: [
            { shape: "square", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 25, y: 25, color: "#dc2626" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 75, y: 25, color: "#dc2626" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 75, y: 75, color: "#dc2626" },
          ],
        },
        { label: "?", isBlank: true, elements: [] },
      ],
      optionCells: {
        A: {
          elements: [
            { shape: "square", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 25, y: 25, color: "#dc2626" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 75, y: 75, color: "#dc2626" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 25, y: 75, color: "#dc2626" },
          ],
        },
        B: {
          elements: [
            { shape: "square", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 25, y: 25, color: "#dc2626" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 75, y: 25, color: "#dc2626" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 75, y: 75, color: "#dc2626" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 25, y: 75, color: "#dc2626" },
          ],
        },
        C: {
          elements: [
            { shape: "square", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 75, y: 25, color: "#dc2626" },
          ],
        },
        D: {
          elements: [
            { shape: "square", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 25, y: 25, color: "#dc2626" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 75, y: 25, color: "#dc2626" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 25, y: 75, color: "#dc2626" },
          ],
        },
        E: {
          elements: [
            { shape: "square", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 75, y: 25, color: "#dc2626" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 75, y: 75, color: "#dc2626" },
            { shape: "dot", fill: "solid", scale: 0.28, x: 25, y: 75, color: "#dc2626" },
          ],
        },
      },
    },
    opsi: {
      A: "Titik di kiri-atas, kanan-bawah, dan kiri-bawah",
      B: "Titik di keempat sudut persegi",
      C: "Hanya satu titik di kanan-atas",
      D: "Titik di kiri-atas, kanan-atas, dan kiri-bawah",
      E: "Titik di kanan-atas, kanan-bawah, dan kiri-bawah",
    },
    kunciJawaban: "A",
    pembahasan:
      "Aturan baris menggunakan operasi logika XOR: gabungkan titik dari kolom 1 dan kolom 2, lalu hapus titik yang muncul di posisi yang sama pada kedua kolom. Pada baris 1, titik kanan-atas saling meniadakan sehingga tersisa kiri-atas dan kanan-bawah. Pada baris 3, {kanan-atas, kiri-bawah} XOR {kiri-atas, kanan-atas, kanan-bawah} menghapus titik kanan-atas, menyisakan kiri-atas, kanan-bawah, dan kiri-bawah (opsi A).",
    trik: "Aturan XOR figural: 'sama → hilang, beda → tetap'. Cek satu sudut yang kembar di baris 3 (kanan-atas), maka sudut itu wajib kosong!",
    estimasiDetik: 90,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta sering tertukar antara operasi XOR (sama = hilang), OR/gabungan (semua bertahan), dan AND/irisan (hanya yang sama yang bertahan).",
      kenapaJawabanBenarTepat:
        "Di baris 1 dan 2, titik yang bertumpuk di posisi sama selalu hilang di kolom 3. Di baris 3, hanya sudut kanan-atas yang bertumpuk, sehingga 3 sudut lainnya bertahan.",
      kenapaPengecohTerdekatSalah:
        "Opsi B memakai aturan OR (mempertahankan keempat titik), opsi C memakai aturan AND (hanya menyimpan titik yang sama), sedangkan D dan E menghapus sudut yang keliru.",
      trik: "Cari satu titik yang muncul di K1 dan K2 pada baris 1: jika hilang di K3, itu pasti aturan XOR!",
    },
    materiId: "penalaran-matriks",
    babMateriId: "strategi-analisis",
  },
  {
    id: "penalaran-matriks-07",
    subtes: "TIU",
    topik: "Penalaran matriks",
    subtopik: "Gradasi Arsiran per Baris",
    tipeInteraksi: "drag-susun",
    kesulitan: "sedang",
    pertanyaan:
      "Seret dan letakkan gambar yang tepat ke sel kosong (pojok kanan-bawah) untuk melengkapi pola bentuk dan arsiran matriks 3×3 berikut!",
    figuralSvg: {
      kind: "matriks",
      caption: "Bentuk tetap dalam satu baris, sementara kepadatan arsiran meningkat ke kanan.",
      cells: [
        { elements: [{ shape: "triangle", fill: "outline", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "triangle", fill: "half", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "triangle", fill: "solid", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "star", fill: "outline", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "star", fill: "half", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "star", fill: "solid", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "hexagon", fill: "outline", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "hexagon", fill: "half", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { label: "?", isBlank: true, elements: [] },
      ],
    },
    modeSusun: "matriks",
    selTarget: { row: 2, col: 2 },
    potonganSusun: [
      {
        id: "p1",
        teks: "Segienam outline",
        svg: { elements: [{ shape: "hexagon", fill: "outline", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
      },
      {
        id: "p2",
        teks: "Segienam solid",
        svg: { elements: [{ shape: "hexagon", fill: "solid", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
      },
      {
        id: "p3",
        teks: "Segienam bergaris",
        svg: { elements: [{ shape: "hexagon", fill: "striped", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
      },
      {
        id: "p4",
        teks: "Bintang solid",
        svg: { elements: [{ shape: "star", fill: "solid", scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
      },
    ],
    susunanBenar: ["p2"],
    pembahasan:
      "Setiap baris menggunakan satu jenis bangun datar yang konsisten (baris 1 segitiga, baris 2 bintang, baris 3 segienam). Sementara itu, setiap kolom memiliki arsiran tetap: kolom 1 outline, kolom 2 setengah isi, dan kolom 3 solid. Pertemuan baris 3 dan kolom 3 menghasilkan segienam solid (p2).",
    trik: "Ambil bentuk dari baris ke-3 (segienam) dan ambil arsiran dari kolom ke-3 (solid).",
    estimasiDetik: 45,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan bisa terjadi jika peserta terburu-buru memilih segienam bergaris atau bintang solid tanpa menyilangkan aturan baris dan kolom.",
      kenapaJawabanBenarTepat:
        "Baris ke-3 menentukan bentuk (segienam) dan kolom ke-3 menentukan pola isi (solid), sehingga jawabannya pasti segienam solid.",
      kenapaPengecohTerdekatSalah:
        "p3 benar bentuknya tetapi arsirannya tidak muncul di kolom ke-3, sedangkan p4 benar arsirannya tetapi mengambil bentuk baris ke-2.",
      trik: "Pada matriks terpisah (baris = bentuk, kolom = isi), cukup silangkan sifat baris 3 dan kolom 3.",
    },
    materiId: "penalaran-matriks",
    babMateriId: "kerangka-utama",
  },
  {
    id: "penalaran-matriks-08",
    subtes: "TIU",
    topik: "Penalaran matriks",
    subtopik: "Rotasi Horizontal + Penambahan Titik Vertikal",
    tipeInteraksi: "drag-susun",
    kesulitan: "sulit",
    pertanyaan:
      "Perhatikan aturan rotasi per baris dan perubahan jumlah titik per kolom pada matriks 3×3 berikut. Seret gambar yang tepat ke sel kosong!",
    figuralSvg: {
      kind: "matriks",
      caption: "Baris mengatur rotasi segitiga; kolom mengatur jumlah titik satelit.",
      cells: [
        { elements: [{ shape: "triangle", fill: "solid", rotation: 0, scale: 0.72, x: 50, y: 50, count: 1, color: "#2563eb" }] },
        { elements: [{ shape: "triangle", fill: "solid", rotation: 90, scale: 0.72, x: 50, y: 50, count: 1, color: "#2563eb" }] },
        { elements: [{ shape: "triangle", fill: "solid", rotation: 180, scale: 0.72, x: 50, y: 50, count: 1, color: "#2563eb" }] },
        { elements: [{ shape: "triangle", fill: "solid", rotation: 90, scale: 0.72, x: 50, y: 50, count: 2, color: "#2563eb" }] },
        { elements: [{ shape: "triangle", fill: "solid", rotation: 180, scale: 0.72, x: 50, y: 50, count: 2, color: "#2563eb" }] },
        { elements: [{ shape: "triangle", fill: "solid", rotation: 270, scale: 0.72, x: 50, y: 50, count: 2, color: "#2563eb" }] },
        { elements: [{ shape: "triangle", fill: "solid", rotation: 180, scale: 0.72, x: 50, y: 50, count: 3, color: "#2563eb" }] },
        { elements: [{ shape: "triangle", fill: "solid", rotation: 270, scale: 0.72, x: 50, y: 50, count: 3, color: "#2563eb" }] },
        { label: "?", isBlank: true, elements: [] },
      ],
    },
    modeSusun: "matriks",
    selTarget: { row: 2, col: 2 },
    potonganSusun: [
      {
        id: "p1",
        teks: "Segitiga menghadap atas (0°) dengan 3 titik",
        svg: { elements: [{ shape: "triangle", fill: "solid", rotation: 0, scale: 0.72, x: 50, y: 50, count: 3, color: "#2563eb" }] },
      },
      {
        id: "p2",
        teks: "Segitiga menghadap atas (0°) dengan 2 titik",
        svg: { elements: [{ shape: "triangle", fill: "solid", rotation: 0, scale: 0.72, x: 50, y: 50, count: 2, color: "#2563eb" }] },
      },
      {
        id: "p3",
        teks: "Segitiga menghadap kanan (90°) dengan 3 titik",
        svg: { elements: [{ shape: "triangle", fill: "solid", rotation: 90, scale: 0.72, x: 50, y: 50, count: 3, color: "#2563eb" }] },
      },
      {
        id: "p4",
        teks: "Segitiga menghadap bawah (180°) dengan 3 titik",
        svg: { elements: [{ shape: "triangle", fill: "solid", rotation: 180, scale: 0.72, x: 50, y: 50, color: "#2563eb", count: 3 }] },
      },
    ],
    susunanBenar: ["p1"],
    pembahasan:
      "Dua aturan berjalan serentak. Secara horizontal ke kanan, segitiga berotasi +90° searah jarum jam sehingga pada baris 3: 180° → 270° → 0° (menghadap atas). Secara vertikal ke bawah, jumlah titik bertambah +1 tiap baris (baris 1 = 1 titik, baris 2 = 2 titik, baris 3 = 3 titik). Jadi jawabannya adalah p1.",
    trik: "Kunci jumlah titik dari baris ke-3 (wajib 3 titik) untuk langsung mengeliminasi p2, lalu hitung rotasi 270° + 90° = 0°.",
    estimasiDetik: 65,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Kesalahan sering muncul saat peserta keliru mengira jumlah titik bertambah ke kanan atau salah memutar segitiga dari 270°.",
      kenapaJawabanBenarTepat:
        "Seluruh baris ke-3 memiliki 3 titik, dan penambahan rotasi +90° dari kiri (270°) menghasilkan arah atas (0°).",
      kenapaPengecohTerdekatSalah:
        "p2 memiliki orientasi benar (0°) tetapi jumlah titiknya kurang (2), sedangkan p3 dan p4 memiliki 3 titik tetapi salah arah rotasi.",
      trik: "Pisahkan aturan horizontal (rotasi +90°) dan aturan vertikal (titik +1 per baris).",
    },
    materiId: "penalaran-matriks",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "penalaran-matriks-09",
    subtes: "TIU",
    topik: "Penalaran matriks",
    subtopik: "Permutasi Ganda Bangun Luar dan Dalam",
    tipeInteraksi: "drag-susun",
    kesulitan: "sulit",
    pertanyaan:
      "Setiap baris dan kolom matriks memuat kombinasi lengkap bangun luar dan bangun dalam. Seret gambar yang tepat untuk mengisi sel kosong!",
    figuralSvg: {
      kind: "matriks",
      caption: "Distribusi bangun luar dan bangun dalam masing-masing tidak berulang per baris/kolom.",
      cells: [
        {
          elements: [
            { shape: "circle", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.35, x: 50, y: 50, color: "#0f766e" },
          ],
        },
        {
          elements: [
            { shape: "square", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "cross", fill: "solid", scale: 0.4, x: 50, y: 50, color: "#0f766e" },
          ],
        },
        {
          elements: [
            { shape: "hexagon", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "star", fill: "solid", scale: 0.4, x: 50, y: 50, color: "#0f766e" },
          ],
        },
        {
          elements: [
            { shape: "square", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "star", fill: "solid", scale: 0.4, x: 50, y: 50, color: "#0f766e" },
          ],
        },
        {
          elements: [
            { shape: "hexagon", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.35, x: 50, y: 50, color: "#0f766e" },
          ],
        },
        {
          elements: [
            { shape: "circle", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "cross", fill: "solid", scale: 0.4, x: 50, y: 50, color: "#0f766e" },
          ],
        },
        {
          elements: [
            { shape: "hexagon", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "cross", fill: "solid", scale: 0.4, x: 50, y: 50, color: "#0f766e" },
          ],
        },
        {
          elements: [
            { shape: "circle", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "star", fill: "solid", scale: 0.4, x: 50, y: 50, color: "#0f766e" },
          ],
        },
        { label: "?", isBlank: true, elements: [] },
      ],
    },
    modeSusun: "matriks",
    selTarget: { row: 2, col: 2 },
    potonganSusun: [
      {
        id: "p1",
        teks: "Persegi outline + tanda plus solid",
        svg: {
          elements: [
            { shape: "square", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "cross", fill: "solid", scale: 0.4, x: 50, y: 50, color: "#0f766e" },
          ],
        },
      },
      {
        id: "p2",
        teks: "Lingkaran outline + titik solid",
        svg: {
          elements: [
            { shape: "circle", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.35, x: 50, y: 50, color: "#0f766e" },
          ],
        },
      },
      {
        id: "p3",
        teks: "Persegi outline + titik solid",
        svg: {
          elements: [
            { shape: "square", fill: "outline", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "solid", scale: 0.35, x: 50, y: 50, color: "#0f766e" },
          ],
        },
      },
      {
        id: "p4",
        teks: "Persegi solid + titik outline",
        svg: {
          elements: [
            { shape: "square", fill: "solid", scale: 0.95, x: 50, y: 50, color: "#1e293b" },
            { shape: "dot", fill: "outline", scale: 0.35, x: 50, y: 50, color: "#0f766e" },
          ],
        },
      },
    ],
    susunanBenar: ["p3"],
    pembahasan:
      "Bangun luar mengikuti permutasi {lingkaran, persegi, segienam} sehingga baris ke-3 yang berisi segienam dan lingkaran memerlukan persegi outline. Bangun dalam mengikuti permutasi {titik, plus, bintang} sehingga baris ke-3 yang berisi plus dan bintang memerlukan titik solid. Gabungan keduanya adalah persegi outline dengan titik solid (p3).",
    trik: "Abaikan bangun dalam dulu untuk menemukan bangun luar (persegi), lalu abaikan bangun luar untuk menemukan bangun dalam (titik).",
    estimasiDetik: 70,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Peserta kadang menyimpulkan pasangan bangun luar dan dalam bersifat tetap (seperti di baris 1: persegi selalu dengan plus), padahal keduanya diacak secara independen.",
      kenapaJawabanBenarTepat:
        "Di baris 3 maupun kolom 3, bangun luar yang belum ada adalah persegi outline dan bangun dalam yang belum ada adalah titik solid.",
      kenapaPengecohTerdekatSalah:
        "p1 salah pada bangun dalam (plus sudah muncul di baris 3), p2 salah pada bangun luar (lingkaran sudah muncul), dan p4 menukar pola arsiran.",
      trik: "Jangan mengasumsikan pasangan luar–dalam terikat; cek permutasi masing-masing lapisan secara terpisah.",
    },
    materiId: "penalaran-matriks",
    babMateriId: "penerapan-kasus",
  },
  {
    id: "penalaran-matriks-10",
    subtes: "TIU",
    topik: "Penalaran matriks",
    subtopik: "Rotasi 45° Dua Arah + Permutasi Arsiran",
    tipeInteraksi: "drag-susun",
    kesulitan: "HOTS",
    pertanyaan:
      "Amati pola rotasi panah (baik ke kanan maupun ke bawah) sekaligus distribusi arsirannya pada matriks 3×3 berikut. Seret gambar yang tepat ke sel kosong!",
    figuralSvg: {
      kind: "matriks",
      caption: "Gabungkan aturan rotasi sudut 45° dan aturan distribusi arsiran pada tiap baris/kolom.",
      cells: [
        { elements: [{ shape: "arrow", fill: "solid", rotation: 0, scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "arrow", fill: "outline", rotation: 45, scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "arrow", fill: "striped", rotation: 90, scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "arrow", fill: "outline", rotation: 45, scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "arrow", fill: "striped", rotation: 90, scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "arrow", fill: "solid", rotation: 135, scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "arrow", fill: "striped", rotation: 90, scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { elements: [{ shape: "arrow", fill: "solid", rotation: 135, scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
        { label: "?", isBlank: true, elements: [] },
      ],
    },
    modeSusun: "matriks",
    selTarget: { row: 2, col: 2 },
    potonganSusun: [
      {
        id: "p1",
        teks: "Panah solid menghadap bawah (180°)",
        svg: { elements: [{ shape: "arrow", fill: "solid", rotation: 180, scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
      },
      {
        id: "p2",
        teks: "Panah outline miring kanan-bawah (135°)",
        svg: { elements: [{ shape: "arrow", fill: "outline", rotation: 135, scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
      },
      {
        id: "p3",
        teks: "Panah outline miring kiri-bawah (225°)",
        svg: { elements: [{ shape: "arrow", fill: "outline", rotation: 225, scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
      },
      {
        id: "p4",
        teks: "Panah outline menghadap bawah (180°)",
        svg: { elements: [{ shape: "arrow", fill: "outline", rotation: 180, scale: 0.8, x: 50, y: 50, color: "#1e293b" }] },
      },
    ],
    susunanBenar: ["p4"],
    pembahasan:
      "Dua aturan bekerja bersamaan. Pertama, panah berotasi +45° searah jarum jam setiap geser ke kanan maupun ke bawah, sehingga pada baris ke-3: 90° → 135° → 180° (menghadap bawah). Kedua, arsiran mengikuti distribusi lengkap {solid, outline, bergaris} per baris dan kolom; karena baris ke-3 sudah memiliki bergaris dan solid, sel kosong harus outline. Jadi jawaban tepat adalah p4.",
    trik: "Cari arsiran yang hilang di baris 3 (outline) untuk menyingkirkan p1, lalu tambahkan +45° dari 135° → 180° (tepat ke bawah).",
    estimasiDetik: 85,
    pembahasanSalah: {
      kenapaBisaSalah:
        "Sudut kelipatan 45° sering membuat peserta salah memperkirakan posisi akhir (keliru memilih 135° atau 225°) atau lupa mengecek distribusi arsiran.",
      kenapaJawabanBenarTepat:
        "135° + 45° = 180° (tepat vertikal ke bawah) dan satu-satunya arsiran yang belum muncul di baris 3 maupun kolom 3 adalah outline.",
      kenapaPengecohTerdekatSalah:
        "p1 benar sudutnya (180°) tetapi salah arsiran (solid), sedangkan p2 dan p3 benar arsirannya (outline) tetapi meleset 45° dari 180°.",
      trik: "Gunakan rumus sudut cepat: setiap langkah ke kanan atau bawah = +45°, jadi dari 0° di pojok kiri-atas butuh 4 langkah = 180°.",
    },
    materiId: "penalaran-matriks",
    babMateriId: "strategi-analisis",
  },
];
