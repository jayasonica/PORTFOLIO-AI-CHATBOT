export default function FloatingElements({ variant = 'about' }) {
  return (
    <div className={`floating-elements floating-${variant}`} aria-hidden="true">
      <div className="float-geo-prism prism-one" />
      <div className="float-geo-prism prism-two" />
      <div className="float-geo-ring" />
    </div>
  );
}
