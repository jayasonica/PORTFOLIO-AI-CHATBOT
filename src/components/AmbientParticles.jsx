const particles = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  x: `${(i * 37 + 7) % 96}%`,
  y: `${(i * 53 + 11) % 94}%`,
  size: `${2 + (i % 3)}px`,
  duration: `${13 + (i % 11)}s`,
  delay: `${-(i % 13)}s`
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
