import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { 
  Compass, 
  TrendingUp, 
  Activity, 
  Shuffle, 
  Target, 
  User, 
  Sun, 
  Moon, 
  Menu, 
  X,
  Award
} from 'lucide-react';

export default function Navbar({ theme, onToggleTheme, progress }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Beranda', path: '/', icon: Compass },
    { label: 'Fungsi Linear', path: '/linear', icon: TrendingUp },
    { label: 'Fungsi Kuadrat', path: '/quadratic', icon: Activity },
    { label: 'Komposisi & Invers', path: '/composition-inverse', icon: Shuffle },
    { label: 'Program Linear', path: '/linear-programming', icon: Target },
    { label: 'Pengembang', path: '/developer', icon: User },
  ];

  const completedCount = progress?.completed?.length || 0;
  const totalModules = 4;
  const progressPercentage = Math.round((completedCount / totalModules) * 100);

  return (
    <header style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      background: 'var(--bg-glass)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--border-color)',
      transition: 'background-color var(--transition-normal)'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '4.25rem'
      }}>
        {/* Brand Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-glow)',
            color: '#FFFFFF'
          }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 19L9 5l4 14 3-7h4"/>
            </svg>
          </div>
          <span style={{
            fontSize: '1.25rem',
            fontWeight: '800',
            letterSpacing: '-0.03em',
            color: 'var(--text-bright)',
            display: 'flex',
            alignItems: 'center',
            gap: '2px'
          }}>
            Math<span style={{ color: 'var(--color-primary)' }}>Lab</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }} className="desktop-nav">
          <style>{`
            @media (max-width: 992px) {
              .desktop-nav { display: none !important; }
              .mobile-toggle { display: flex !important; }
            }
            @media (min-width: 993px) {
              .mobile-toggle { display: none !important; }
              .mobile-drawer { display: none !important; }
            }
          `}</style>

          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.45rem 0.85rem',
                  fontSize: '0.88rem',
                  fontWeight: '500',
                  borderRadius: 'var(--radius-md)',
                  color: isActive ? 'var(--text-bright)' : 'var(--text-muted)',
                  background: isActive ? 'rgba(85, 119, 255, 0.15)' : 'transparent',
                  border: isActive ? '1px solid rgba(85, 119, 255, 0.3)' : '1px solid transparent',
                  transition: 'all var(--transition-fast)'
                })}
              >
                <Icon size={15} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Right Section: Progress Pill, Theme Toggle, Mobile Menu */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {/* Progress Indicator */}
          <Link
            to="/"
            title={`Progres Belajar: ${completedCount}/${totalModules} Modul Tuntas`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.35rem 0.75rem',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(72, 217, 176, 0.12)',
              border: '1px solid rgba(72, 217, 176, 0.3)',
              color: 'var(--color-mint)',
              fontSize: '0.8rem',
              fontWeight: '600',
              textDecoration: 'none'
            }}
          >
            <Award size={14} />
            <span>{completedCount}/{totalModules} Modul</span>
          </Link>

          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            className="btn btn-outline btn-sm"
            style={{ padding: '0.5rem', borderRadius: '50%', width: '36px', height: '36px' }}
            title={theme === 'dark' ? 'Ganti ke Mode Terang' : 'Ganti ke Mode Gelap'}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={17} color="#FBBF24" /> : <Moon size={17} color="#3B5BDB" />}
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="btn btn-outline btn-sm mobile-toggle"
            style={{ padding: '0.5rem', borderRadius: 'var(--radius-sm)' }}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer" style={{
          background: 'var(--bg-card)',
          borderBottom: '1px solid var(--border-color)',
          padding: '1rem 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem'
        }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.75rem 1rem',
                  fontSize: '0.95rem',
                  fontWeight: '500',
                  borderRadius: 'var(--radius-md)',
                  color: isActive ? 'var(--text-bright)' : 'var(--text-muted)',
                  background: isActive ? 'rgba(85, 119, 255, 0.15)' : 'transparent',
                  border: isActive ? '1px solid rgba(85, 119, 255, 0.3)' : 'none'
                })}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      )}
    </header>
  );
}
