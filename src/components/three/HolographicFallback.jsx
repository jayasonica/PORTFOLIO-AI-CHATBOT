export default function HolographicFallback({ coreLabel = 'AI' }) {
  return (
    <div className="holo-fallback" aria-hidden="true">
      <div className="holo-fallback-orb">
        <div className="holo-fallback-ring ring-1" />
        <div className="holo-fallback-ring ring-2" />
        <div className="holo-fallback-core">{coreLabel}</div>
      </div>
    </div>
  );
}
