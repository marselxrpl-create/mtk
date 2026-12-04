import React, { useRef, useEffect, useState } from 'react';
import { Target, CheckCircle2, AlertCircle } from 'lucide-react';
import { formatNum } from '../utils/mathCalculator';

export default function FeasibleRegionGraph({
  selectedPoint,
  onSelectPoint
}) {
  const canvasRef = useRef(null);
  const [hoverCoord, setHoverCoord] = useState(null);

  // Constraints:
  // 1) 2x + y <= 10 => y = 10 - 2x
  // 2) x + 3y <= 15 => y = (15 - x)/3
  // Corner points:
  const cornerPoints = [
    { name: 'O', x: 0, y: 0, z: 0, label: 'O(0, 0)' },
    { name: 'A', x: 5, y: 0, z: 200000, label: 'A(5, 0)' },
    { name: 'B', x: 3, y: 4, z: 320000, isOptimal: true, label: 'B(3, 4) [MAKSIMUM]' },
    { name: 'C', x: 0, y: 5, z: 250000, label: 'C(0, 5)' }
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;

    // Viewport bounds: origin at bottom-left with margin
    const marginLeft = 50;
    const marginBottom = 50;
    const marginTop = 30;
    const marginRight = 30;

    const plotWidth = width - marginLeft - marginRight;
    const plotHeight = height - marginTop - marginBottom;

    // Scale mapping (X from 0 to 12, Y from 0 to 12)
    const maxX = 11;
    const maxY = 11;

    const toX = (x) => marginLeft + (x / maxX) * plotWidth;
    const toY = (y) => marginTop + plotHeight - (y / maxY) * plotHeight;

    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const gridColor = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)';
    const axisColor = isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)';
    const textColor = isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)';

    // Clear
    ctx.clearRect(0, 0, width, height);

    // Draw Grid
    ctx.lineWidth = 1;
    ctx.strokeStyle = gridColor;
    ctx.fillStyle = textColor;
    ctx.font = '11px Inter, sans-serif';

    for (let x = 0; x <= maxX; x++) {
      const px = toX(x);
      ctx.beginPath();
      ctx.moveTo(px, marginTop);
      ctx.lineTo(px, marginTop + plotHeight);
      ctx.stroke();
      ctx.fillText(x.toString(), px - 4, marginTop + plotHeight + 18);
    }

    for (let y = 0; y <= maxY; y++) {
      const py = toY(y);
      ctx.beginPath();
      ctx.moveTo(marginLeft, py);
      ctx.lineTo(marginLeft + plotWidth, py);
      ctx.stroke();
      if (y > 0) {
        ctx.fillText(y.toString(), marginLeft - 20, py + 4);
      }
    }

    // Axes
    ctx.lineWidth = 2;
    ctx.strokeStyle = axisColor;
    // X Axis
    ctx.beginPath();
    ctx.moveTo(marginLeft, marginTop + plotHeight);
    ctx.lineTo(marginLeft + plotWidth, marginTop + plotHeight);
    ctx.stroke();
    // Y Axis
    ctx.beginPath();
    ctx.moveTo(marginLeft, marginTop);
    ctx.lineTo(marginLeft, marginTop + plotHeight);
    ctx.stroke();

    // Axis Labels
    ctx.fillStyle = axisColor;
    ctx.font = 'bold 12px Inter, sans-serif';
    ctx.fillText('x (Produk A)', marginLeft + plotWidth - 60, marginTop + plotHeight + 35);
    ctx.fillText('y (Produk B)', marginLeft - 40, marginTop - 10);

    // 1. Draw Feasible Region (DHP) Shaded Polygon: O(0,0) -> A(5,0) -> B(3,4) -> C(0,5)
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(0));
    ctx.lineTo(toX(5), toY(0));
    ctx.lineTo(toX(3), toY(4));
    ctx.lineTo(toX(0), toY(5));
    ctx.closePath();
    ctx.fillStyle = isDark ? 'rgba(72, 217, 176, 0.22)' : 'rgba(12, 166, 120, 0.18)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#48D9B0';
    ctx.stroke();

    // DHP Watermark / Label
    ctx.fillStyle = isDark ? '#48D9B0' : '#0CA678';
    ctx.font = 'bold 14px Inter, sans-serif';
    ctx.fillText('DAERAH DHP', toX(1.1), toY(1.8));

    // 2. Draw Constraint Line 1: 2x + y = 10 (From x=0, y=10 to x=5, y=0)
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#5577FF';
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(10));
    ctx.lineTo(toX(6), toY(10 - 2 * 6));
    ctx.stroke();

    // Label Line 1
    ctx.fillStyle = '#5577FF';
    ctx.font = '11px Inter, sans-serif';
    ctx.fillText('2x + y = 10 (Bahan)', toX(4.2), toY(2.2));

    // 3. Draw Constraint Line 2: x + 3y = 15 (From x=0, y=5 to x=10, y=(15-10)/3)
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#9168F5';
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(5));
    ctx.lineTo(toX(10), toY((15 - 10) / 3));
    ctx.stroke();

    // Label Line 2
    ctx.fillStyle = '#9168F5';
    ctx.font = '11px Inter, sans-serif';
    ctx.fillText('x + 3y = 15 (Waktu)', toX(6.2), toY(3.4));

    // 4. Draw Corner Points
    cornerPoints.forEach((pt) => {
      const px = toX(pt.x);
      const py = toY(pt.y);
      const isSelected = selectedPoint === pt.name;

      ctx.beginPath();
      ctx.arc(px, py, pt.isOptimal ? 8 : (isSelected ? 7 : 5), 0, Math.PI * 2);

      if (pt.isOptimal) {
        ctx.fillStyle = '#10B981';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2.5;
        ctx.fill();
        ctx.stroke();
      } else if (isSelected) {
        ctx.fillStyle = '#F59E0B';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillStyle = '#5577FF';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.5;
        ctx.fill();
        ctx.stroke();
      }

      // Point Label
      ctx.fillStyle = isDark ? '#FFFFFF' : '#0F172A';
      ctx.font = 'bold 12px Inter, sans-serif';
      const offsetX = pt.x === 0 ? 10 : 8;
      const offsetY = pt.y === 0 ? -10 : -8;
      ctx.fillText(pt.label, px + offsetX, py + offsetY);
    });
  }, [selectedPoint]);

  return (
    <div className="math-card" style={{ marginBottom: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Target size={20} color="var(--color-primary)" />
            Grafik 2D Daerah Himpunan Penyelesaian (DHP)
          </h3>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Arsiran hijau merupakan seluruh kombinasi produksi yang memenuhi kendala bahan baku dan waktu.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span className="badge badge-mint" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <CheckCircle2 size={13} /> Titik B (3, 4) Maksimum: Rp 320.000
          </span>
        </div>
      </div>

      <div style={{ position: 'relative', width: '100%', height: '380px', background: 'rgba(0,0,0,0.25)', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
        <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
      </div>

      {/* Legend & Instructions */}
      <div style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '1.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ width: 14, height: 14, borderRadius: 3, background: 'rgba(72, 217, 176, 0.4)', border: '1px solid #48D9B0' }}></span>
          <span>Daerah Penyelesaian (DHP)</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ width: 14, height: 3, background: '#5577FF' }}></span>
          <span>Garis Kendala Bahan: 2x + y = 10</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ width: 14, height: 3, background: '#9168F5' }}></span>
          <span>Garis Kendala Waktu: x + 3y = 15</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#10B981', border: '2px solid white' }}></span>
          <span>Titik Optimum (B)</span>
        </div>
      </div>
    </div>
  );
}
