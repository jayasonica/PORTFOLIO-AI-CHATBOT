
const particles = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  x: `${(i * 37 + 11) % 100}%`,
  y: `${(i * 53 + 7) % 100}%`,
  size: `${2 + (i % 3)}px`,
  duration: `${12 + (i % 12)}s`,
  delay: `${-(i % 15)}s`
}));

export default function AmbientParticles() {
  return (
    <div className="ambient-particles" aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={particle.id}
          style={{
            '--x': particle.x,
            '--y': particle.y,
            '--size': particle.size,
            '--duration': particle.duration,
            '--delay': particle.delay
          }}
        />
      ))}
    </div>
  );
}
