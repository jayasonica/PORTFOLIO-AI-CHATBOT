import { useRef } from 'react';

export default function SpotlightCard({
  children,
  className = '',
  as: Tag = 'div',
  spotlightColor,
  ...props
}) {
  const cardRef = useRef(null);

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch') return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    el.style.setProperty('--spot-x', `${x}px`);
    el.style.setProperty('--spot-y', `${y}px`);
    if (spotlightColor) {
      el.style.setProperty('--spot-color', spotlightColor);
    }
  };

  return (
    <Tag
      ref={cardRef}
      className={`spotlight-card ${className}`}
      onPointerMove={handlePointerMove}
      {...props}
    >
      {children}
    </Tag>
  );
}
