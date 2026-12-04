import React, { useState } from 'react';
import { 
  Shuffle, 
  RotateCcw, 
  Calculator, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import MathCard from '../components/MathCard';
import MathRenderer from '../components/MathRenderer';
import QuizSection from '../components/QuizSection';
import { COMPOSITION_INVERSE_LESSON } from '../data/lessons';
import { QUIZZES } from '../data/questions';
import { 
  parseLinearExpression, 
  computeComposition, 
  computeInverse 
} from '../utils/mathCalculator';

export default function CompositionInverse({ onProgressChange }) {
  // Calculator inputs
  const [fInput, setFInput] = useState('2x + 3');
  const [gInput, setGInput] = useState('4x - 1');
  const [evalX, setEvalX] = useState('2');

  // Active calculation tab
  const [activeTab, setActiveTab] = useState('fog'); // 'fog', 'gof', 'invF', 'invG'

  // Presets
  const presets = [
    { label: 'Contoh 1: 2x + 3 & 4x - 1', f: '2x + 3', g: '4x - 1', x: '2' },
    { label: 'Contoh 2: 3x - 5 & x + 2', f: '3x - 5', g: 'x + 2', x: '3' },
    { label: 'Contoh 3: -x + 4 & 2x', f: '-x + 4', g: '2x', x: '-1' },
    { label: 'Contoh 4: 5x & x - 7', f: '5x', g: 'x - 7', x: '4' }
  ];

  const handleApplyPreset = (p) => {
    setFInput(p.f);
    setGInput(p.g);
    setEvalX(p.x);
  };

  const handleReset = () => {
    setFInput('2x + 3');
    setGInput('4x - 1');
    setEvalX('2');
    setActiveTab('fog');
  };

  // Safe parsing
  const parsedF = parseLinearExpression(fInput);
  const parsedG = parseLinearExpression(gInput);

  const numX = evalX.trim() !== '' ? parseFloat(evalX) : null;

  // Compute compositions & inverses
  const fogResult = parsedF.isValid && parsedG.isValid ? computeComposition(parsedF, parsedG, numX) : null;
  const gofResult = parsedG.isValid && parsedF.isValid ? computeComposition(parsedG, parsedF, numX) : null;
  const invFResult = parsedF.isValid ? computeInverse(parsedF, 'f') : null;
  const invGResult = parsedG.isValid ? computeInverse(parsedG, 'g') : null;

  return (
    <div className="container animate-fade-in">
      {/* Header */}
      <div style={{ marginBottom: '2.5rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.75rem' }}>
          <span className="badge badge-mint">Modul 3</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Analisis Relasi & Fungsi</span>
        </div>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{COMPOSITION_INVERSE_LESSON.title}</h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', maxWidth: '800px' }}>
          {COMPOSITION_INVERSE_LESSON.heroDesc}
        </p>
      </div>

      {/* Interactive Step-by-Step Calculator */}
      <MathCard style={{ marginBottom: '3rem', border: '1px solid var(--border-glow)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ padding: '0.65rem', borderRadius: 'var(--radius-md)', background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))', color: '#FFFFFF' }}>
              <Calculator size={22} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.3rem' }}>Kalkulator Komposisi & Invers Bertahap</h3>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Didukung oleh parser matematika aman. Masukkan bentuk fungsi f(x) dan g(x).
              </p>
            </div>
          </div>

          <button className="btn btn-outline btn-sm" onClick={handleReset}>
            <RotateCcw size={14} /> Reset Kalkulator
          </button>
        </div>

        {/* Quick Presets */}
        <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <Sparkles size={14} color="var(--color-primary)" /> Contoh Cepat:
          </span>
          {presets.map((p, idx) => (
            <button
              key={idx}
              className="btn btn-secondary btn-sm"
              style={{ fontSize: '0.8rem', padding: '0.3rem 0.65rem' }}
              onClick={() => handleApplyPreset(p)}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Inputs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: '600', marginBottom: '0.4rem', color: 'var(--text-bright)' }}>
              Fungsi f(x)
            </label>
            <input
              type="text"
              className="form-input"
              value={fInput}
              onChange={(e) => setFInput(e.target.value)}
              placeholder="Contoh: 2x + 3"
            />
            {parsedF.isValid ? (
              <span style={{ fontSize: '0.78rem', color: 'var(--color-mint)', marginTop: '0.3rem', display: 'inline-block' }}>
                Format valid: f(x) = {parsedF.tex}
              </span>
            ) : (
              <span style={{ fontSize: '0.78rem', color: '#EF4444', marginTop: '0.3rem', display: 'inline-block' }}>
                {parsedF.error}
              </span>
            )}
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: '600', marginBottom: '0.4rem', color: 'var(--text-bright)' }}>
              Fungsi g(x)
            </label>
            <input
              type="text"
              className="form-input"
              value={gInput}
              onChange={(e) => setGInput(e.target.value)}
              placeholder="Contoh: 4x - 1"
            />
            {parsedG.isValid ? (
              <span style={{ fontSize: '0.78rem', color: 'var(--color-mint)', marginTop: '0.3rem', display: 'inline-block' }}>
                Format valid: g(x) = {parsedG.tex}
              </span>
            ) : (
              <span style={{ fontSize: '0.78rem', color: '#EF4444', marginTop: '0.3rem', display: 'inline-block' }}>
                {parsedG.error}
              </span>
            )}
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: '600', marginBottom: '0.4rem', color: 'var(--text-bright)' }}>
              Evaluasi Nilai x (Opsional)
            </label>
            <input
              type="number"
              className="form-input"
              value={evalX}
              onChange={(e) => setEvalX(e.target.value)}
              placeholder="Contoh: 2"
            />
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.3rem', display: 'inline-block' }}>
              Menghitung nilai fungsi pada x = {evalX || '...'}
            </span>
          </div>
        </div>

        {/* Tab Navigation for Results */}
        <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid var(--border-color)', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => setActiveTab('fog')}
            style={{
              padding: '0.6rem 1.1rem',
              borderRadius: 'var(--radius-md) var(--radius-md) 0 0',
              border: 'none',
              background: activeTab === 'fog' ? 'rgba(85, 119, 255, 0.2)' : 'transparent',
              color: activeTab === 'fog' ? 'var(--color-primary)' : 'var(--text-muted)',
              fontWeight: activeTab === 'fog' ? '700' : '500',
              cursor: 'pointer',
              borderBottom: activeTab === 'fog' ? '2px solid var(--color-primary)' : 'none'
            }}
          >
            (f ∘ g)(x)
          </button>
          <button
            onClick={() => setActiveTab('gof')}
            style={{
              padding: '0.6rem 1.1rem',
              borderRadius: 'var(--radius-md) var(--radius-md) 0 0',
              border: 'none',
              background: activeTab === 'gof' ? 'rgba(85, 119, 255, 0.2)' : 'transparent',
              color: activeTab === 'gof' ? 'var(--color-primary)' : 'var(--text-muted)',
              fontWeight: activeTab === 'gof' ? '700' : '500',
              cursor: 'pointer',
              borderBottom: activeTab === 'gof' ? '2px solid var(--color-primary)' : 'none'
            }}
          >
            (g ∘ f)(x)
          </button>
          <button
            onClick={() => setActiveTab('invF')}
            style={{
              padding: '0.6rem 1.1rem',
              borderRadius: 'var(--radius-md) var(--radius-md) 0 0',
              border: 'none',
              background: activeTab === 'invF' ? 'rgba(145, 104, 245, 0.2)' : 'transparent',
              color: activeTab === 'invF' ? 'var(--color-accent)' : 'var(--text-muted)',
              fontWeight: activeTab === 'invF' ? '700' : '500',
              cursor: 'pointer',
              borderBottom: activeTab === 'invF' ? '2px solid var(--color-accent)' : 'none'
            }}
          >
            Invers f⁻¹(x)
          </button>
          <button
            onClick={() => setActiveTab('invG')}
            style={{
              padding: '0.6rem 1.1rem',
              borderRadius: 'var(--radius-md) var(--radius-md) 0 0',
              border: 'none',
              background: activeTab === 'invG' ? 'rgba(145, 104, 245, 0.2)' : 'transparent',
              color: activeTab === 'invG' ? 'var(--color-accent)' : 'var(--text-muted)',
              fontWeight: activeTab === 'invG' ? '700' : '500',
              cursor: 'pointer',
              borderBottom: activeTab === 'invG' ? '2px solid var(--color-accent)' : 'none'
            }}
          >
            Invers g⁻¹(x)
          </button>
        </div>

        {/* Tab Contents: Step-by-Step Derivation */}
        <div style={{ minHeight: '180px' }}>
          {activeTab === 'fog' && (
            fogResult ? (
              <div>
                <div className="math-display-box" style={{ background: 'rgba(85, 119, 255, 0.1)', border: '1px solid rgba(85, 119, 255, 0.3)' }}>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Hasil Komposisi (f ∘ g)(x):</div>
                  <MathRenderer latex={`(f \\circ g)(x) = ${fogResult.formulaTex}`} block />
                  {fogResult.evalResult && (
                    <div style={{ marginTop: '0.75rem', paddingTop: '0.5rem', borderTop: '1px dashed var(--border-color)' }}>
                      <MathRenderer latex={fogResult.evalResult.stepLatex} block />
                    </div>
                  )}
                </div>

                <h4 style={{ margin: '1.25rem 0 0.75rem 0', fontSize: '1rem', color: 'var(--text-bright)' }}>
                  Langkah-Langkah Penjabaran:
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {fogResult.steps.map((st, idx) => (
                    <div key={idx} style={{ padding: '0.85rem 1.25rem', borderRadius: 'var(--radius-md)', background: 'var(--bg-glass)', border: '1px solid var(--border-color)' }}>
                      <div style={{ fontSize: '0.82rem', fontWeight: '600', color: 'var(--color-primary)', marginBottom: '0.3rem' }}>
                        {idx + 1}. {st.title}
                      </div>
                      <MathRenderer latex={st.latex} block />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p style={{ color: '#EF4444' }}>Pastikan kedua fungsi f(x) dan g(x) terisi dengan format linear yang benar.</p>
            )
          )}

          {activeTab === 'gof' && (
            gofResult ? (
              <div>
                <div className="math-display-box" style={{ background: 'rgba(85, 119, 255, 0.1)', border: '1px solid rgba(85, 119, 255, 0.3)' }}>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Hasil Komposisi (g ∘ f)(x):</div>
                  <MathRenderer latex={`(g \\circ f)(x) = ${gofResult.formulaTex}`} block />
                  {gofResult.evalResult && (
                    <div style={{ marginTop: '0.75rem', paddingTop: '0.5rem', borderTop: '1px dashed var(--border-color)' }}>
                      <MathRenderer latex={gofResult.evalResult.stepLatex} block />
                    </div>
                  )}
                </div>

                <h4 style={{ margin: '1.25rem 0 0.75rem 0', fontSize: '1rem', color: 'var(--text-bright)' }}>
                  Langkah-Langkah Penjabaran:
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {gofResult.steps.map((st, idx) => (
                    <div key={idx} style={{ padding: '0.85rem 1.25rem', borderRadius: 'var(--radius-md)', background: 'var(--bg-glass)', border: '1px solid var(--border-color)' }}>
                      <div style={{ fontSize: '0.82rem', fontWeight: '600', color: 'var(--color-primary)', marginBottom: '0.3rem' }}>
                        {idx + 1}. {st.title}
                      </div>
                      <MathRenderer latex={st.latex} block />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p style={{ color: '#EF4444' }}>Pastikan kedua fungsi f(x) dan g(x) terisi dengan format linear yang benar.</p>
            )
          )}

          {activeTab === 'invF' && (
            invFResult ? (
              invFResult.isValid ? (
                <div>
                  <div className="math-display-box" style={{ background: 'rgba(145, 104, 245, 0.1)', border: '1px solid rgba(145, 104, 245, 0.3)' }}>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Rumus Fungsi Invers f⁻¹(x):</div>
                    <MathRenderer latex={`f^{-1}(x) = ${invFResult.formulaTex}`} block />
                  </div>

                  <h4 style={{ margin: '1.25rem 0 0.75rem 0', fontSize: '1rem', color: 'var(--text-bright)' }}>
                    Langkah-Langkah Menentukan Invers:
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {invFResult.steps.map((st, idx) => (
                      <div key={idx} style={{ padding: '0.85rem 1.25rem', borderRadius: 'var(--radius-md)', background: 'var(--bg-glass)', border: '1px solid var(--border-color)' }}>
                        <div style={{ fontSize: '0.82rem', fontWeight: '600', color: 'var(--color-accent)', marginBottom: '0.3rem' }}>
                          {idx + 1}. {st.title}
                        </div>
                        <MathRenderer latex={st.latex} block />
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: 'var(--radius-md)', color: '#EF4444' }}>
                  {invFResult.error}
                </div>
              )
            ) : (
              <p style={{ color: '#EF4444' }}>Fungsi f(x) tidak valid.</p>
            )
          )}

          {activeTab === 'invG' && (
            invGResult ? (
              invGResult.isValid ? (
                <div>
                  <div className="math-display-box" style={{ background: 'rgba(145, 104, 245, 0.1)', border: '1px solid rgba(145, 104, 245, 0.3)' }}>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Rumus Fungsi Invers g⁻¹(x):</div>
                    <MathRenderer latex={`g^{-1}(x) = ${invGResult.formulaTex}`} block />
                  </div>

                  <h4 style={{ margin: '1.25rem 0 0.75rem 0', fontSize: '1rem', color: 'var(--text-bright)' }}>
                    Langkah-Langkah Menentukan Invers:
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {invGResult.steps.map((st, idx) => (
                      <div key={idx} style={{ padding: '0.85rem 1.25rem', borderRadius: 'var(--radius-md)', background: 'var(--bg-glass)', border: '1px solid var(--border-color)' }}>
                        <div style={{ fontSize: '0.82rem', fontWeight: '600', color: 'var(--color-accent)', marginBottom: '0.3rem' }}>
                          {idx + 1}. {st.title}
                        </div>
                        <MathRenderer latex={st.latex} block />
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: 'var(--radius-md)', color: '#EF4444' }}>
                  {invGResult.error}
                </div>
              )
            ) : (
              <p style={{ color: '#EF4444' }}>Fungsi g(x) tidak valid.</p>
            )
          )}
        </div>
      </MathCard>

      {/* Lesson Content Sections */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '3rem' }}>
        {COMPOSITION_INVERSE_LESSON.sections.map((section) => (
          <MathCard key={section.id}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--color-mint)' }}>{section.title}</h3>
            <p style={{ lineHeight: '1.7', marginBottom: '1.25rem' }}>{section.content}</p>

            {section.formulas && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', margin: '1rem 0' }}>
                {section.formulas.map((form, idx) => (
                  <div key={idx} className="math-display-box" style={{ margin: 0 }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>{form.label}</div>
                    <MathRenderer latex={form.latex} block />
                  </div>
                ))}
              </div>
            )}

            {section.notes && (
              <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(255, 255, 255, 0.03)', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--color-mint)' }}>
                <ul style={{ paddingLeft: '1.25rem', margin: 0, fontSize: '0.9rem', color: 'var(--text-main)', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {section.notes.map((note, idx) => (
                    <li key={idx}>{note}</li>
                  ))}
                </ul>
              </div>
            )}
          </MathCard>
        ))}

        {/* Step-by-Step Example */}
        <MathCard>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <span className="badge badge-accent">Pembahasan Bertahap</span>
          </div>
          <h3 style={{ marginBottom: '0.75rem' }}>{COMPOSITION_INVERSE_LESSON.example.title}</h3>
          <p style={{ fontSize: '1rem', fontWeight: '500', color: 'var(--text-bright)', marginBottom: '1.5rem', padding: '0.75rem 1rem', background: 'rgba(72, 217, 176, 0.1)', borderRadius: 'var(--radius-md)' }}>
            {COMPOSITION_INVERSE_LESSON.example.question}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {COMPOSITION_INVERSE_LESSON.example.steps.map((st, idx) => (
              <div key={idx} style={{ padding: '1.2rem', borderRadius: 'var(--radius-md)', background: 'var(--bg-glass)', border: '1px solid var(--border-color)' }}>
                <div style={{ fontWeight: '600', color: 'var(--color-mint)', fontSize: '0.95rem', marginBottom: '0.4rem' }}>
                  {st.step}
                </div>
                <div style={{ margin: '0.6rem 0' }}>
                  <MathRenderer latex={st.latex} block />
                </div>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>{st.desc}</p>
              </div>
            ))}
          </div>
        </MathCard>
      </div>

      {/* Practice Quiz */}
      <QuizSection
        moduleId="composition-inverse"
        questions={QUIZZES['composition-inverse']}
        onComplete={() => {
          if (onProgressChange) onProgressChange();
        }}
      />
    </div>
  );
}
