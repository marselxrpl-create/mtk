import React from 'react';

/**
 * MathCard: Glassmorphic interactive container
 */
export default function MathCard({
  children,
  className = '',
  hoverEffect = true,
  onClick,
  style = {}
}) {
  return (
    <div
      className={`${hoverEffect ? 'math-card' : 'math-card-static'} ${className}`}
      onClick={onClick}
      style={style}
    >
      {children}
    </div>
  );
}
