import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Code2, BookOpen } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--bg-surface)',
      borderTop: '1px solid var(--border-color)',
      padding: '3rem 0 2rem 0',
      marginTop: 'auto'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '2.5rem',
          marginBottom: '2.5rem'
        }}>
          {/* Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.85rem' }}>
              <div style={{
                width: '30px',
                height: '30px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF'
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 19L9 5l4 14 3-7h4"/>
                </svg>
              </div>
              <span style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--text-bright)' }}>
                Math<span style={{ color: 'var(--color-primary)' }}>Lab</span>
              </span>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
              Platform pembelajaran matematika interaktif berbasis visual, simulasi kurva real-time, dan kalkulator aljabar bertahap untuk siswa SMA/SMK.
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', flexWrap: 'wrap' }}>
              <span className="badge badge-primary">React 19</span>
              <span className="badge badge-accent">Vite</span>
              <span className="badge badge-mint">KaTeX</span>
            </div>
          </div>

          {/* Materi Pembelajaran */}
          <div>
            <h4 style={{ fontSize: '0.95rem', marginBottom: '1rem', color: 'var(--text-bright)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Modul Pembelajaran
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.88rem' }}>
              <li>
                <Link to="/linear" style={{ color: 'var(--text-muted)' }}>Fungsi Linear & Gradien</Link>
              </li>
              <li>
                <Link to="/quadratic" style={{ color: 'var(--text-muted)' }}>Fungsi Kuadrat & Parabola</Link>
              </li>
              <li>
                <Link to="/composition-inverse" style={{ color: 'var(--text-muted)' }}>Komposisi & Invers Fungsi</Link>
              </li>
              <li>
                <Link to="/linear-programming" style={{ color: 'var(--text-muted)' }}>Program Linear & DHP</Link>
              </li>
            </ul>
          </div>

          {/* Quick Links & Developer */}
          <div>
            <h4 style={{ fontSize: '0.95rem', marginBottom: '1rem', color: 'var(--text-bright)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Pengembang & Info Proyek
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.88rem' }}>
              <li>
                <Link to="/developer" style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Code2 size={15} /> Marsel — Kelas XI RPL
                </Link>
              </li>
              <li>
                <span style={{ color: 'var(--text-muted)' }}>Jurusan Rekayasa Perangkat Lunak (SMK)</span>
              </li>
              <li>
                <span style={{ color: 'var(--text-muted)' }}>Tugas Proyek Matematika Interaktif</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid var(--border-subtle)',
          paddingTop: '1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.85rem',
          color: 'var(--text-muted)'
        }}>
          <div>
            &copy; {new Date().getFullYear()} MathLab. Dibuat dengan antusiasme belajar matematika & kode.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <span>Dikembangkan oleh <strong>Marsel (XI RPL)</strong></span>
          </div>
        </div>
      </div>
    </footer>
  );
}
