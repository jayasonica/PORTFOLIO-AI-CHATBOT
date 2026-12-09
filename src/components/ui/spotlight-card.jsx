import { useEffect, useRef } from 'react';

const glowColorMap = {
  burgundy: { base: 345, spread: 10, saturation: 86 },
  deep: { base: 348, spread: 8, saturation: 78 },
  green: { base: 140, spread: 36, saturation: 65 },
  red: { base: 345, spread: 10, saturation: 82 },
  orange: { base: 348, spread: 8, saturation: 76 }
};

const sizeClassMap = {
  sm: 'glow-card-sm',
  md: 'glow-card-md',
  lg: 'glow-card-lg'
};

export function GlowCard({
  children,
  className = '',
  glowColor = 'burgundy',
  size = 'md',
  width,
  height,
  customSize = false
}) {
  const cardRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const syncPointer = (event) => {
      if (event.pointerType === 'touch') return;
      const el = cardRef.current;
      if (!el) return;

      const { clientX: x, clientY: y } = event;
      el.style.setProperty('--x', x.toFixed(2));
      el.style.setProperty('--xp', (x / Math.max(window.innerWidth, 1)).toFixed(2));
      el.style.setProperty('--y', y.toFixed(2));
      el.style.setProperty('--yp', (y / Math.max(window.innerHeight, 1)).toFixed(2));
    };

    document.addEventListener('pointermove', syncPointer, { passive: true });
    return () => document.removeEventListener('pointermove', syncPointer);
  }, []);

  const { base, spread, saturation } = glowColorMap[glowColor] || glowColorMap.burgundy;

  const inlineStyles = {
    '--base': base,
    '--spread': spread,
    '--saturation': saturation,
    '--radius': '20',
    '--border': '1.5',
    '--size': '240',
    '--outer': '1',
    '--border-size': 'calc(var(--border, 1.5) * 1px)',
    '--spotlight-size': 'calc(var(--size, 240) * 1px)',
    '--hue': 'calc(var(--base) + (var(--xp, 0) * var(--spread, 0)))',
    ...(width !== undefined
      ? { width: typeof width === 'number' ? `${width}px` : width }
      : {}),
    ...(height !== undefined
      ? { height: typeof height === 'number' ? `${height}px` : height }
      : {})
  };

  const sizeClass = customSize ? '' : sizeClassMap[size] || sizeClassMap.md;

  return (
    <div
      ref={cardRef}
      data-glow
      style={inlineStyles}
      className={`glow-card ${sizeClass} ${!customSize ? 'glow-card-aspect' : ''} ${className}`.trim()}
    >
      <div data-glow aria-hidden="true" />
      {children}
    </div>
  );
}
