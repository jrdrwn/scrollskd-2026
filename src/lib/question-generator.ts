import type { FiguralCellSpec, FiguralFillType, FiguralShapeType } from "@/types/figural";
import type {
  DragSusunQuestion,
  IsianKetikQuestion,
  OpsiHuruf,
  PilihanGandaQuestion,
  Question,
  TipeInteraksi,
} from "@/types/question";
import { seededRandom, shuffleWithSeed } from "./utils";

const SHAPES: FiguralShapeType[] = ["triangle", "square", "circle", "diamond", "arrow", "hexagon"];
const FILLS: FiguralFillType[] = ["solid", "outline", "striped", "half"];

function makeChoiceMap(
  correctVal: string,
  distractors: string[],
  rng: () => number
): { opsi: Record<OpsiHuruf, string>; kunci: OpsiHuruf } {
  const uniqueDistractors = Array.from(new Set(distractors.filter((d) => d !== correctVal))).slice(0, 4);
  while (uniqueDistractors.length < 4) {
    uniqueDistractors.push(String(Number(correctVal) + uniqueDistractors.length * 3 + 2));
  }
  const letters: OpsiHuruf[] = ["A", "B", "C", "D", "E"];
  const all = shuffleWithSeed([correctVal, ...uniqueDistractors], rng);
  const opsi = {
    A: all[0]!,
    B: all[1]!,
    C: all[2]!,
    D: all[3]!,
    E: all[4]!,
  };
  const kunci = letters[all.indexOf(correctVal)]!;
  return { opsi, kunci };
}

/**
 * Generates a fresh, mathematically verified TIU Deret Angka question
 * (2-layer arithmetic or alternating pattern) in either pilihan-ganda or isian-ketik form.
 */
export function generateDeretQuestion(seed: number, preferIsian: boolean): Question {
  const rng = seededRandom(seed);
  const variant = Math.floor(rng() * 3);
  const id = `gen-deret-${seed}`;

  if (variant === 0) {
    // Two-layer arithmetic: differences increase by d2 each step
    const start = Math.floor(rng() * 12) + 3;
    const d1 = Math.floor(rng() * 5) + 2;
    const d2 = Math.floor(rng() * 4) + 2;
    const seq = [start];
    let diff = d1;
    for (let i = 0; i < 5; i++) {
      seq.push(seq[seq.length - 1]! + diff);
      diff += d2;
    }
    const ans = seq[5]!;
    const shown = seq.slice(0, 5).join(", ");
    const stepText = `Selisih antar suku adalah +${d1}, +${d1 + d2}, +${d1 + 2 * d2}, +${d1 + 3 * d2}. Pola selisih bertambah +${d2} tiap langkah, sehingga selisih berikutnya +${d1 + 4 * d2}. Jadi ${seq[4]} + ${d1 + 4 * d2} = ${ans}.`;

    if (preferIsian) {
      const q: IsianKetikQuestion = {
        id,
        subtes: "TIU",
        topik: "Deret angka",
        subtopik: "Deret dua lapis (varian prosedural)",
        tipeInteraksi: "isian-ketik",
        kesulitan: "sulit",
        pertanyaan: `Tentukan bilangan berikutnya yang tepat untuk melengkapi deret berikut:\n${shown}, ...`,
        jawabanDiterima: [String(ans)],
        jenisKeyboard: "numerik",
        placeholder: "Ketik angka berikutnya",
        pembahasan: `${stepText}`,
        trik: "Hitung selisih tingkat pertama; jika belum konstan, cek selisih tingkat kedua.",
        estimasiDetik: 60,
        pembahasanSalah: {
          kenapaBisaSalah: "Kesalahan tersering pada deret bertingkat adalah menganggap selisih terakhir tetap (+konstan) tanpa mengecek kenaikan selisih di tingkat kedua.",
          kenapaJawabanBenarTepat: stepText,
          kenapaPengecohTerdekatSalah: `Menambahkan selisih sebelumnya (+${d1 + 3 * d2}) menghasilkan ${seq[4]! + d1 + 3 * d2}, padahal selisihnya ikut naik +${d2}.`,
          trik: "Tulis selisih di bawah deret dalam dua baris agar pola +d2 langsung terlihat.",
        },
        materiId: "deret-angka",
        babMateriId: "kerangka-utama",
        isGenerated: true,
      };
      return q;
    }

    const { opsi, kunci } = makeChoiceMap(
      String(ans),
      [
        String(seq[4]! + d1 + 3 * d2),
        String(ans + d2),
        String(ans - 2),
        String(ans + d1),
      ],
      rng
    );
    const q: PilihanGandaQuestion = {
      id,
      subtes: "TIU",
      topik: "Deret angka",
      subtopik: "Deret dua lapis (varian prosedural)",
      tipeInteraksi: "pilihan-ganda",
      kesulitan: "sulit",
      pertanyaan: `Bilangan yang tepat untuk melanjutkan pola deret ${shown}, ... adalah:`,
      opsi,
      kunciJawaban: kunci,
      pembahasan: stepText,
      trik: "Cek selisih lapis kedua bila selisih lapis pertama tidak konstan.",
      estimasiDetik: 55,
      pembahasanSalah: {
        kenapaBisaSalah: "Banyak peserta terburu-buru memakai selisih terakhir atau salah menjumlahkan kenaikan selisih lapis kedua.",
        kenapaJawabanBenarTepat: stepText,
        kenapaPengecohTerdekatSalah: `Opsi ${seq[4]! + d1 + 3 * d2} lupa menambahkan kenaikan +${d2} pada langkah terakhir.`,
        trik: "Selalu tulis dua baris selisih sebelum memilih opsi.",
      },
      materiId: "deret-angka",
      babMateriId: "kerangka-utama",
      isGenerated: true,
    };
    return q;
  }

  // Variant 1 or 2: Alternating two sub-sequences (selang-seling)
  const a0 = Math.floor(rng() * 15) + 5;
  const da = Math.floor(rng() * 6) + 3;
  const b0 = Math.floor(rng() * 20) + 40;
  const db = -(Math.floor(rng() * 5) + 2);
  const seq = [a0, b0, a0 + da, b0 + db, a0 + 2 * da, b0 + 2 * db];
  const ans = a0 + 3 * da;
  const shown = seq.join(", ");
  const stepText = `Deret ini memiliki dua pola selang-seling. Suku ganjil (ke-1, 3, 5, 7): ${a0}, ${a0 + da}, ${a0 + 2 * da} selalu bertambah +${da}. Suku genap (ke-2, 4, 6): ${b0}, ${b0 + db}, ${b0 + 2 * db} selalu berkurang ${Math.abs(db)}. Suku ke-7 mengikuti pola ganjil: ${a0 + 2 * da} + ${da} = ${ans}.`;

  if (preferIsian) {
    return {
      id,
      subtes: "TIU",
      topik: "Deret angka",
      subtopik: "Deret selang-seling (varian prosedural)",
      tipeInteraksi: "isian-ketik",
      kesulitan: "sulit",
      pertanyaan: `Perhatikan pola deret naik-turun berikut dan ketik suku berikutnya:\n${shown}, ...`,
      jawabanDiterima: [String(ans)],
      jenisKeyboard: "numerik",
      placeholder: "Ketik angka berikutnya",
      pembahasan: stepText,
      trik: "Deret yang naik-turun hampir selalu terpecah menjadi dua deret selang-seling.",
      estimasiDetik: 60,
      pembahasanSalah: {
        kenapaBisaSalah: "Menghitung selisih antar suku bersebelahan pada deret naik-turun justru mengaburkan dua pola terpisah yang sedang berjalan paralel.",
        kenapaJawabanBenarTepat: stepText,
        kenapaPengecohTerdekatSalah: `Mengikuti pola genap (${b0 + 2 * db} - ${Math.abs(db)} = ${b0 + 3 * db}) salah posisi karena yang ditanya adalah suku ke-7 (ganjil).`,
        trik: "Lingkari suku ke-1, 3, 5, 7 terpisah dari suku ke-2, 4, 6.",
      },
      materiId: "deret-angka",
      babMateriId: "penerapan-kasus",
      isGenerated: true,
    };
  }

  const { opsi, kunci } = makeChoiceMap(
    String(ans),
    [String(b0 + 3 * db), String(ans + da), String(ans - 2), String(a0 + 2 * da + Math.abs(db))],
    rng
  );
  return {
    id,
    subtes: "TIU",
    topik: "Deret angka",
    subtopik: "Deret selang-seling (varian prosedural)",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "sulit",
    pertanyaan: `Suku berikutnya dari deret ${shown}, ... adalah:`,
    opsi,
    kunciJawaban: kunci,
    pembahasan: stepText,
    trik: "Pisahkan suku ganjil dan genap setiap kali angka tampak naik lalu turun.",
    estimasiDetik: 55,
    pembahasanSalah: {
      kenapaBisaSalah: "Mencari satu aturan tunggal untuk deret selang-seling membuat pola terlihat acak.",
      kenapaJawabanBenarTepat: stepText,
      kenapaPengecohTerdekatSalah: `Opsi ${b0 + 3 * db} adalah kelanjutan suku genap, bukan suku ganjil ke-7.`,
      trik: "Cek nomor urut suku yang ditanyakan (ganjil atau genap).",
    },
    materiId: "deret-angka",
    babMateriId: "penerapan-kasus",
    isGenerated: true,
  };
}

/**
 * Generates a fresh TIU Berhitung / Soal Cerita multi-step question.
 */
export function generateNumerikCeritaQuestion(seed: number, preferIsian: boolean): Question {
  const rng = seededRandom(seed);
  const id = `gen-cerita-${seed}`;
  const contexts = [
    { unit: "Dinas Sosial Kabupaten", item: "paket sembako", satuan: "paket" },
    { unit: "Puskesmas Kecamatan", item: "kit pemeriksaan dasar", satuan: "kit" },
    { unit: "Dinas Pendidikan", item: "modul literasi daerah", satuan: "modul" },
    { unit: "BPBD Provinsi", item: "paket logistik siaga", satuan: "paket" },
  ];
  const ctx = contexts[Math.floor(rng() * contexts.length)]!;
  const awal = (Math.floor(rng() * 6) + 4) * 50; // 200..450
  const persenTahap1 = [20, 25, 30, 40][Math.floor(rng() * 4)]!;
  const sisa1 = awal - (awal * persenTahap1) / 100;
  const persenTahap2 = [20, 25, 50][Math.floor(rng() * 3)]!;
  const terdistribusi2 = (sisa1 * persenTahap2) / 100;
  const sisaAkhir = sisa1 - terdistribusi2;
  const stepText = `Stok awal = ${awal} ${ctx.satuan}. Tahap 1 terdistribusi ${persenTahap1}% × ${awal} = ${(awal * persenTahap1) / 100}, sehingga sisa = ${sisa1}. Tahap 2 mengambil ${persenTahap2}% dari SISA (${sisa1}) = ${terdistribusi2}. Maka sisa akhir = ${sisa1} - ${terdistribusi2} = ${sisaAkhir} ${ctx.satuan}.`;
  const wrongDirect = awal - (awal * (persenTahap1 + persenTahap2)) / 100;

  if (preferIsian) {
    return {
      id,
      subtes: "TIU",
      topik: "Soal cerita",
      subtopik: "Persentase bertingkat dari sisa (varian prosedural)",
      tipeInteraksi: "isian-ketik",
      kesulitan: "HOTS",
      pertanyaan: `${ctx.unit} memiliki stok ${awal} ${ctx.item}. Pada hari pertama, ${persenTahap1}% stok disalurkan ke wilayah timur. Pada hari kedua, ${persenTahap2}% dari SISA stok disalurkan ke wilayah barat. Berapa ${ctx.satuan} yang masih tersisa di gudang?`,
      jawabanDiterima: [String(sisaAkhir)],
      jenisKeyboard: "numerik",
      satuan: ctx.satuan,
      placeholder: "Ketik jumlah sisa",
      pembahasan: stepText,
      trik: "Persentase dari SISA tidak boleh langsung dijumlahkan — kalikan faktor sisa (1 - p1)(1 - p2).",
      estimasiDetik: 75,
      pembahasanSalah: {
        kenapaBisaSalah: `Kesalahan paling umum adalah menjumlahkan langsung ${persenTahap1}% + ${persenTahap2}% = ${persenTahap1 + persenTahap2}% dari stok awal, padahal persen kedua dihitung dari SISA hari pertama.`,
        kenapaJawabanBenarTepat: stepText,
        kenapaPengecohTerdekatSalah: `Menghitung ${100 - persenTahap1 - persenTahap2}% × ${awal} = ${wrongDirect} mengabaikan kata kunci "dari sisa".`,
        trik: "Gunakan rumus cepat: Sisa = Awal × (100% - p1) × (100% - p2).",
      },
      materiId: "soal-cerita",
      babMateriId: "penerapan-kasus",
      isGenerated: true,
    };
  }

  const { opsi, kunci } = makeChoiceMap(
    String(sisaAkhir),
    [String(wrongDirect), String(terdistribusi2), String(sisa1), String(sisaAkhir + 15)],
    rng
  );
  return {
    id,
    subtes: "TIU",
    topik: "Soal cerita",
    subtopik: "Persentase bertingkat dari sisa (varian prosedural)",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan: `${ctx.unit} menyimpan ${awal} ${ctx.item}. Pada distribusi tahap pertama, ${persenTahap1}% dikirim ke kecamatan A. Pada tahap kedua, ${persenTahap2}% dari sisa stok dikirim ke kecamatan B. Jumlah ${ctx.item} yang tersisa di gudang adalah:`,
    opsi: {
      A: `${opsi.A} ${ctx.satuan}`,
      B: `${opsi.B} ${ctx.satuan}`,
      C: `${opsi.C} ${ctx.satuan}`,
      D: `${opsi.D} ${ctx.satuan}`,
      E: `${opsi.E} ${ctx.satuan}`,
    },
    kunciJawaban: kunci,
    pembahasan: stepText,
    trik: "Kata 'dari sisa' artinya kalikan persentase sisa bertahap, jangan dijumlahkan.",
    estimasiDetik: 70,
    pembahasanSalah: {
      kenapaBisaSalah: `Menjumlahkan ${persenTahap1}% + ${persenTahap2}% langsung dari total awal menghasilkan pengecoh ${wrongDirect}.`,
      kenapaJawabanBenarTepat: stepText,
      kenapaPengecohTerdekatSalah: `Opsi ${wrongDirect} ${ctx.satuan} memakai basis awal untuk kedua persen, sedangkan opsi ${terdistribusi2} ${ctx.satuan} hanya menghitung distribusi tahap kedua.`,
      trik: "Faktor sisa bertahap: Awal × (1 - p1) × (1 - p2).",
    },
    materiId: "soal-cerita",
    babMateriId: "penerapan-kasus",
    isGenerated: true,
  };
}

/**
 * Generates a fresh TIU Figural Penalaran Matriks 3x3 question (two rules: shape permutation per row + rotation step).
 */
export function generateFiguralMatriksQuestion(seed: number, preferDrag: boolean): Question {
  const rng = seededRandom(seed);
  const id = `gen-matriks-${seed}`;
  const pickedShapes = shuffleWithSeed(SHAPES, rng).slice(0, 3);
  const pickedFills = shuffleWithSeed(FILLS, rng).slice(0, 3);
  const rotStep = rng() > 0.5 ? 90 : 45;

  const makeCell = (r: number, c: number): FiguralCellSpec => ({
    elements: [
      {
        shape: pickedShapes[(r + c) % 3]!,
        fill: pickedFills[(r + 2 * c) % 3]!,
        rotation: ((r + c) * rotStep) % 360,
        scale: 0.78,
        x: 50,
        y: 50,
      },
    ],
  });

  const cells: FiguralCellSpec[] = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (r === 2 && c === 2) {
        cells.push({ elements: [], isBlank: true });
      } else {
        cells.push(makeCell(r, c));
      }
    }
  }

  const answerCell = makeCell(2, 2);
  const answerEl = answerCell.elements[0]!;
  const distractor1: FiguralCellSpec = {
    elements: [{ ...answerEl, rotation: (answerEl.rotation! + 90) % 360 }],
  };
  const distractor2: FiguralCellSpec = {
    elements: [{ ...answerEl, fill: pickedFills[0] === answerEl.fill ? pickedFills[1]! : pickedFills[0]! }],
  };
  const distractor3: FiguralCellSpec = {
    elements: [{ ...answerEl, shape: pickedShapes[0] === answerEl.shape ? pickedShapes[1]! : pickedShapes[0]! }],
  };
  const distractor4: FiguralCellSpec = {
    elements: [{ ...answerEl, rotation: (answerEl.rotation! + 180) % 360, fill: pickedFills[2] === answerEl.fill ? pickedFills[1]! : pickedFills[2]! }],
  };

  const ruleText = `Dua aturan berjalan bersamaan pada matriks 3×3: (1) setiap baris memuat tepat 3 bentuk berbeda (${pickedShapes.join(", ")}) dan 3 pola isi berbeda (${pickedFills.join(", ")}); (2) rotasi bertambah +${rotStep}° setiap bergeser satu kolom ke kanan atau satu baris ke bawah. Pada sel (3,3), bentuk yang belum muncul di baris 3 adalah ${answerEl.shape}, isi yang belum muncul adalah ${answerEl.fill}, dengan rotasi ${answerEl.rotation}°.`;

  if (preferDrag) {
    const pieces = shuffleWithSeed(
      [
        { id: "p-benar", teks: "Pilihan pola 1", svg: answerCell },
        { id: "p-d1", teks: "Pilihan pola 2", svg: distractor1 },
        { id: "p-d2", teks: "Pilihan pola 3", svg: distractor2 },
        { id: "p-d3", teks: "Pilihan pola 4", svg: distractor3 },
      ],
      rng
    );
    const q: DragSusunQuestion = {
      id,
      subtes: "TIU",
      topik: "Penalaran matriks",
      subtopik: "Matriks 3x3 dua aturan (varian prosedural)",
      tipeInteraksi: "drag-susun",
      modeSusun: "matriks",
      kesulitan: "HOTS",
      pertanyaan: "Seret (atau ketuk) potongan gambar yang paling tepat untuk melengkapi sel kosong pada matriks 3×3 berikut:",
      figuralSvg: {
        kind: "matriks",
        cells,
      },
      potonganSusun: pieces,
      susunanBenar: ["p-benar"],
      selTarget: { row: 2, col: 2 },
      pembahasan: ruleText,
      trik: "Cek distribusi bentuk + isi per baris dulu, lalu kunci dengan aturan rotasi.",
      estimasiDetik: 80,
      pembahasanSalah: {
        kenapaBisaSalah: "Hanya mengecek bentuk yang kurang tanpa memeriksa pola isi (arsir/solid/outline) dan sudut rotasi sering membuat peserta terjebak pengecoh yang hanya beda satu atribut.",
        kenapaJawabanBenarTepat: ruleText,
        kenapaPengecohTerdekatSalah: "Pengecoh terdekat memiliki bentuk dan isi yang benar, tetapi sudut rotasinya meleset dari penambahan tetap per kolom.",
        trik: "Gunakan cek 3 lapis: Bentuk → Isi → Rotasi.",
      },
      materiId: "penalaran-matriks",
      babMateriId: "kerangka-utama",
      isGenerated: true,
    };
    return q;
  }

  const letters: OpsiHuruf[] = ["A", "B", "C", "D", "E"];
  const allCells = shuffleWithSeed(
    [
      { isCorrect: true, cell: answerCell },
      { isCorrect: false, cell: distractor1 },
      { isCorrect: false, cell: distractor2 },
      { isCorrect: false, cell: distractor3 },
      { isCorrect: false, cell: distractor4 },
    ],
    rng
  );
  const optionCells = {
    A: allCells[0]!.cell,
    B: allCells[1]!.cell,
    C: allCells[2]!.cell,
    D: allCells[3]!.cell,
    E: allCells[4]!.cell,
  };
  const kunci = letters[allCells.findIndex((x) => x.isCorrect)]!;

  const q: PilihanGandaQuestion = {
    id,
    subtes: "TIU",
    topik: "Penalaran matriks",
    subtopik: "Matriks 3x3 dua aturan (varian prosedural)",
    tipeInteraksi: "pilihan-ganda",
    kesulitan: "HOTS",
    pertanyaan: "Perhatikan pola baris dan kolom pada matriks 3×3 berikut. Gambar manakah yang tepat mengisi sel kanan bawah?",
    figuralSvg: {
      kind: "matriks",
      cells,
      optionCells,
    },
    opsi: {
      A: "Gambar A",
      B: "Gambar B",
      C: "Gambar C",
      D: "Gambar D",
      E: "Gambar E",
    },
    kunciJawaban: kunci,
    pembahasan: ruleText,
    trik: "Pecah matriks menjadi 3 cek terpisah: bentuk, pola isi, dan rotasi.",
    estimasiDetik: 75,
    pembahasanSalah: {
      kenapaBisaSalah: "Peserta sering berhenti setelah menemukan bentuk yang benar tanpa mengecek aturan rotasi dan pola isi yang berjalan paralel.",
      kenapaJawabanBenarTepat: ruleText,
      kenapaPengecohTerdekatSalah: "Pengecoh terdekat hanya berbeda pada satu atribut (rotasi atau pola isi) untuk menguji ketelitian cek dua aturan.",
      trik: "Coret dulu opsi yang bentuk/isinya sudah muncul di baris ke-3, lalu cek sudut rotasi.",
    },
    materiId: "penalaran-matriks",
    babMateriId: "kerangka-utama",
    isGenerated: true,
  };
  return q;
}

export function generateProceduralQuestion(
  allowedTopics: Set<string>,
  allowedTypes: Set<TipeInteraksi>,
  seed: number
): Question | null {
  const candidates: (() => Question)[] = [];

  if (allowedTopics.has("Deret angka")) {
    if (allowedTypes.has("isian-ketik")) {
      candidates.push(() => generateDeretQuestion(seed, true));
    }
    if (allowedTypes.has("pilihan-ganda")) {
      candidates.push(() => generateDeretQuestion(seed, false));
    }
  }
  if (allowedTopics.has("Soal cerita") || allowedTopics.has("Berhitung")) {
    if (allowedTypes.has("isian-ketik")) {
      candidates.push(() => generateNumerikCeritaQuestion(seed, true));
    }
    if (allowedTypes.has("pilihan-ganda")) {
      candidates.push(() => generateNumerikCeritaQuestion(seed, false));
    }
  }
  if (allowedTopics.has("Penalaran matriks")) {
    if (allowedTypes.has("drag-susun")) {
      candidates.push(() => generateFiguralMatriksQuestion(seed, true));
    }
    if (allowedTypes.has("pilihan-ganda")) {
      candidates.push(() => generateFiguralMatriksQuestion(seed, false));
    }
  }

  if (candidates.length === 0) return null;
  const pick = candidates[seed % candidates.length]!;
  return pick();
}
