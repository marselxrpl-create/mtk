import React, { useState } from 'react';
import { ExternalLink, RefreshCw, AlertTriangle, Layers } from 'lucide-react';

export default function GeoGebraEmbed({
  title = 'GeoGebra Graphing Calculator',
  command = 'f(x) = 2x - 4',
  height = '420px'
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasError, setHasError] = useState(false);

  // GeoGebra Web Applet URL
  const ggbUrl = `https://www.geogebra.org/calculator?command=${encodeURIComponent(command)}`;

  return (
    <div className="math-card" style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h4 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Layers size={18} color="var(--color-primary)" />
            Integrasi GeoGebra Applet
          </h4>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Eksplorasi grafik lanjutan melalui kalkulator resmi GeoGebra.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? 'Tutup GeoGebra' : 'Buka GeoGebra Applet'}
          </button>
          <a
            href={ggbUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
          >
            Buka di Tab Baru <ExternalLink size={14} />
          </a>
        </div>
      </div>

      {isOpen && (
        <div style={{ marginTop: '1.25rem', position: 'relative' }}>
          {hasError ? (
            <div style={{ padding: '2rem', textAlign: 'center', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: 'var(--radius-md)' }}>
              <AlertTriangle size={32} color="#EF4444" style={{ marginBottom: '0.5rem' }} />
              <h5>Gagal memuat GeoGebra Iframe</h5>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Koneksi jaringan terblokir atau browser membatasi iframe. Anda tetap dapat menggunakan visualisator grafik bawaan MathLab di atas atau membuka GeoGebra secara langsung:
              </p>
              <a href={ggbUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm" style={{ marginTop: '0.5rem' }}>
                Buka GeoGebra Web <ExternalLink size={14} />
              </a>
            </div>
          ) : (
            <div style={{ width: '100%', height, borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-color)', background: '#FFFFFF' }}>
              <iframe
                title={title}
                src={ggbUrl}
                width="100%"
                height="100%"
                style={{ border: 'none' }}
                onError={() => setHasError(true)}
                allow="fullscreen"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
