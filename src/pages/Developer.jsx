import React from 'react';
import { 
  Code2, 
  Terminal, 
  Sparkles, 
  Globe, 
  Mail, 
  Layers, 
  Cpu, 
  Heart, 
  BookOpen,
  CheckCircle2
} from 'lucide-react';
import MathCard from '../components/MathCard';

export default function Developer() {
  const techSkills = [
    { name: 'React.js 19', level: 'Mahir', desc: 'Component architecture, Hooks, State' },
    { name: 'JavaScript (ES6+)', level: 'Mahir', desc: 'Algoritma, safe parser, closures' },
    { name: 'Vite 8', level: 'Mahir', desc: 'Build tool, fast HMR bundler' },
    { name: 'KaTeX & LaTeX', level: 'Menengah', desc: 'Typografi matematika & render formula' },
    { name: 'CSS3 & Glassmorphism', level: 'Mahir', desc: 'Design system kustom, animasi UI' },
    { name: 'Canvas & SVG Math', level: 'Menengah', desc: 'Plotting koordinat & kurva interaktif' },
    { name: 'Git & GitHub', level: 'Menengah', desc: 'Version control & collaboration' },
    { name: 'UI / UX Design', level: 'Menengah', desc: 'Figma, user experience, accessibility' }
  ];

  return (
    <div className="container animate-fade-in" style={{ maxWidth: '960px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.75rem' }}>
          <span className="badge badge-primary">
            <Code2 size={14} /> SMK Developer Profile
          </span>
        </div>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Profil Pengembang</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto' }}>
          Mengenal sosok di balik perancangan dan pengembangan platform interaktif MathLab.
        </p>
      </div>

      {/* Main Profile Card */}
      <MathCard style={{ marginBottom: '2.5rem', border: '1px solid var(--border-glow)', padding: '2.5rem' }}>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
          {/* Avatar / Profile Graphic */}
          <div style={{ position: 'relative' }}>
            <div style={{
              width: '130px',
              height: '130px',
              borderRadius: '28px',
              background: 'linear-gradient(135deg, #5577FF, #9168F5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-glow), var(--shadow-lg)',
              color: '#FFFFFF'
            }}>
              <Terminal size={64} />
            </div>
            <div style={{
              position: 'absolute',
              bottom: '-8px',
              right: '-8px',
              padding: '0.4rem',
              borderRadius: '50%',
              background: 'var(--bg-primary)',
              border: '2px solid var(--color-mint)',
              color: 'var(--color-mint)'
            }}>
              <Sparkles size={16} />
            </div>
          </div>

          {/* Details */}
          <div style={{ flex: 1, minWidth: '260px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.35rem' }}>
              <h2 style={{ fontSize: '1.85rem', margin: 0 }}>Marsel</h2>
              <span className="badge badge-mint">Siswa SMK RPL</span>
            </div>
            <p style={{ fontSize: '1.05rem', color: 'var(--color-primary)', fontWeight: '600', marginBottom: '0.75rem' }}>
              Kelas XI RPL · Rekayasa Perangkat Lunak
            </p>
            <p style={{ color: 'var(--text-main)', fontSize: '0.95rem', lineHeight: '1.6', margin: 0 }}>
              Siswa jurusan Rekayasa Perangkat Lunak (SMK) dengan ketertarikan tinggi pada pengembangan aplikasi web modern, komputasi visual, serta pengalaman antarmuka (UI/UX) yang intuitif dan interaktif.
            </p>
          </div>
        </div>

        {/* Motivation & Mission */}
        <div style={{ marginTop: '2rem', paddingTop: '1.75rem', borderTop: '1px solid var(--border-color)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: 'var(--color-primary)' }}>
            <BookOpen size={18} /> Tujuan Pembuatan MathLab
          </h4>
          <p style={{ color: 'var(--text-main)', fontSize: '0.92rem', lineHeight: '1.7', margin: 0 }}>
            Proyek MathLab dikembangkan sebagai wujud integrasi antara kompetensi matematika terapan dengan keterampilan rekayasa perangkat lunak. Seringkali siswa merasa matematika adalah pelajaran yang abstrak dan kaku. Melalui MathLab, konsep-konsep aljabar seperti kemiringan gradien, pergeseran parabola, fungsi invers, hingga pemecahan masalah optimasi ekonomi disajikan secara visual, langsung dapat digerakkan, dan memberi pembuktian bertahap.
          </p>
        </div>
      </MathCard>

      {/* Tech Stack Skills */}
      <section style={{ marginBottom: '2.5rem' }}>
        <h3 style={{ fontSize: '1.4rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Cpu size={20} color="var(--color-accent)" /> Keahlian Teknologi
        </h3>

        <div className="grid-2">
          {techSkills.map((tech, idx) => (
            <MathCard key={idx} style={{ padding: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                <strong style={{ fontSize: '1rem', color: 'var(--text-bright)' }}>{tech.name}</strong>
                <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>{tech.level}</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
                {tech.desc}
              </p>
            </MathCard>
          ))}
        </div>
      </section>

      {/* Contact & Social Links */}
      <MathCard style={{ marginBottom: '3rem', textAlign: 'center', padding: '2rem' }}>
        <h3 style={{ marginBottom: '0.5rem' }}>Terhubung dengan Pengembang</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          Silakan kunjungi repositori kode atau media sosial untuk kolaborasi dan feedback pengembangan MathLab.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
            </svg> GitHub Profile
          </a>
          <a
            href="https://portfolio.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <Globe size={18} /> Web Portofolio
          </a>
          <a
            href="mailto:marsel.rpl@example.com"
            className="btn btn-outline"
          >
            <Mail size={18} /> Hubungi via Email
          </a>
        </div>
      </MathCard>
    </div>
  );
}
