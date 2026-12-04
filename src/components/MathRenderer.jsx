import React, { useMemo } from 'react';
import katex from 'katex';

/**
 * MathRenderer: Renders LaTeX formulas using KaTeX with robust fallback
 * @param {string} latex - The LaTeX formula string
 * @param {boolean} block - If true, renders in display mode (centered block)
 * @param {string} className - Optional custom class name
 */
export default function MathRenderer({ latex, block = false, className = '' }) {
  const html = useMemo(() => {
    if (!latex) return '';
    try {
      return katex.renderToString(latex, {
        displayMode: block,
        throwOnError: false,
        output: 'htmlAndMathml'
      });
    } catch (err) {
      console.warn('KaTeX rendering error for:', latex, err);
      return `<span class="katex-error">${latex}</span>`;
    }
  }, [latex, block]);

  if (!latex) return null;

  return (
    <span
      className={`math-renderer ${block ? 'math-block' : 'math-inline'} ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
