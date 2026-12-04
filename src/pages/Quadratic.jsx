import React, { useState } from 'react';
import { Activity, BookOpen, Layers, CheckCircle } from 'lucide-react';
import MathCard from '../components/MathCard';
import MathRenderer from '../components/MathRenderer';
import InteractiveGraph from '../components/InteractiveGraph';
import GeoGebraEmbed from '../components/GeoGebraEmbed';
import QuizSection from '../components/QuizSection';
import { QUADRATIC_LESSON } from '../data/lessons';
import { QUIZZES } from '../data/questions';

export default function Quadratic({ onProgressChange }) {
  return (
    <div className="container animate-fade-in">
      {/* Header */}
      <div style={{ marginBottom: '2.5rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.75rem' }}>
          <span className="badge badge-accent">Modul 2</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Kurva Non-Linear</span>
        </div>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{QUADRATIC_LESSON.title}</h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', maxWidth: '800px' }}>
          {QUADRATIC_LESSON.heroDesc}
        </p>
      </div>

      {/* Interactive Graph Section */}
      <InteractiveGraph
        type="quadratic"
        initialA={1}
        initialB={-4}
        initialC={-5}
        title="Simulasi Interaktif Kurva Parabola: Koefisien a, b, c & Diskriminan"
      />

      {/* Lesson Content Sections */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '3rem' }}>
        {QUADRATIC_LESSON.sections.map((section) => (
          <MathCard key={section.id}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--color-accent)' }}>{section.title}</h3>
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
              <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(255, 255, 255, 0.03)', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--color-accent)' }}>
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
            <span className="badge badge-primary">Pembahasan Lengkap</span>
          </div>
          <h3 style={{ marginBottom: '0.75rem' }}>{QUADRATIC_LESSON.example.title}</h3>
          <p style={{ fontSize: '1rem', fontWeight: '500', color: 'var(--text-bright)', marginBottom: '1.5rem', padding: '0.75rem 1rem', background: 'rgba(85, 119, 255, 0.1)', borderRadius: 'var(--radius-md)' }}>
            {QUADRATIC_LESSON.example.question}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {QUADRATIC_LESSON.example.steps.map((st, idx) => (
              <div key={idx} style={{ padding: '1.2rem', borderRadius: 'var(--radius-md)', background: 'var(--bg-glass)', border: '1px solid var(--border-color)' }}>
                <div style={{ fontWeight: '600', color: 'var(--color-accent)', fontSize: '0.95rem', marginBottom: '0.4rem' }}>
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

      {/* GeoGebra Embed */}
      <GeoGebraEmbed
        title="GeoGebra Fungsi Kuadrat f(x) = x^2 - 4x - 5"
        command="f(x) = x^2 - 4*x - 5"
      />

      {/* Practice Quiz */}
      <QuizSection
        moduleId="quadratic"
        questions={QUIZZES.quadratic}
        onComplete={() => {
          if (onProgressChange) onProgressChange();
        }}
      />
    </div>
  );
}
