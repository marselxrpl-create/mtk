import React, { useState } from 'react';
import { Target, CheckCircle2, AlertCircle, Sparkles, TrendingUp, HelpCircle } from 'lucide-react';
import MathCard from '../components/MathCard';
import MathRenderer from '../components/MathRenderer';
import FeasibleRegionGraph from '../components/FeasibleRegionGraph';
import QuizSection from '../components/QuizSection';
import { LINEAR_PROGRAMMING_LESSON } from '../data/lessons';
import { QUIZZES } from '../data/questions';

export default function LinearProgramming({ onProgressChange }) {
  const [selectedPoint, setSelectedPoint] = useState('B');

  // Custom Point Simulator
  const [customX, setCustomX] = useState(2);
  const [customY, setCustomY] = useState(3);

  // Check custom constraints: 2x + y <= 10, x + 3y <= 15, x >= 0, y >= 0
  const c1Val = 2 * customX + customY;
  const c2Val = customX + 3 * customY;
  const isC1Valid = c1Val <= 10;
  const isC2Valid = c2Val <= 15;
  const isNonNeg = customX >= 0 && customY >= 0;
  const isFeasible = isC1Valid && isC2Valid && isNonNeg;
  const customProfit = 40000 * customX + 50000 * customY;

  const { caseStudy } = LINEAR_PROGRAMMING_LESSON;

  return (
    <div className="container animate-fade-in">
      {/* Header */}
      <div style={{ marginBottom: '2.5rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.75rem' }}>
          <span className="badge badge-amber">Modul 4</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Aplikasi Optimasi Bisnis</span>
        </div>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{LINEAR_PROGRAMMING_LESSON.title}</h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', maxWidth: '800px' }}>
          {LINEAR_PROGRAMMING_LESSON.heroDesc}
        </p>
      </div>

      {/* Case Study Banner & Overview */}
      <MathCard style={{ marginBottom: '2.5rem', border: '1px solid var(--border-glow)' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.75rem' }}>
          <span className="badge badge-mint">
            <Sparkles size={13} /> Studi Kasus Wajib PRD v2.0
          </span>
        </div>
        <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>{caseStudy.title}</h3>
        <p style={{ fontSize: '0.95rem', color: 'var(--text-main)', lineHeight: '1.6', marginBottom: '1.25rem' }}>
          {caseStudy.context}
        </p>

        {/* Constraint Table */}
        <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border-color)', color: 'var(--text-bright)' }}>
                <th style={{ padding: '0.75rem 1rem' }}>Jenis Produk</th>
                <th style={{ padding: '0.75rem 1rem' }}>Bahan Kain (meter)</th>
                <th style={{ padding: '0.75rem 1rem' }}>Waktu Mesin (jam)</th>
                <th style={{ padding: '0.75rem 1rem' }}>Keuntungan (Rp)</th>
              </tr>
            </thead>
            <tbody>
              {caseStudy.table.map((row, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid var(--border-subtle)', background: idx === 2 ? 'rgba(85, 119, 255, 0.08)' : 'transparent', fontWeight: idx === 2 ? '600' : 'normal' }}>
                  <td style={{ padding: '0.75rem 1rem' }}>{row.item}</td>
                  <td style={{ padding: '0.75rem 1rem' }}>{row.bahan}</td>
                  <td style={{ padding: '0.75rem 1rem' }}>{row.waktu}</td>
                  <td style={{ padding: '0.75rem 1rem', color: 'var(--color-mint)' }}>{row.laba}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Model Formulations */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
          <div className="math-display-box" style={{ margin: 0, textAlign: 'left' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Fungsi Tujuan (Objektif Keuntungan):</div>
            <MathRenderer latex={caseStudy.model.objective.latex} block />
          </div>
          <div className="math-display-box" style={{ margin: 0, textAlign: 'left' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Sistem Pertidaksamaan Kendala:</div>
            <MathRenderer latex="2x + y \le 10 \quad \text{dan} \quad x + 3y \le 15" block />
            <MathRenderer latex="x \ge 0, \quad y \ge 0" block />
          </div>
        </div>
      </MathCard>

      {/* 2D Feasible Region Graph Component */}
      <FeasibleRegionGraph
        selectedPoint={selectedPoint}
        onSelectPoint={(pt) => setSelectedPoint(pt)}
      />

      {/* Corner Points Table & Optimal Evaluation */}
      <MathCard style={{ marginBottom: '2.5rem' }}>
        <h3 style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Target size={20} color="var(--color-primary)" />
          Uji Titik Pojok (Metode Simplex Visual)
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
          Substitusikan keempat titik pojok daerah himpunan penyelesaian ke dalam fungsi objektif Z = 40.000x + 50.000y:
        </p>

        <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border-color)', color: 'var(--text-bright)' }}>
                <th style={{ padding: '0.75rem 1rem' }}>Titik Sudut</th>
                <th style={{ padding: '0.75rem 1rem' }}>Koordinat (x, y)</th>
                <th style={{ padding: '0.75rem 1rem' }}>Perhitungan Z(x, y)</th>
                <th style={{ padding: '0.75rem 1rem' }}>Nilai Keuntungan</th>
                <th style={{ padding: '0.75rem 1rem' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {caseStudy.cornerPoints.map((pt) => {
                const isSelected = selectedPoint === pt.name;
                return (
                  <tr
                    key={pt.name}
                    onClick={() => setSelectedPoint(pt.name)}
                    style={{
                      borderBottom: '1px solid var(--border-subtle)',
                      background: pt.isOptimal ? 'rgba(72, 217, 176, 0.12)' : (isSelected ? 'rgba(85, 119, 255, 0.1)' : 'transparent'),
                      cursor: 'pointer'
                    }}
                  >
                    <td style={{ padding: '0.75rem 1rem', fontWeight: 'bold' }}>
                      Titik {pt.name}
                    </td>
                    <td style={{ padding: '0.75rem 1rem' }}>({pt.x}, {pt.y})</td>
                    <td style={{ padding: '0.75rem 1rem' }}>
                      <MathRenderer latex={pt.zLatex} />
                    </td>
                    <td style={{ padding: '0.75rem 1rem', fontWeight: 'bold', color: pt.isOptimal ? 'var(--color-mint)' : 'var(--text-bright)' }}>
                      Rp {pt.value.toLocaleString('id-ID')}
                    </td>
                    <td style={{ padding: '0.75rem 1rem' }}>
                      {pt.isOptimal ? (
                        <span className="badge badge-mint" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                          <CheckCircle2 size={13} /> MAKSIMUM (Optimum)
                        </span>
                      ) : (
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{pt.note}</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Conclusion Box */}
        <div style={{ padding: '1.25rem', borderRadius: 'var(--radius-md)', background: 'linear-gradient(135deg, rgba(72, 217, 176, 0.15), rgba(85, 119, 255, 0.15))', border: '1px solid rgba(72, 217, 176, 0.4)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-mint)', fontWeight: '700', marginBottom: '0.3rem' }}>
            <CheckCircle2 size={18} /> Kesimpulan Akhir Optimasi Usaha
          </div>
          <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-bright)', lineHeight: '1.6' }}>
            {caseStudy.conclusion}
          </p>
        </div>
      </MathCard>

      {/* Interactive Custom Point Tester */}
      <MathCard style={{ marginBottom: '2.5rem' }}>
        <h3 style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sparkles size={20} color="var(--color-primary)" />
          Simulator Interaktif: Uji Titik Produksi Mandiri
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
          Cobalah memasukkan kombinasi jumlah unit Produk A (x) dan Produk B (y) yang Anda inginkan untuk melihat apakah masih dalam batas kapasitas bahan dan waktu:
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
              Jumlah Produk A (x)
            </label>
            <input
              type="number"
              min="0"
              max="15"
              className="form-input"
              value={customX}
              onChange={(e) => setCustomX(parseFloat(e.target.value) || 0)}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
              Jumlah Produk B (y)
            </label>
            <input
              type="number"
              min="0"
              max="15"
              className="form-input"
              value={customY}
              onChange={(e) => setCustomY(parseFloat(e.target.value) || 0)}
            />
          </div>
        </div>

        {/* Validation Results */}
        <div style={{ padding: '1rem', borderRadius: 'var(--radius-md)', background: isFeasible ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', border: `1px solid ${isFeasible ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', color: isFeasible ? '#10B981' : '#EF4444', marginBottom: '0.4rem' }}>
            {isFeasible ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            {isFeasible ? 'Titik Layak (Berada di Dalam DHP)' : 'Titik Tidak Layak (Melanggar Kendala Kapasitas)'}
          </div>
          <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-main)' }}>
            Pemakaian Bahan: 2({customX}) + ({customY}) = <strong>{c1Val} meter</strong> (Maks. 10 meter) {isC1Valid ? '✅' : '❌ Melebihi kapasitas!'} <br />
            Pemakaian Waktu: ({customX}) + 3({customY}) = <strong>{c2Val} jam</strong> (Maks. 15 jam) {isC2Valid ? '✅' : '❌ Melebihi kapasitas!'} <br />
            Keuntungan Total: <strong>Rp {customProfit.toLocaleString('id-ID')}</strong>
          </p>
        </div>
      </MathCard>

      {/* Intersection Step-by-Step Proof */}
      <MathCard style={{ marginBottom: '2.5rem' }}>
        <h3 style={{ marginBottom: '0.75rem', color: 'var(--color-primary)' }}>
          {caseStudy.intersectionProof.title}
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
          Titik B merupakan perpotongan antara garis kendala bahan baku dan garis kendala waktu:
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {caseStudy.intersectionProof.steps.map((st, idx) => (
            <div key={idx} style={{ padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', background: 'var(--bg-glass)', border: '1px solid var(--border-color)', fontSize: '0.9rem' }}>
              <strong>Langkah {idx + 1}:</strong> {st}
            </div>
          ))}
        </div>
      </MathCard>

      {/* Practice Quiz */}
      <QuizSection
        moduleId="linear-programming"
        questions={QUIZZES['linear-programming']}
        onComplete={() => {
          if (onProgressChange) onProgressChange();
        }}
      />
    </div>
  );
}
