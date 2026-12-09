export default function BrandLogo({ className = '' }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`brand-logo-svg ${className}`.trim()}
      aria-hidden="true"
    >
      {/* Outer Geometric Hexagonal Frame */}
      <path
        d="M18 2.5L31.4 10.25V25.75L18 33.5L4.6 25.75V10.25L18 2.5Z"
        className="brand-logo-hex"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />

      {/* Inner Circuit Connections Branching Outward */}
      <path
        d="M18 14.2V8.2M18 21.8V27.8M14.7 16.1L9.5 13.1M21.3 19.9L26.5 22.9M21.3 16.1L26.5 13.1M14.7 19.9L9.5 22.9"
        className="brand-logo-trace"
        strokeWidth="1.45"
        strokeLinecap="round"
      />

      {/* Terminal Data Nodes */}
      <circle cx="18" cy="7.4" r="1.45" className="brand-logo-node" />
      <circle cx="18" cy="28.6" r="1.45" className="brand-logo-node" />
      <circle cx="9.1" cy="12.8" r="1.35" className="brand-logo-node brand-logo-node-soft" />
      <circle cx="26.9" cy="23.2" r="1.35" className="brand-logo-node brand-logo-node-soft" />
      <circle cx="26.9" cy="12.8" r="1.35" className="brand-logo-node" />
      <circle cx="9.1" cy="23.2" r="1.35" className="brand-logo-node" />

      {/* Central Neural Core */}
      <circle
        cx="18"
        cy="18"
        r="3.8"
        className="brand-logo-core"
        strokeWidth="1.5"
      />
      <circle cx="18" cy="18" r="1.45" className="brand-logo-core-dot" />
    </svg>
  );
}
