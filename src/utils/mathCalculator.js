/**
 * MathLab Safe Mathematical Parser & Calculator
 * Parses linear expressions (ax + b) and rational functions safely without eval().
 * Computes symbolic compositions (f o g, g o f) and inverses (f^-1, g^-1) with step-by-step derivations.
 */

// Format numbers nicely (e.g., 2 instead of 2.0, formatted fractions or decimals)
export function formatNum(num) {
  if (Number.isInteger(num)) return num.toString();
  // round to 4 decimal places if floating
  const rounded = Math.round(num * 10000) / 10000;
  return rounded.toString();
}

/**
 * Format a linear function {a, b} into KaTeX/LaTeX string
 * e.g., a=2, b=3 -> "2x + 3"
 *       a=-1, b=5 -> "-x + 5"
 *       a=1, b=0 -> "x"
 *       a=0, b=4 -> "4"
 */
export function formatLinearTex(a, b) {
  if (a === 0 && b === 0) return '0';
  if (a === 0) return formatNum(b);

  let aStr = '';
  if (a === 1) aStr = 'x';
  else if (a === -1) aStr = '-x';
  else aStr = `${formatNum(a)}x`;

  if (b === 0) return aStr;
  if (b > 0) return `${aStr} + ${formatNum(b)}`;
  return `${aStr} - ${formatNum(Math.abs(b))}`;
}

/**
 * Safely parse an expression string like "2x + 3", "-x + 5", "3x", "7", "-4x - 8"
 * Returns { a: number, b: number, raw: string, isValid: true } or { isValid: false, error: string }
 */
export function parseLinearExpression(inputStr) {
  if (!inputStr || typeof inputStr !== 'string') {
    return { isValid: false, error: 'Input tidak boleh kosong.' };
  }

  // Clean string: remove spaces, lowercase, replace double signs
  let str = inputStr.toLowerCase().replace(/\s+/g, '');
  str = str.replace(/\+\+/g, '+').replace(/--/g, '+').replace(/\+-|-\+/g, '-');

  if (!str) {
    return { isValid: false, error: 'Ekspresi matematika kosong.' };
  }

  // Regex to match ax + b, ax, or b
  // Handles: optional sign, optional digits, optional 'x', followed by optional sign and digits
  const linearRegex = /^([+-]?\d*(?:\.\d+)?(?:x)?)?([+-]?\d*(?:\.\d+)?)?$/;

  // Split into terms while keeping signs
  const terms = str.match(/[+-]?[^+-]+/g);
  if (!terms) {
    return { isValid: false, error: 'Format penulisan tidak valid.' };
  }

  let a = 0;
  let b = 0;

  for (const term of terms) {
    if (term.includes('x')) {
      // term is coefficient of x
      const coeffPart = term.replace('x', '');
      let coeff = 1;
      if (coeffPart === '' || coeffPart === '+') coeff = 1;
      else if (coeffPart === '-') coeff = -1;
      else {
        const parsed = parseFloat(coeffPart);
        if (isNaN(parsed)) {
          return { isValid: false, error: `Koefisien "${term}" tidak valid.` };
        }
        coeff = parsed;
      }
      a += coeff;
    } else {
      // constant term
      const parsed = parseFloat(term);
      if (isNaN(parsed)) {
        return { isValid: false, error: `Konstanta "${term}" tidak valid.` };
      }
      b += parsed;
    }
  }

  return {
    isValid: true,
    a,
    b,
    raw: inputStr.trim(),
    tex: formatLinearTex(a, b)
  };
}

/**
 * Compute Composition (f o g)(x) and detailed step-by-step solution
 */
export function computeComposition(fParsed, gParsed, evaluateX = null) {
  if (!fParsed.isValid || !gParsed.isValid) {
    return { error: 'Fungsi f(x) atau g(x) tidak valid.' };
  }

  const { a: af, b: bf } = fParsed;
  const { a: ag, b: bg } = gParsed;

  // (f o g)(x) = f(g(x)) = af * (ag * x + bg) + bf = (af * ag)x + (af * bg + bf)
  const aRes = af * ag;
  const bRes = af * bg + bf;
  const resultTex = formatLinearTex(aRes, bRes);

  const steps = [];
  steps.push({
    title: 'Definisi Komposisi',
    latex: `(f \\circ g)(x) = f(g(x))`
  });

  steps.push({
    title: 'Substitusi Fungsi g(x) ke dalam f(x)',
    latex: `(f \\circ g)(x) = f\\left(${gParsed.tex}\\right)`
  });

  // Substitution into f
  const fSubst = af === 1
    ? `(${gParsed.tex}) ${bf >= 0 ? '+ ' + formatNum(bf) : '- ' + formatNum(Math.abs(bf))}`
    : af === -1
    ? `-\\left(${gParsed.tex}\\right) ${bf >= 0 ? '+ ' + formatNum(bf) : '- ' + formatNum(Math.abs(bf))}`
    : `${formatNum(af)}\\left(${gParsed.tex}\\right) ${bf >= 0 ? '+ ' + formatNum(bf) : '- ' + formatNum(Math.abs(bf))}`;

  steps.push({
    title: 'Terapkan ke Aturan Fungsi f(x)',
    latex: `(f \\circ g)(x) = ${fSubst}`
  });

  // Distributive expansion
  if (af !== 1 && af !== 0) {
    const distributedConst = af * bg;
    const distStr = `${formatNum(af * ag)}x ${distributedConst >= 0 ? '+ ' + formatNum(distributedConst) : '- ' + formatNum(Math.abs(distributedConst))} ${bf >= 0 ? '+ ' + formatNum(bf) : '- ' + formatNum(Math.abs(bf))}`;
    steps.push({
      title: 'Distribusi / Perkalian Suku',
      latex: `(f \\circ g)(x) = ${distStr}`
    });
  }

  steps.push({
    title: 'Hasil Akhir Penyederhanaan',
    latex: `(f \\circ g)(x) = ${resultTex}`
  });

  let evalResult = null;
  if (evaluateX !== null && !isNaN(evaluateX)) {
    const val = aRes * evaluateX + bRes;
    evalResult = {
      x: evaluateX,
      value: val,
      stepLatex: `(f \\circ g)(${formatNum(evaluateX)}) = ${aRes !== 0 ? `${formatNum(aRes)}(${formatNum(evaluateX)}) ${bRes >= 0 ? '+ ' + formatNum(bRes) : '- ' + formatNum(Math.abs(bRes))}` : formatNum(bRes)} = ${formatNum(val)}`
    };
  }

  return {
    formulaTex: resultTex,
    a: aRes,
    b: bRes,
    steps,
    evalResult
  };
}

/**
 * Compute Inverse f^-1(x) and step-by-step solution
 */
export function computeInverse(fParsed, funcName = 'f') {
  if (!fParsed.isValid) {
    return { error: `Fungsi ${funcName}(x) tidak valid.` };
  }

  const { a, b } = fParsed;

  if (a === 0) {
    return {
      isValid: false,
      error: `Fungsi ${funcName}(x) = ${formatNum(b)} adalah fungsi konstan (garis horizontal). Karena bukan fungsi bijektif (satu-satu), fungsi ini TIDAK memiliki invers.`
    };
  }

  // y = ax + b
  // y - b = ax
  // x = (y - b) / a
  // x = (1/a)y - (b/a)
  // f^-1(x) = (x - b) / a
  const steps = [];

  steps.push({
    title: 'Ubah Notasi ke Bentuk Persamaan y',
    latex: `y = ${fParsed.tex}`
  });

  const bMoved = b === 0 ? `y` : (b > 0 ? `y - ${formatNum(b)}` : `y + ${formatNum(Math.abs(b))}`);
  steps.push({
    title: 'Pindahkan Konstanta ke Ruas Kiri',
    latex: `${bMoved} = ${a === 1 ? 'x' : (a === -1 ? '-x' : `${formatNum(a)}x`)}`
  });

  let invTex = '';
  if (a === 1) {
    invTex = b === 0 ? 'x' : (b > 0 ? `x - ${formatNum(b)}` : `x + ${formatNum(Math.abs(b))}`);
    steps.push({
      title: 'Nyatakan x dalam y',
      latex: `x = ${bMoved.replace('y', 'x')}`
    });
  } else if (a === -1) {
    const invB = -b;
    invTex = invB === 0 ? '-x' : (invB > 0 ? `-x + ${formatNum(invB)}` : `-x - ${formatNum(Math.abs(invB))}`);
    steps.push({
      title: 'Bagi Kedua Ruas dengan -1',
      latex: `x = ${invTex.replace(/x/g, 'y')}`
    });
  } else {
    // General fraction: (x - b) / a
    const numerator = b === 0 ? 'x' : (b > 0 ? `x - ${formatNum(b)}` : `x + ${formatNum(Math.abs(b))}`);
    invTex = `\\frac{${numerator}}{${formatNum(a)}}`;
    steps.push({
      title: `Bagi Kedua Ruas dengan ${formatNum(a)}`,
      latex: `x = \\frac{${bMoved}}{${formatNum(a)}}`
    });
  }

  steps.push({
    title: `Ganti x Menjadi ${funcName}^{-1}(x) dan y Menjadi x`,
    latex: `${funcName}^{-1}(x) = ${invTex}`
  });

  return {
    isValid: true,
    formulaTex: invTex,
    steps
  };
}
