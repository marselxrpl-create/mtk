import React, { useState } from 'react';
import { TrendingUp, Calculator, BookOpen, HelpCircle, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';
import MathCard from '../components/MathCard';
import MathRenderer from '../components/MathRenderer';
import InteractiveGraph from '../components/InteractiveGraph';
import GeoGebraEmbed from '../components/GeoGebraEmbed';
import QuizSection from '../components/QuizSection';
import { LINEAR_LESSON } from '../data/lessons';
import { QUIZZES } from '../data/questions';
import { formatNum } from '../utils/mathCalculator';

export default function Linear({ onProgressChange }) {
  // Two-point line calculator state
  const [x1, setX1] = useState(2);
  const [y1, setY1] = useState(5);
  const [x2, setX2] = useState(4);
  const [y2, setY2] = useState(11);
  const [calcOpen, setCalcOpen] = useState(false);

  // Compute 2-point slope
  const deltaX = x2 - x1;
  const deltaY = y2 - y1;
  const slope = deltaX !== 0 ? deltaY / deltaX : null;
  const intercept = slope !== null ? y1 - slope * x1 : null;

  return (
    <div className="container animate-fade-in">
      {/* Header */}
      <div style={{ marginBottom: '2.5rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.75rem' }}>
          <span className="badge badge-primary">Modul 1</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Aljabar Dasar</span>
        </div>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{LINEAR_LESSON.title}</h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', maxWidth: '800px' }}>
          {LINEAR_LESSON.heroDesc}
        </p>
      </div>

      {/* Interactive Graph Section */}
      <InteractiveGraph
        type="linear"
        initialA={2}
        initialB={-4}
        title="Simulasi Interaktif: Eksplorasi Gradien & Titik Potong Garis"
      />

      {/* Mini Interactive Tool: 2-Point Line Calculator */}
      <MathCard style={{ marginBottom: '2.5rem' }}>
        <div
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
          onClick={() => setCalcOpen(!calcOpen)}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ padding: '0.5rem', borderRadius: 'var(--radius-sm)', background: 'rgba(85, 119, 255, 0.15)', color: 'var(--color-primary)' }}>
              <Calculator size={20} />
            </div>
            <div>
              <h4 style={{ margin: 0 }}>Kalkulator Cepat: Persamaan Garis dari 2 Titik</h4>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Masukkan koordinat dua titik untuk menghitung gradien dan persamaan garis seketika.
              </p>
            </div>
          </div>
          <button className="btn btn-outline btn-sm">
            {calcOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>

        {calcOpen && (
          <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-color)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Titik 1: x₁</label>
                <input type="number" className="form-input" value={x1} onChange={(e) => setX1(parseFloat(e.target.value) || 0)} />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Titik 1: y₁</label>
                <input type="number" className="form-input" value={y1} onChange={(e) => setY1(parseFloat(e.target.value) || 0)} />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Titik 2: x₂</label>
                <input type="number" className="form-input" value={x2} onChange={(e) => setX2(parseFloat(e.target.value) || 0)} />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Titik 2: y₂</label>
                <input type="number" className="form-input" value={y2} onChange={(e) => setY2(parseFloat(e.target.value) || 0)} />
              </div>
            </div>

            {deltaX === 0 ? (
              <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-sm)', background: 'rgba(239, 68, 68, 0.1)', color: '#EF4444', fontSize: '0.9rem' }}>
                Garis vertikal: x₁ = x₂ ({x1}). Gradien tidak terdefinisi (garis sejajar sumbu Y). Persamaan: x = {x1}.
              </div>
            ) : (
              <div className="math-display-box" style={{ textAlign: 'left' }}>
                <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem' }}>
                  <strong>Gradien (m):</strong>
                </p>
                <MathRenderer latex={`m = \\frac{${y2} - (${y1})}{${x2} - (${x1})} = \\frac{${deltaY}}{${deltaX}} = ${formatNum(slope)}`} block />
                <p style={{ margin: '0.75rem 0 0.5rem 0', fontSize: '0.9rem' }}>
                  <strong>Persamaan Garis:</strong>
                </p>
                <MathRenderer latex={`y - ${y1} = ${formatNum(slope)}(x - ${x1}) \\implies y = ${formatNum(slope)}x ${intercept >= 0 ? '+ ' + formatNum(intercept) : '- ' + formatNum(Math.abs(intercept))}`} block />
              </div>
            )}
          </div>
        )}
      </MathCard>

      {/* Lesson Content Sections */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '3rem' }}>
        {LINEAR_LESSON.sections.map((section) => (
          <MathCard key={section.id}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--color-primary)' }}>{section.title}</h3>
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
              <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(255, 255, 255, 0.03)', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--color-primary)' }}>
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
          <h3 style={{ marginBottom: '0.75rem' }}>{LINEAR_LESSON.example.title}</h3>
          <p style={{ fontSize: '1rem', fontWeight: '500', color: 'var(--text-bright)', marginBottom: '1.5rem', padding: '0.75rem 1rem', background: 'rgba(145, 104, 245, 0.1)', borderRadius: 'var(--radius-md)' }}>
            {LINEAR_LESSON.example.question}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {LINEAR_LESSON.example.steps.map((st, idx) => (
              <div key={idx} style={{ padding: '1.2rem', borderRadius: 'var(--radius-md)', background: 'var(--bg-glass)', border: '1px solid var(--border-color)' }}>
                <div style={{ fontWeight: '600', color: 'var(--color-primary)', fontSize: '0.95rem', marginBottom: '0.4rem' }}>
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

      {/* GeoGebra Embed Component */}
      <GeoGebraEmbed
        title="GeoGebra Fungsi Linear f(x) = 2x - 4"
        command="f(x) = 2*x - 4"
      />

      {/* Practice Quiz */}
      <QuizSection
        moduleId="linear"
        questions={QUIZZES.linear}
        onComplete={() => {
          if (onProgressChange) onProgressChange();
        }}
      />
    </div>
  );
}
