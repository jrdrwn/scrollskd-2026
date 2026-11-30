/**
 * Mengubah sisa notasi TeX/LaTeX menjadi simbol Unicode yang terbaca.
 * Dipakai di lapisan data (materi & soal) sehingga semua halaman otomatis bersih:
 * tidak ada "$", "\rightarrow", "\frac", dsb. yang terlihat oleh pengguna.
 */

const COMMANDS: Record<string, string> = {
  rightarrow: "→",
  to: "→",
  Rightarrow: "⇒",
  implies: "⇒",
  leftarrow: "←",
  Leftarrow: "⇐",
  leftrightarrow: "↔",
  Leftrightarrow: "⇔",
  iff: "⇔",
  therefore: "∴",
  because: "∵",
  times: "×",
  div: "÷",
  cdot: "·",
  pm: "±",
  mp: "∓",
  leq: "≤",
  le: "≤",
  geq: "≥",
  ge: "≥",
  neq: "≠",
  ne: "≠",
  approx: "≈",
  equiv: "≡",
  infty: "∞",
  forall: "∀",
  exists: "∃",
  neg: "¬",
  lnot: "¬",
  land: "∧",
  wedge: "∧",
  lor: "∨",
  vee: "∨",
  in: "∈",
  notin: "∉",
  subset: "⊂",
  subseteq: "⊆",
  cup: "∪",
  cap: "∩",
  emptyset: "∅",
  degree: "°",
  circ: "°",
  ldots: "…",
  dots: "…",
  cdots: "…",
  alpha: "α",
  beta: "β",
  gamma: "γ",
  delta: "δ",
  Delta: "Δ",
  theta: "θ",
  lambda: "λ",
  mu: "μ",
  pi: "π",
  sigma: "σ",
  Sigma: "Σ",
  omega: "ω",
  quad: " ",
  qquad: "  ",
};

const SUPERSCRIPT: Record<string, string> = {
  "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵",
  "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "+": "⁺", "-": "⁻", n: "ⁿ", i: "ⁱ",
};
const SUBSCRIPT: Record<string, string> = {
  "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅",
  "6": "₆", "7": "₇", "8": "₈", "9": "₉", "+": "₊", "-": "₋",
};

function mapScript(body: string, table: Record<string, string>): string | null {
  let out = "";
  for (const ch of body) {
    const m = table[ch];
    if (!m) return null;
    out += m;
  }
  return out;
}

function needsParens(s: string) {
  return /[\s+\-×÷·=<>]/.test(s.trim());
}

function convertMath(src: string): string {
  let s = src;

  // {,} pemisah desimal ala TeX — ubah dulu sebelum \frac agar tidak memutus kurung kurawal
  s = s.replace(/\{,\}/g, ",");

  // \text{...}, \mathrm{...}, \textbf{...} -> isi
  s = s.replace(/\\(?:text|mathrm|textbf|mathbf|textit|mathit|operatorname)\s*\{([^{}]*)\}/g, "$1");

  // \frac{a}{b} (diulang agar nested sederhana ikut terbaca)
  for (let i = 0; i < 3; i++) {
    s = s.replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, (_m, a: string, b: string) => {
      const na = needsParens(a) ? `(${a.trim()})` : a.trim();
      const nb = needsParens(b) ? `(${b.trim()})` : b.trim();
      return `${na}/${nb}`;
    });
  }

  // \sqrt{x}
  s = s.replace(/\\sqrt\s*\{([^{}]*)\}/g, (_m, a: string) => (needsParens(a) ? `√(${a})` : `√${a}`));

  // spasi TeX
  s = s.replace(/\\[,;:! ]/g, " ");

  // \left \right \big dsb. (pakai negative lookahead agar tidak memotong \rightarrow / \leftarrow)
  s = s.replace(/\\(?:left|right|big|Big|bigg|Bigg)(?![a-zA-Z])\s*/g, "");

  // simbol khusus yang di-escape
  s = s.replace(/\\%/g, "%").replace(/\\&/g, "&").replace(/\\#/g, "#").replace(/\\_/g, "_");
  s = s.replace(/\\([{}])/g, "$1");

  // pangkat ^{...} atau ^x
  s = s.replace(/\^\{([^{}]*)\}/g, (_m, body: string) => mapScript(body, SUPERSCRIPT) ?? `^(${body})`);
  s = s.replace(/\^([0-9nix+\-])/g, (_m, body: string) => mapScript(body, SUPERSCRIPT) ?? `^${body}`);

  // indeks _{...} atau _x
  s = s.replace(/_\{([^{}]*)\}/g, (_m, body: string) => mapScript(body, SUBSCRIPT) ?? `(${body})`);
  s = s.replace(/_([0-9])/g, (_m, body: string) => SUBSCRIPT[body] ?? body);

  // perintah dikenal -> simbol
  s = s.replace(/\\([a-zA-Z]+)/g, (_m, name: string) => COMMANDS[name] ?? name);

  // kurung kurawal sisa dari grouping TeX
  s = s.replace(/[{}]/g, "");

  return s;
}

export function texToUnicode(input: string): string {
  if (!input || (!input.includes("$") && !input.includes("\\"))) return input;

  // 1) Segmen matematika $$...$$ dan $...$
  let out = input.replace(/\$\$([^$]+)\$\$/g, (_m, inner: string) => convertMath(inner));
  out = out.replace(/\$([^$]+)\$/g, (_m, inner: string) => convertMath(inner));

  // 2) Perintah TeX yang tertinggal di luar $...$
  if (out.includes("\\")) out = convertMath(out);

  // 3) Tanda $ yatim
  out = out.replace(/\$/g, "");

  return out;
}

/** Salinan dalam (deep clone) dengan semua string melewati texToUnicode. */
export function deepCleanStrings<T>(value: T): T {
  if (typeof value === "string") return texToUnicode(value) as unknown as T;
  if (Array.isArray(value)) return value.map((v) => deepCleanStrings(v)) as unknown as T;
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = deepCleanStrings(v);
    }
    return out as T;
  }
  return value;
}

/** Pola notasi mentah yang tidak boleh terlihat pengguna. */
export const RAW_TEX_PATTERN = /\$|\\[a-zA-Z]+|\^\{|_\{/;
