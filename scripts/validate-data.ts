import { ALL_TOPIK_2026, TOPIK_BY_NAME } from "../src/types/syllabus";
import { ALL_MATERIALS } from "../data/materi";
import { STATIC_QUESTIONS } from "../data/soal";
import { RAW_TEX_PATTERN } from "../src/lib/tex";
import { questionContentKey } from "../src/lib/question-key";

const FORBIDDEN_2024_TERMS = [
  "pilar negara",
  "analogi kata",
  "ketidaksamaan gambar",
];

function countWords(text: string): number {
  return text
    .replace(/[#*`>|_-]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function main() {
  const errors: string[] = [];

  // 1. Validate Materials
  if (ALL_MATERIALS.length < 21) {
    errors.push(`Jumlah materi kurang dari 21 (saat ini: ${ALL_MATERIALS.length}).`);
  }

  const materialMap = new Map<string, Set<string>>();
  const coveredTopics = new Set<string>();

  for (const m of ALL_MATERIALS) {
    if (!(ALL_TOPIK_2026 as readonly string[]).includes(m.topik)) {
      errors.push(`Materi ${m.id} memakai topik di luar kisi-kisi 2026: "${m.topik}".`);
    }
    coveredTopics.add(m.topik);

    const babIds = new Set<string>();
    let totalCoreWords = countWords(m.tujuanBelajar) + countWords(m.rangkumanSatuMenit);
    for (const bab of m.isiBab) {
      if (babIds.has(bab.id)) {
        errors.push(`Materi ${m.id} punya bab id duplikat: ${bab.id}.`);
      }
      babIds.add(bab.id);
      totalCoreWords += countWords(bab.kontenMarkdown);
      if (bab.tabelRingkasan) {
        totalCoreWords += countWords(bab.tabelRingkasan.headers.join(" "));
        for (const row of bab.tabelRingkasan.rows) {
          totalCoreWords += countWords(row.join(" "));
        }
      }
      if (bab.rumusAtauPola) {
        totalCoreWords += countWords(bab.rumusAtauPola.join(" "));
      }
    }
    materialMap.set(m.id, babIds);

    if (totalCoreWords < 800) {
      errors.push(`Materi ${m.id} terlalu pendek (${totalCoreWords} kata, minimal 800 kata).`);
    }
    if (m.contohTerpandu.length < 3) {
      errors.push(`Materi ${m.id} contohTerpandu kurang dari 3 (${m.contohTerpandu.length}).`);
    }
    if (m.jebakanUmum.length < 4) {
      errors.push(`Materi ${m.id} jebakanUmum kurang dari 4 (${m.jebakanUmum.length}).`);
    }
    if (m.kartuIngat.length < 3 || m.kartuIngat.length > 5) {
      errors.push(`Materi ${m.id} kartuIngat harus 3-5 (saat ini: ${m.kartuIngat.length}).`);
    }
    if (m.latihanMiniIds.length !== 5) {
      errors.push(`Materi ${m.id} latihanMiniIds harus 5 soal (saat ini: ${m.latihanMiniIds.length}).`);
    }
    if (!m.sumber || m.sumber.length < 2) {
      errors.push(`Materi ${m.id} harus punya minimal 2 sumber.`);
    } else if (!m.sumber.some((s) => s.isPrimer)) {
      errors.push(`Materi ${m.id} tidak punya sumber primer/resmi.`);
    }
  }

  for (const t of ALL_TOPIK_2026) {
    if (!coveredTopics.has(t)) {
      errors.push(`Topik resmi 2026 belum punya materi: "${t}".`);
    }
  }

  // 2. Validate Questions + Duplicate & Raw TeX Audit (v2)
  const qIds = new Set<string>();
  const qContentKeys = new Set<string>();
  const subtesCount = { TWK: 0, TIU: 0, TKP: 0 };
  const diffCount = { mudah: 0, sedang: 0, sulit: 0, HOTS: 0 };
  const typeCount: Record<string, number> = {};
  const topicCount: Record<string, number> = {};

  const LEFTOVER_TEX_WORDS = /\b(arrow|rightarrow|leftarrow|leftrightarrow|therefore|frac|sqrt|cdot|leq|geq|neq)\b/i;

  function scanRawTex(val: unknown, path: string) {
    if (typeof val === "string") {
      if (RAW_TEX_PATTERN.test(val)) {
        errors.push(`Notasi TeX mentah terdeteksi di ${path}: "${val.slice(0, 80)}"`);
      }
      if (LEFTOVER_TEX_WORDS.test(val)) {
        errors.push(`Sisa perintah TeX terdeteksi di ${path}: "${val.slice(0, 80)}"`);
      }
    } else if (Array.isArray(val)) {
      val.forEach((x, i) => scanRawTex(x, `${path}[${i}]`));
    } else if (val && typeof val === "object") {
      for (const [k, x] of Object.entries(val)) {
        if (k === "figuralSvg" || k === "contohSvg" || k === "shape" || k === "svg" || k === "kiriSvg") {
          continue;
        }
        scanRawTex(x, `${path}.${k}`);
      }
    }
  }
  scanRawTex(ALL_MATERIALS, "ALL_MATERIALS");
  scanRawTex(STATIC_QUESTIONS, "STATIC_QUESTIONS");

  for (const q of STATIC_QUESTIONS) {
    if (qIds.has(q.id)) {
      errors.push(`ID soal duplikat: ${q.id}`);
    }
    qIds.add(q.id);
    const ck = questionContentKey(q);
    if (qContentKeys.has(ck)) {
      errors.push(`Isi soal duplikat terdeteksi: ${q.id}`);
    }
    qContentKeys.add(ck);

    if (!(ALL_TOPIK_2026 as readonly string[]).includes(q.topik)) {
      errors.push(`Soal ${q.id} topik tidak valid: "${q.topik}".`);
    } else {
      const meta = TOPIK_BY_NAME[q.topik];
      if (meta.subtes !== q.subtes) {
        errors.push(`Soal ${q.id} subtes ${q.subtes} tidak cocok dengan topik "${q.topik}" (${meta.subtes}).`);
      }
    }

    const lowerTopik = q.topik.toLowerCase();
    for (const bad of FORBIDDEN_2024_TERMS) {
      if (lowerTopik.includes(bad)) {
        errors.push(`Soal ${q.id} memakai istilah 2024 yang dilarang: "${bad}".`);
      }
    }

    if (q.tipeInteraksi === "pilihan-ganda") {
      if (q.subtes === "TKP") {
        if (!q.skorOpsi || q.skorOpsi.length !== 5) {
          errors.push(`Soal TKP ${q.id} tidak punya skorOpsi 5 angka.`);
        } else {
          const sorted = [...q.skorOpsi].sort((a, b) => a - b).join(",");
          if (sorted !== "1,2,3,4,5") {
            errors.push(`Soal TKP ${q.id} skorOpsi bukan permutasi 1-5: [${q.skorOpsi.join(",")}].`);
          }
        }
      } else {
        if (!q.kunciJawaban || !["A", "B", "C", "D", "E"].includes(q.kunciJawaban)) {
          errors.push(`Soal ${q.subtes} ${q.id} tidak punya kunciJawaban valid A-E.`);
        }
      }
    }

    if (
      !q.pembahasanSalah ||
      !q.pembahasanSalah.kenapaBisaSalah?.trim() ||
      !q.pembahasanSalah.kenapaJawabanBenarTepat?.trim() ||
      !q.pembahasanSalah.kenapaPengecohTerdekatSalah?.trim() ||
      !q.pembahasanSalah.trik?.trim()
    ) {
      errors.push(`Soal ${q.id} pembahasanSalah belum lengkap 4 bagian.`);
    }

    const babSet = materialMap.get(q.materiId);
    if (!babSet) {
      errors.push(`Soal ${q.id} menunjuk materiId yang tidak ada: "${q.materiId}".`);
    } else if (!babSet.has(q.babMateriId)) {
      errors.push(`Soal ${q.id} menunjuk babMateriId "${q.babMateriId}" yang tidak ada di materi "${q.materiId}".`);
    }

    subtesCount[q.subtes]++;
    diffCount[q.kesulitan]++;
    typeCount[q.tipeInteraksi] = (typeCount[q.tipeInteraksi] ?? 0) + 1;
    topicCount[q.topik] = (topicCount[q.topik] ?? 0) + 1;
  }

  // Check latihanMiniIds exist
  for (const m of ALL_MATERIALS) {
    for (const qid of m.latihanMiniIds) {
      if (!qIds.has(qid)) {
        errors.push(`Materi ${m.id} latihanMiniIds menunjuk soal yang tidak ada: ${qid}`);
      }
    }
  }

  // Check distribution rules
  const totalQ = STATIC_QUESTIONS.length;
  const hardRatio = totalQ > 0 ? (diffCount.sulit + diffCount.HOTS) / totalQ : 0;
  const nonPgCount = totalQ - (typeCount["pilihan-ganda"] ?? 0);
  const nonPgRatio = totalQ > 0 ? nonPgCount / totalQ : 0;

  if (hardRatio < 0.5) {
    errors.push(`Proporsi soal sulit+HOTS terlalu rendah: ${(hardRatio * 100).toFixed(1)}% (minimal 50%).`);
  }
  if (nonPgRatio < 0.25) {
    errors.push(`Proporsi soal non-pilihan-ganda terlalu rendah: ${(nonPgRatio * 100).toFixed(1)}% (minimal 25%).`);
  }

  const requiredTypes = [
    "pilihan-ganda",
    "drag-urutkan",
    "drag-pasangkan",
    "drag-susun",
    "isian-ketik",
    "benar-salah-cepat",
  ];
  for (const t of requiredTypes) {
    if (!typeCount[t]) {
      errors.push(`Tipe interaksi "${t}" belum punya soal.`);
    }
  }

  console.log("=== RINGKASAN VALIDASI DATA SCROLLSKD 2026 ===");
  console.log(`Total Materi: ${ALL_MATERIALS.length} (target: 21)`);
  console.log(`Total Soal Statis: ${totalQ}`);
  console.log(`Per Subtes:`, subtesCount);
  console.log(`Per Kesulitan:`, diffCount, `(Sulit+HOTS: ${(hardRatio * 100).toFixed(1)}%)`);
  console.log(`Per Tipe Interaksi:`, typeCount, `(Non-PG: ${(nonPgRatio * 100).toFixed(1)}%)`);
  console.log(`Topik terwakili: ${Object.keys(topicCount).length}/21`);

  if (errors.length > 0) {
    console.error(`\nDitemukan ${errors.length} kesalahan validasi:`);
    for (const err of errors.slice(0, 40)) {
      console.error(" -", err);
    }
    if (errors.length > 40) {
      console.error(` ... dan ${errors.length - 40} kesalahan lainnya.`);
    }
    process.exit(1);
  }

  console.log("\n✅ SEMUA VALIDASI DATA LOLOS!");
}

main();
