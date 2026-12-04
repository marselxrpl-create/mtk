import React, { useRef, useEffect, useState } from 'react';
import { RotateCcw, ZoomIn, ZoomOut, Info } from 'lucide-react';
import MathRenderer from './MathRenderer';
import { formatNum } from '../utils/mathCalculator';

export default function InteractiveGraph({
  type = 'linear', // 'linear' or 'quadratic'
  initialA = 2,
  initialB = -4,
  initialC = -5,
  title = 'Visualisasi Grafik Interaktif'
}) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  // Function parameters
  const [a, setA] = useState(initialA);
  const [b, setB] = useState(initialB);
  const [c, setC] = useState(initialC);

  // Zoom scale (pixels per unit)
  const [scale, setScale] = useState(30);

  // Mouse hover coordinate
  const [hoverCoord, setHoverCoord] = useState(null);

  // Reset to default
  const handleReset = () => {
    setA(initialA);
    setB(initialB);
    setC(initialC);
    setScale(30);
  };

  // Canvas drawing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle high DPI
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;
    const originX = width / 2;
    const originY = height / 2;

    // Clear background
    ctx.clearRect(0, 0, width, height);

    // Grid properties
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const gridColor = isDark ? 'rgba(255, 255, 255, 0.07)' : 'rgba(0, 0, 0, 0.06)';
    const axisColor = isDark ? 'rgba(255, 255, 255, 0.45)' : 'rgba(0, 0, 0, 0.5)';
    const textColor = isDark ? 'rgba(255, 255, 255, 0.5)' : 'rgba(0, 0, 0, 0.5)';

    // Draw Grid Lines & Numbers
    ctx.lineWidth = 1;
    ctx.strokeStyle = gridColor;
    ctx.fillStyle = textColor;
    ctx.font = '10px Inter, sans-serif';

    const minX = -Math.ceil(originX / scale);
    const maxX = Math.ceil(originX / scale);
    const minY = -Math.ceil(originY / scale);
    const maxY = Math.ceil(originY / scale);

    // Vertical lines
    for (let x = minX; x <= maxX; x++) {
      const px = originX + x * scale;
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, height);
      ctx.stroke();

      if (x !== 0 && Math.abs(x) % 2 === 0) {
        ctx.fillText(x.toString(), px - 4, originY + 14);
      }
    }

    // Horizontal lines
    for (let y = minY; y <= maxY; y++) {
      const py = originY - y * scale;
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.lineTo(width, py);
      ctx.stroke();

      if (y !== 0 && Math.abs(y) % 2 === 0) {
        ctx.fillText(y.toString(), originX + 6, py + 3);
      }
    }

    // Draw X and Y Axes
    ctx.lineWidth = 2;
    ctx.strokeStyle = axisColor;

    // X Axis
    ctx.beginPath();
    ctx.moveTo(0, originY);
    ctx.lineTo(width, originY);
    ctx.stroke();

    // Y Axis
    ctx.beginPath();
    ctx.moveTo(originX, 0);
    ctx.lineTo(originX, height);
    ctx.stroke();

    // Axis Labels
    ctx.fillStyle = axisColor;
    ctx.font = 'bold 12px Inter, sans-serif';
    ctx.fillText('X', width - 15, originY - 8);
    ctx.fillText('Y', originX + 8, 15);
    ctx.fillText('0', originX - 12, originY + 14);

    // Helpers to convert math coords to canvas pixels
    const toCanvasX = (mx) => originX + mx * scale;
    const toCanvasY = (my) => originY - my * scale;

    // Plot Functions
    if (type === 'linear') {
      // f(x) = a * x + b
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#5577FF';
      ctx.beginPath();

      const startMx = -originX / scale - 1;
      const endMx = originX / scale + 1;
      const startMy = a * startMx + b;
      const endMy = a * endMx + b;

      ctx.moveTo(toCanvasX(startMx), toCanvasY(startMy));
      ctx.lineTo(toCanvasX(endMx), toCanvasY(endMy));
      ctx.stroke();

      // Highlight Y-intercept: (0, b)
      const yIntX = toCanvasX(0);
      const yIntY = toCanvasY(b);
      ctx.fillStyle = '#9168F5';
      ctx.beginPath();
      ctx.arc(yIntX, yIntY, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = textColor;
      ctx.fillText(`(0, ${formatNum(b)})`, yIntX + 8, yIntY - 8);

      // Highlight X-intercept: (-b/a, 0) if a != 0
      if (a !== 0) {
        const xRoot = -b / a;
        const xIntX = toCanvasX(xRoot);
        const xIntY = toCanvasY(0);
        ctx.fillStyle = '#48D9B0';
        ctx.beginPath();
        ctx.arc(xIntX, xIntY, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = textColor;
        ctx.fillText(`(${formatNum(xRoot)}, 0)`, xIntX - 10, xIntY + 18);
      }
    } else if (type === 'quadratic') {
      // f(x) = a * x^2 + b * x + c
      const xp = -b / (2 * a);
      const disc = b * b - 4 * a * c;
      const yp = -disc / (4 * a);

      // Draw Axis of Symmetry (Dashed Line)
      if (a !== 0) {
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = 'rgba(145, 104, 245, 0.6)';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        const symX = toCanvasX(xp);
        ctx.moveTo(symX, 0);
        ctx.lineTo(symX, height);
        ctx.stroke();
        ctx.setLineDash([]); // Reset dash
      }

      // Draw Parabola Curve
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#9168F5';
      ctx.beginPath();

      let started = false;
      const step = 0.05; // sample resolution
      for (let mx = minX - 1; mx <= maxX + 1; mx += step) {
        const my = a * mx * mx + b * mx + c;
        const cx = toCanvasX(mx);
        const cy = toCanvasY(my);

        if (!started) {
          ctx.moveTo(cx, cy);
          started = true;
        } else {
          ctx.lineTo(cx, cy);
        }
      }
      ctx.stroke();

      // Highlight Vertex Point P(xp, yp)
      if (a !== 0) {
        const vX = toCanvasX(xp);
        const vY = toCanvasY(yp);
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath();
        ctx.arc(vX, vY, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = textColor;
        ctx.fillText(`Puncak (${formatNum(xp)}, ${formatNum(yp)})`, vX + 10, vY - 8);
      }

      // Highlight Y-intercept (0, c)
      const yIntX = toCanvasX(0);
      const yIntY = toCanvasY(c);
      ctx.fillStyle = '#5577FF';
      ctx.beginPath();
      ctx.arc(yIntX, yIntY, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = textColor;
      ctx.fillText(`(0, ${formatNum(c)})`, yIntX + 8, yIntY + 4);

      // Highlight Real Roots if D >= 0
      if (disc >= 0 && a !== 0) {
        const sqrtD = Math.sqrt(disc);
        const r1 = (-b + sqrtD) / (2 * a);
        const r2 = (-b - sqrtD) / (2 * a);

        [r1, r2].forEach((root) => {
          const rx = toCanvasX(root);
          const ry = toCanvasY(0);
          ctx.fillStyle = '#48D9B0';
          ctx.beginPath();
          ctx.arc(rx, ry, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = textColor;
          ctx.fillText(`(${formatNum(root)}, 0)`, rx - 10, ry + 18);
        });
      }
    }

    // Draw Hover Marker if active
    if (hoverCoord) {
      const { mx, my } = hoverCoord;
      const hx = toCanvasX(mx);
      const hy = toCanvasY(my);

      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(hx, hy, 4, 0, Math.PI * 2);
      ctx.fill();

      // Tooltip box
      ctx.fillStyle = 'rgba(16, 20, 38, 0.85)';
      ctx.strokeStyle = '#5577FF';
      ctx.lineWidth = 1;
      const tipText = `(${formatNum(mx)}, ${formatNum(my)})`;
      ctx.fillRect(hx + 8, hy - 25, 80, 20);
      ctx.strokeRect(hx + 8, hy - 25, 80, 20);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(tipText, hx + 14, hy - 11);
    }
  }, [type, a, b, c, scale, hoverCoord]);

  // Handle Mouse Move for live inspection
  const handleMouseMove = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const originX = rect.width / 2;
    const mx = (cx - originX) / scale;

    let my = 0;
    if (type === 'linear') {
      my = a * mx + b;
    } else {
      my = a * mx * mx + b * mx + c;
    }

    setHoverCoord({ mx: Math.round(mx * 10) / 10, my: Math.round(my * 10) / 10 });
  };

  const handleMouseLeave = () => {
    setHoverCoord(null);
  };

  // Math details for linear
  const linearFormula = `f(x) = ${a === 0 ? b : (a === 1 ? 'x' : (a === -1 ? '-x' : `${a}x`))} ${b > 0 ? `+ ${b}` : (b < 0 ? `- ${Math.abs(b)}` : '')}`;
  const rootValue = a !== 0 ? -b / a : null;

  // Math details for quadratic
  const disc = b * b - 4 * a * c;
  const xp = a !== 0 ? -b / (2 * a) : 0;
  const yp = a !== 0 ? -disc / (4 * a) : 0;
  const quadFormula = `f(x) = ${a}x^2 ${b >= 0 ? `+ ${b}x` : `- ${Math.abs(b)}x`} ${c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`}`;

  return (
    <div className="math-card" ref={containerRef} style={{ marginBottom: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          <h3 style={{ margin: 0 }}>{title}</h3>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Gerakkan slider di bawah untuk mengamati perubahan grafik secara instan.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-secondary btn-sm" onClick={() => setScale((s) => Math.min(s + 6, 60))} title="Perbesar">
            <ZoomIn size={16} />
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => setScale((s) => Math.max(s - 6, 16))} title="Perkecil">
            <ZoomOut size={16} />
          </button>
          <button className="btn btn-outline btn-sm" onClick={handleReset} title="Reset Nilai">
            <RotateCcw size={16} /> Reset
          </button>
        </div>
      </div>

      {/* Canvas Viewport */}
      <div style={{ position: 'relative', width: '100%', height: '360px', background: 'rgba(0,0,0,0.2)', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
        <canvas
          ref={canvasRef}
          style={{ width: '100%', height: '100%', display: 'block', cursor: 'crosshair' }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        />
        {/* Floating equation pill */}
        <div style={{ position: 'absolute', top: '12px', left: '12px', background: 'var(--bg-card)', padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backdropFilter: 'blur(8px)', fontSize: '0.9rem' }}>
          <MathRenderer latex={type === 'linear' ? linearFormula : quadFormula} />
        </div>
      </div>

      {/* Parameter Controls */}
      <div style={{ marginTop: '1.25rem', display: 'grid', gridTemplateColumns: type === 'linear' ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)', gap: '1rem' }}>
        {/* Slider A */}
        <div className="slider-container">
          <div className="slider-header">
            <span><strong>{type === 'linear' ? 'Gradien (m = a)' : 'Koefisien a'}</strong>: {a}</span>
            <span style={{ fontSize: '0.8rem' }}>{a > 0 ? (type === 'linear' ? 'Miring Kanan' : 'Terbuka Ke Atas') : (a < 0 ? (type === 'linear' ? 'Miring Kiri' : 'Terbuka Ke Bawah') : 'Mendatar')}</span>
          </div>
          <input
            type="range"
            min={type === 'linear' ? -6 : -4}
            max={type === 'linear' ? 6 : 4}
            step={type === 'linear' ? 0.5 : 0.5}
            value={a}
            onChange={(e) => setA(parseFloat(e.target.value) || 0.1)}
            className="slider-input"
          />
        </div>

        {/* Slider B */}
        <div className="slider-container">
          <div className="slider-header">
            <span><strong>{type === 'linear' ? 'Konstanta (b)' : 'Koefisien b'}</strong>: {b}</span>
            <span style={{ fontSize: '0.8rem' }}>{type === 'linear' ? `Titik Y: (0, ${b})` : 'Pergeseran Sumbu'}</span>
          </div>
          <input
            type="range"
            min="-10"
            max="10"
            step="1"
            value={b}
            onChange={(e) => setB(parseFloat(e.target.value))}
            className="slider-input"
          />
        </div>

        {/* Slider C for Quadratic */}
        {type === 'quadratic' && (
          <div className="slider-container">
            <div className="slider-header">
              <span><strong>Konstanta c</strong>: {c}</span>
              <span style={{ fontSize: '0.8rem' }}>Titik Potong Y: (0, {c})</span>
            </div>
            <input
              type="range"
              min="-10"
              max="10"
              step="1"
              value={c}
              onChange={(e) => setC(parseFloat(e.target.value))}
              className="slider-input"
            />
          </div>
        )}
      </div>

      {/* Analysis Badges & Cards */}
      <div style={{ marginTop: '1.25rem', padding: '1rem', background: 'rgba(85, 119, 255, 0.05)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Info size={16} color="var(--color-primary)" />
          <strong style={{ fontSize: '0.85rem' }}>Karakteristik Kurva:</strong>
        </div>

        {type === 'linear' ? (
          <>
            <span className="badge badge-primary">Kemiringan (m): {a}</span>
            <span className="badge badge-accent">Titik Potong Y: (0, {b})</span>
            {rootValue !== null && (
              <span className="badge badge-mint">Titik Potong X: ({formatNum(rootValue)}, 0)</span>
            )}
          </>
        ) : (
          <>
            <span className={`badge ${disc > 0 ? 'badge-mint' : disc === 0 ? 'badge-amber' : 'badge-primary'}`}>
              D = {disc} ({disc > 0 ? '2 Titik Potong' : disc === 0 ? 'Menyinggung Sumbu X' : 'Tidak Memotong X'})
            </span>
            <span className="badge badge-accent">
              Puncak: ({formatNum(xp)}, {formatNum(yp)}) [{a > 0 ? 'Minimum' : 'Maksimum'}]
            </span>
            <span className="badge badge-primary">Sumbu Simetri: x = {formatNum(xp)}</span>
          </>
        )}
      </div>
    </div>
  );
}
