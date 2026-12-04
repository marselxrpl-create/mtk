import React from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Activity, 
  Shuffle, 
  Target, 
  ArrowRight, 
  Compass, 
  Layers, 
  Sparkles, 
  CheckCircle, 
  RotateCcw,
  BookOpen,
  Award
} from 'lucide-react';
import MathCard from '../components/MathCard';
import { MODULES_INFO } from '../data/lessons';
import { resetAllProgress } from '../utils/storage';

export default function Home({ progress, onProgressChange }) {
  const completedCount = progress?.completed?.length || 0;
  const totalModules = MODULES_INFO.length;
  const progressPercent = Math.round((completedCount / totalModules) * 100);

  const handleReset = () => {
    if (window.confirm('Apakah Anda yakin ingin mengatur ulang semua progres belajar dan riwayat kuis?')) {
      const reset = resetAllProgress();
      if (onProgressChange) onProgressChange(reset);
    }
  };

  const getModuleIcon = (id) => {
    switch (id) {
      case 'linear': return <TrendingUp size={24} color="#5577FF" />;
      case 'quadratic': return <Activity size={24} color="#9168F5" />;
      case 'composition-inverse': return <Shuffle size={24} color="#48D9B0" />;
      case 'linear-programming': return <Target size={24} color="#F59E0B" />;
      default: return <BookOpen size={24} color="#5577FF" />;
    }
  };

  return (
    <div className="container animate-fade-in">
      {/* Hero Section */}
      <section style={{
        textAlign: 'center',
        padding: '3rem 1rem 4rem 1rem',
        maxWidth: '850px',
        margin: '0 auto'
      }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <span className="badge badge-primary">
            <Sparkles size={13} /> MathLab v2.0 · Platform Belajar Matematika SMK/SMA
          </span>
        </div>

        <h1 style={{
          fontSize: 'clamp(2.4rem, 5vw, 3.6rem)',
          fontWeight: '800',
          lineHeight: '1.15',
          letterSpacing: '-0.03em',
          marginBottom: '1.25rem',
          background: 'linear-gradient(135deg, var(--text-bright) 40%, var(--color-primary) 80%, var(--color-accent) 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Understand Math.<br />See the Patterns.
        </h1>

        <p style={{
          fontSize: 'clamp(1.05rem, 2vw, 1.25rem)',
          color: 'var(--text-muted)',
          lineHeight: '1.6',
          marginBottom: '2.25rem'
        }}>
          Bukan sekadar rumus hafalan. Jelajahi konsep matematika SMA/SMK melalui visualisasi kurva real-time, kalkulator aljabar bertahap, dan simulasi kasus dunia nyata.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/linear" className="btn btn-primary" style={{ padding: '0.85rem 1.8rem', fontSize: '1.05rem' }}>
            Mulai Belajar <ArrowRight size={18} />
          </Link>
          <a href="#modul-materi" className="btn btn-secondary" style={{ padding: '0.85rem 1.6rem', fontSize: '1.05rem' }}>
            Jelajahi Materi
          </a>
        </div>
      </section>

      {/* Learning Progress Summary Widget */}
      <section style={{ marginBottom: '3.5rem' }}>
        <MathCard hoverEffect={false} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                padding: '0.65rem',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(72, 217, 176, 0.15)',
                color: 'var(--color-mint)'
              }}>
                <Award size={24} />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.2rem' }}>Ringkasan Progres Belajar Anda</h3>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Data tersimpan secara otomatis di peramban Anda (localStorage).
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span className="badge badge-mint" style={{ fontSize: '0.85rem', padding: '0.4rem 0.8rem' }}>
                {completedCount} dari {totalModules} Modul Tuntas ({progressPercent}%)
              </span>
              {completedCount > 0 && (
                <button
                  onClick={handleReset}
                  className="btn btn-outline btn-sm"
                  title="Atur Ulang Progres"
                  style={{ fontSize: '0.8rem' }}
                >
                  <RotateCcw size={14} /> Reset
                </button>
              )}
            </div>
          </div>

          <div className="progress-bar-bg" style={{ height: '10px' }}>
            <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
          </div>

          <div style={{ marginTop: '1.25rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {MODULES_INFO.map((mod) => {
              const isCompleted = progress?.completed?.includes(mod.id);
              const quizScore = progress?.quizScores?.[mod.id];
              return (
                <div key={mod.id} style={{
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  background: isCompleted ? 'rgba(72, 217, 176, 0.08)' : 'rgba(255, 255, 255, 0.03)',
                  border: `1px solid ${isCompleted ? 'rgba(72, 217, 176, 0.3)' : 'var(--border-subtle)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CheckCircle size={16} color={isCompleted ? '#10B981' : 'var(--text-muted)'} />
                    <span style={{ fontSize: '0.88rem', fontWeight: isCompleted ? '600' : '400', color: isCompleted ? 'var(--text-bright)' : 'var(--text-muted)' }}>
                      {mod.title}
                    </span>
                  </div>
                  {quizScore && (
                    <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--color-mint)' }}>
                      {quizScore.percentage}%
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </MathCard>
      </section>

      {/* Main 4 Modules Grid */}
      <section id="modul-materi" style={{ marginBottom: '4rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Empat Modul Pembelajaran Utama</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
            Dirancang secara terstruktur sesuai kompetensi dasar matematika tingkat SMK/SMA.
          </p>
        </div>

        <div className="grid-2">
          {MODULES_INFO.map((module) => {
            const isCompleted = progress?.completed?.includes(module.id);
            const score = progress?.quizScores?.[module.id];

            return (
              <MathCard key={module.id} style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '14px',
                    background: `${module.color}1A`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {getModuleIcon(module.id)}
                  </div>
                  <span className="badge badge-primary" style={{ background: `${module.color}22`, color: module.color, borderColor: `${module.color}44` }}>
                    {module.badge}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.35rem', marginBottom: '0.35rem' }}>{module.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-primary)', fontWeight: '500', marginBottom: '0.75rem' }}>
                  {module.subtitle}
                </p>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6', flex: 1, marginBottom: '1.5rem' }}>
                  {module.desc}
                </p>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
                  <div>
                    {isCompleted ? (
                      <span style={{ fontSize: '0.8rem', color: 'var(--color-mint)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <CheckCircle size={14} /> Selesai {score ? `(${score.percentage}%)` : ''}
                      </span>
                    ) : (
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Belum Dipelajari</span>
                    )}
                  </div>
                  <Link to={module.path} className="btn btn-secondary btn-sm">
                    Buka Modul <ArrowRight size={14} />
                  </Link>
                </div>
              </MathCard>
            );
          })}
        </div>
      </section>

      {/* Why MathLab Features */}
      <section style={{ marginBottom: '4rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Keunggulan MathLab</h2>
          <p style={{ color: 'var(--text-muted)' }}>Pendekatan pembelajaran visual dan komputasi aman untuk siswa RPL.</p>
        </div>

        <div className="grid-3">
          <MathCard>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📈</div>
            <h4 style={{ marginBottom: '0.5rem' }}>Grafik Real-Time & Dinamis</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
              Ubah nilai gradien atau konstanta parabola melalui slider dan saksikan kurva bereaksi secara instan tanpa lag.
            </p>
          </MathCard>

          <MathCard>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🧮</div>
            <h4 style={{ marginBottom: '0.5rem' }}>Kalkulator Aljabar Bertahap</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
              Menampilkan penjabaran simbolik langkah demi langkah untuk komposisi dan invers fungsi dengan parser matematika aman.
            </p>
          </MathCard>

          <MathCard>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🎯</div>
            <h4 style={{ marginBottom: '0.5rem' }}>Simulasi Kasus Nyata</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
              Modul program linear menghadirkan persoalan optimasi produksi nyata lengkap dengan analisis visual DHP 2D dan uji titik pojok.
            </p>
          </MathCard>
        </div>
      </section>
    </div>
  );
}
