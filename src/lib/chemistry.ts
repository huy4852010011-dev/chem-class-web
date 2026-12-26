// Chemical formula & equation utilities with exact rational linear algebra balancing

export function formatFormulaUnicode(formula: string): string {
  const subMap: Record<string, string> = {
    "0": "₀",
    "1": "₁",
    "2": "₂",
    "3": "₃",
    "4": "₄",
    "5": "₅",
    "6": "₆",
    "7": "₇",
    "8": "₈",
    "9": "₉",
  };
  return formula
    .replace(/([A-Za-z\)\]])(\d+)/g, (_, prefix: string, digits: string) => {
      return prefix + digits.split("").map((d) => subMap[d] ?? d).join("");
    })
    .replace(/->|=>/g, " → ");
}

// Parse a single chemical species like Ca(OH)2 or Fe2(SO4)3 into element counts
export function parseSpecies(species: string): Record<string, number> | null {
  const cleaned = species.trim().replace(/\s+/g, "");
  if (!cleaned) return null;

  // Reject invalid characters
  if (!/^[A-Za-z0-9\(\)\[\]]+$/.test(cleaned)) return null;

  const stack: Record<string, number>[] = [{}];
  let i = 0;

  while (i < cleaned.length) {
    const ch = cleaned[i];
    if (ch === "(" || ch === "[") {
      stack.push({});
      i++;
    } else if (ch === ")" || ch === "]") {
      if (stack.length < 2) return null;
      i++;
      let numStr = "";
      while (i < cleaned.length && /\d/.test(cleaned[i])) {
        numStr += cleaned[i++];
      }
      const mult = numStr ? parseInt(numStr, 10) : 1;
      const top = stack.pop()!;
      const parent = stack[stack.length - 1];
      for (const [el, count] of Object.entries(top)) {
        parent[el] = (parent[el] || 0) + count * mult;
      }
    } else if (/[A-Z]/.test(ch)) {
      let el = ch;
      i++;
      while (i < cleaned.length && /[a-z]/.test(cleaned[i])) {
        el += cleaned[i++];
      }
      let numStr = "";
      while (i < cleaned.length && /\d/.test(cleaned[i])) {
        numStr += cleaned[i++];
      }
      const count = numStr ? parseInt(numStr, 10) : 1;
      const current = stack[stack.length - 1];
      current[el] = (current[el] || 0) + count;
    } else {
      return null;
    }
  }

  if (stack.length !== 1) return null;
  const result = stack[0];
  if (Object.keys(result).length === 0) return null;
  return result;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function lcm(a: number, b: number): number {
  return Math.abs(a * b) / gcd(a, b);
}

interface Fraction {
  n: number;
  d: number;
}

function frac(n: number, d = 1): Fraction {
  if (d === 0) throw new Error("Division by zero");
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}

function fAdd(a: Fraction, b: Fraction): Fraction {
  return frac(a.n * b.d + b.n * a.d, a.d * b.d);
}
function fSub(a: Fraction, b: Fraction): Fraction {
  return frac(a.n * b.d - b.n * a.d, a.d * b.d);
}
function fMul(a: Fraction, b: Fraction): Fraction {
  return frac(a.n * b.n, a.d * b.d);
}
function fDiv(a: Fraction, b: Fraction): Fraction {
  return frac(a.n * b.d, a.d * b.n);
}

export interface BalanceResult {
  ok: boolean;
  error?: string;
  balanced?: string;
  reactants?: { formula: string; coeff: number }[];
  products?: { formula: string; coeff: number }[];
  atomAudit?: { element: string; left: number; right: number }[];
  steps?: string[];
}

export function balanceChemicalEquation(input: string): BalanceResult {
  const normalized = input.replace(/→|=>|=/g, "->");
  const sides = normalized.split("->");
  if (sides.length !== 2) {
    return {
      ok: false,
      error: "Phương trình cần có đúng một mũi tên '->' hoặc dấu '=' ngăn cách chất tham gia và sản phẩm.",
    };
  }

  const rawReactants = sides[0]
    .split("+")
    .map((s) => s.trim().replace(/^\d+/, ""))
    .filter(Boolean);
  const rawProducts = sides[1]
    .split("+")
    .map((s) => s.trim().replace(/^\d+/, ""))
    .filter(Boolean);

  if (rawReactants.length === 0 || rawProducts.length === 0) {
    return {
      ok: false,
      error: "Vui lòng nhập đầy đủ cả chất tham gia và sản phẩm.",
    };
  }

  const parsedReactants: Record<string, number>[] = [];
  const parsedProducts: Record<string, number>[] = [];
  const elementsSet = new Set<string>();

  for (const r of rawReactants) {
    const p = parseSpecies(r);
    if (!p) {
      return { ok: false, error: `Công thức hóa học không hợp lệ: "${r}".` };
    }
    parsedReactants.push(p);
    Object.keys(p).forEach((el) => elementsSet.add(el));
  }

  for (const pr of rawProducts) {
    const p = parseSpecies(pr);
    if (!p) {
      return { ok: false, error: `Công thức hóa học không hợp lệ: "${pr}".` };
    }
    parsedProducts.push(p);
    Object.keys(p).forEach((el) => elementsSet.add(el));
  }

  // Verify every element appears on both sides
  const leftEls = new Set(parsedReactants.flatMap((p) => Object.keys(p)));
  const rightEls = new Set(parsedProducts.flatMap((p) => Object.keys(p)));
  for (const el of elementsSet) {
    if (!leftEls.has(el) || !rightEls.has(el)) {
      return {
        ok: false,
        error: `Nguyên tố ${el} không xuất hiện ở cả hai vế. Phương trình không hợp lệ về mặt bảo toàn nguyên tố.`,
      };
    }
  }

  const elements = Array.from(elementsSet);
  const numCols = rawReactants.length + rawProducts.length;
  const numRows = elements.length;

  // Build matrix M * x = 0
  const matrix: Fraction[][] = Array.from({ length: numRows }, (_, r) => {
    const el = elements[r];
    return Array.from({ length: numCols }, (_, c) => {
      if (c < rawReactants.length) {
        return frac(parsedReactants[c][el] || 0);
      }
      return frac(-(parsedProducts[c - rawReactants.length][el] || 0));
    });
  });

  // RREF
  let pivotRow = 0;
  const pivotCols: number[] = [];
  for (let col = 0; col < numCols && pivotRow < numRows; col++) {
    let sel = pivotRow;
    while (sel < numRows && matrix[sel][col].n === 0) sel++;
    if (sel === numRows) continue;
    [matrix[pivotRow], matrix[sel]] = [matrix[sel], matrix[pivotRow]];

    const pivotVal = matrix[pivotRow][col];
    for (let j = col; j < numCols; j++) {
      matrix[pivotRow][j] = fDiv(matrix[pivotRow][j], pivotVal);
    }
    for (let i = 0; i < numRows; i++) {
      if (i !== pivotRow && matrix[i][col].n !== 0) {
        const factor = matrix[i][col];
        for (let j = col; j < numCols; j++) {
          matrix[i][j] = fSub(matrix[i][j], fMul(factor, matrix[pivotRow][j]));
        }
      }
    }
    pivotCols.push(col);
    pivotRow++;
  }

  const freeCols: number[] = [];
  for (let c = 0; c < numCols; c++) {
    if (!pivotCols.includes(c)) freeCols.push(c);
  }

  if (freeCols.length === 0) {
    return {
      ok: false,
      error: "Không tìm thấy bộ hệ số dương nguyên thỏa mãn định luật bảo toàn nguyên tử.",
    };
  }

  // Set last free variable = 1 (if multiple free vars, set all free vars = 1)
  const sol: Fraction[] = Array.from({ length: numCols }, () => frac(0));
  for (const fc of freeCols) {
    sol[fc] = frac(1);
  }

  for (let r = pivotCols.length - 1; r >= 0; r--) {
    const pc = pivotCols[r];
    let sum = frac(0);
    for (let c = pc + 1; c < numCols; c++) {
      sum = fAdd(sum, fMul(matrix[r][c], sol[c]));
    }
    sol[pc] = frac(-sum.n, sum.d);
  }

  // Convert to smallest positive integers
  let commonDen = 1;
  for (const f of sol) {
    commonDen = lcm(commonDen, f.d);
  }
  const intCoeffs = sol.map((f) => (f.n * commonDen) / f.d);
  if (intCoeffs.some((c) => c <= 0 || !Number.isFinite(c))) {
    return {
      ok: false,
      error: "Phương trình không thể cân bằng với hệ số nguyên dương. Hãy kiểm tra lại công thức các chất.",
    };
  }

  let overallGcd = intCoeffs[0];
  for (let i = 1; i < intCoeffs.length; i++) {
    overallGcd = gcd(overallGcd, intCoeffs[i]);
  }
  const finalCoeffs = intCoeffs.map((c) => c / overallGcd);

  const reactants = rawReactants.map((formula, i) => ({
    formula,
    coeff: finalCoeffs[i],
  }));
  const products = rawProducts.map((formula, i) => ({
    formula,
    coeff: finalCoeffs[rawReactants.length + i],
  }));

  const atomAudit = elements.map((el) => {
    const left = reactants.reduce(
      (acc, r, idx) => acc + r.coeff * (parsedReactants[idx][el] || 0),
      0
    );
    const right = products.reduce(
      (acc, p, idx) => acc + p.coeff * (parsedProducts[idx][el] || 0),
      0
    );
    return { element: el, left, right };
  });

  const leftStr = reactants
    .map((r) => `${r.coeff > 1 ? r.coeff : ""}${formatFormulaUnicode(r.formula)}`)
    .join(" + ");
  const rightStr = products
    .map((p) => `${p.coeff > 1 ? p.coeff : ""}${formatFormulaUnicode(p.formula)}`)
    .join(" + ");

  const steps = [
    `Bước 1: Xác định các nguyên tố tham gia phản ứng: ${elements.join(", ")}.`,
    `Bước 2: Thiết lập hệ phương trình bảo toàn số nguyên tử của từng nguyên tố ở hai vế.`,
    `Bước 3: Giải hệ tìm tỷ lệ hệ số tối giản nguyên dương: (${finalCoeffs.join(" : ")}).`,
    `Bước 4: Kiểm tra bảo toàn nguyên tử — ${atomAudit
      .map((a) => `${a.element}: ${a.left} = ${a.right}`)
      .join(", ")}.`,
  ];

  return {
    ok: true,
    balanced: `${leftStr} → ${rightStr}`,
    reactants,
    products,
    atomAudit,
    steps,
  };
}
