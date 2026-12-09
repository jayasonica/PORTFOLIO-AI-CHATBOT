import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';

export default function LivingBackground({ theme }) {
  const canvasRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const [scrollPct, setScrollPct] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setScrollPct(Math.round(latest * 100));
  });

  // Multi-speed scroll parallax
  const orbVioletY = useTransform(scrollYProgress, [0, 1], ['0vh', '-26vh']);
  const orbCyanY = useTransform(scrollYProgress, [0, 1], ['0vh', '24vh']);
  const orbBlueY = useTransform(scrollYProgress, [0, 1], ['0vh', '-18vh']);
  const orbMagentaY = useTransform(scrollYProgress, [0, 1], ['0vh', '-32vh']);
  const geoRotate = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const gridY = useTransform(scrollYProgress, [0, 1], ['0px', '-110px']);
  const circuitY = useTransform(scrollYProgress, [0, 1], ['0px', '-65px']);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationId = null;

    const pointer = {
      nx: 0,
      ny: 0,
      targetNx: 0,
      targetNy: 0,
      x: -9999,
      y: -9999,
      active: false
    };

    const isLight = theme === 'light';
    const palette = isLight
      ? ['83, 111, 128', '83, 99, 107', '120, 107, 94']
      : ['184, 208, 222', '130, 153, 168', '164, 155, 144'];

    let nodes = [];
    let pulses = [];

    const createNetwork = () => {
      const count = width < 640 ? 28 : width < 1100 ? 44 : 62;
      nodes = Array.from({ length: count }, (_, i) => ({
        x: (Math.random() - 0.5) * width * 1.15,
        y: (Math.random() - 0.5) * height * 1.15,
        z: (Math.random() - 0.5) * 420,
        vx: (Math.random() - 0.5) * 0.24,
        vy: (Math.random() - 0.5) * 0.24,
        vz: (Math.random() - 0.5) * 0.22,
        baseRadius: 1.4 + (i % 3) * 0.65,
        colorIdx: i % 3,
        phase: Math.random() * Math.PI * 2
      }));

      const pulseCount = width < 640 ? 6 : 14;
      pulses = Array.from({ length: pulseCount }, (_, i) => ({
        from: Math.floor(Math.random() * count),
        to: Math.floor(Math.random() * count),
        progress: Math.random(),
        speed: 0.0045 + Math.random() * 0.0055,
        colorIdx: i % 3
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createNetwork();
    };

    const drawFrame = (time) => {
      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion) {
        pointer.nx += (pointer.targetNx - pointer.nx) * 0.05;
        pointer.ny += (pointer.targetNy - pointer.ny) * 0.05;
      }

      const cx = width * 0.5;
      const cy = height * 0.5;
      const focal = 680;
      const halfW = width * 0.62;
      const halfH = height * 0.62;
      const maxDist = width < 640 ? 135 : 185;
      const maxDistSq = maxDist * maxDist;

      // Update 3D positions
      if (!reducedMotion) {
        for (const node of nodes) {
          node.x += node.vx;
          node.y += node.vy;
          node.z += node.vz;

          if (node.x < -halfW) node.x = halfW;
          if (node.x > halfW) node.x = -halfW;
          if (node.y < -halfH) node.y = halfH;
          if (node.y > halfH) node.y = -halfH;
          if (node.z < -220) node.z = 220;
          if (node.z > 220) node.z = -220;
        }
      }

      // Project 3D coordinates with subtle mouse parallax
      const projected = nodes.map((node) => {
        const camX = node.x + pointer.nx * (node.z * 0.14);
        const camY = node.y + pointer.ny * (node.z * 0.14);
        const depthScale = focal / (focal + node.z + 240);
        return {
          sx: cx + camX * depthScale,
          sy: cy + camY * depthScale,
          scale: depthScale,
          z: node.z,
          radius: node.baseRadius * depthScale,
          rgb: palette[node.colorIdx],
          phase: node.phase
        };
      });

      // Draw depth-aware connections
      const activePairs = [];
      for (let i = 0; i < projected.length; i += 1) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j += 1) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const distRatio = 1 - Math.sqrt(distSq) / maxDist;
            const depthFactor = Math.min(1, (a.scale + b.scale) * 0.55);
            let alpha = distRatio * depthFactor * (isLight ? 0.16 : 0.24);

            if (pointer.active) {
              const mx = (a.sx + b.sx) * 0.5;
              const my = (a.sy + b.sy) * 0.5;
              const pd = Math.hypot(pointer.x - mx, pointer.y - my);
              if (pd < 190) {
                alpha += (1 - pd / 190) * 0.16;
              }
            }

            ctx.strokeStyle = `rgba(${a.rgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = Math.max(0.55, depthFactor * 1.1);
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();

            activePairs.push([i, j]);
          }
        }
      }

      // Travel luminous neural data pulses along edges
      if (!reducedMotion && activePairs.length > 0) {
        for (const pulse of pulses) {
          pulse.progress += pulse.speed;
          if (pulse.progress >= 1) {
            const pair =
              activePairs[Math.floor(Math.random() * activePairs.length)];
            pulse.from = pair[0];
            pulse.to = pair[1];
            pulse.progress = 0;
          }

          const a = projected[pulse.from];
          const b = projected[pulse.to];
          if (!a || !b) continue;

          const dist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
          if (dist <= maxDist * 1.15) {
            const px = a.sx + (b.sx - a.sx) * pulse.progress;
            const py = a.sy + (b.sy - a.sy) * pulse.progress;
            const rgb = palette[pulse.colorIdx];
            const size = 11 * ((a.scale + b.scale) * 0.5);

            const grad = ctx.createRadialGradient(px, py, 0, px, py, size);
            grad.addColorStop(0, `rgba(${rgb}, 0.95)`);
            grad.addColorStop(0.42, `rgba(${rgb}, 0.35)`);
            grad.addColorStop(1, `rgba(${rgb}, 0)`);

            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(px, py, size, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = isLight
              ? `rgba(${rgb}, 0.95)`
              : 'rgba(255, 255, 255, 0.95)';
            ctx.beginPath();
            ctx.arc(px, py, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Draw depth-scaled nodes
      for (const p of projected) {
        const pulseScale = reducedMotion
          ? 1
          : 0.84 + 0.2 * Math.sin(time * 0.002 + p.phase);

        let boost = 0;
        if (pointer.active) {
          const pd = Math.hypot(pointer.x - p.sx, pointer.y - p.sy);
          if (pd < 165) boost = (1 - pd / 165) * 0.35;
        }

        const glowR = p.radius * 5;
        const glow = ctx.createRadialGradient(p.sx, p.sy, 0, p.sx, p.sy, glowR);
        const glowAlpha = Math.min(
          0.65,
          (0.28 * p.scale + boost) * pulseScale
        );
        glow.addColorStop(0, `rgba(${p.rgb}, ${glowAlpha.toFixed(3)})`);
        glow.addColorStop(1, `rgba(${p.rgb}, 0)`);

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, glowR, 0, Math.PI * 2);
        ctx.fill();

        const coreAlpha = Math.min(
          0.95,
          (isLight ? 0.38 : 0.62) * p.scale + boost
        );
        ctx.fillStyle = `rgba(${p.rgb}, ${coreAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, Math.max(1, p.radius), 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (time) => {
      drawFrame(time);
      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(loop);
      }
    };

    const onPointerMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.targetNx = (event.clientX / Math.max(width, 1) - 0.5) * 2;
      pointer.targetNy = (event.clientY / Math.max(height, 1) - 0.5) * 2;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.targetNx = 0;
      pointer.targetNy = 0;
    };

    const onMotionChange = (event) => {
      reducedMotion = event.matches;
      if (animationId) window.cancelAnimationFrame(animationId);
      if (reducedMotion) {
        drawFrame(0);
      } else {
        animationId = window.requestAnimationFrame(loop);
      }
    };

    resize();
    if (reducedMotion) {
      drawFrame(0);
    } else {
      animationId = window.requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      if (animationId) window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, [theme]);

  return (
    <div className="living-background" aria-hidden="true">
      {/* A. Atmospheric aurora + light field */}
      <div className="living-gradient-field" />
      <div className="living-aurora" />

      {/* B. 3D Perspective horizon grid */}
      <div className="living-perspective-wrap">
        <div className="living-perspective-floor" />
      </div>

      {/* C. Architectural grid + circuit pathway traces */}
      <motion.div className="living-grid-layer" style={{ y: gridY }} />

      <motion.svg
        className="living-circuit-layer"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        style={{ y: circuitY }}
      >
        <path d="M 40 120 H 160 L 210 170 V 310" />
        <path d="M 1400 180 H 1270 L 1220 230 V 420" />
        <path d="M 70 640 H 190 L 235 595 H 320" />
        <path d="M 1370 740 H 1240 L 1190 690 V 560" />
        <circle cx="210" cy="310" r="4" />
        <circle cx="1220" cy="420" r="4" />
        <circle cx="320" cy="595" r="4" />
        <circle cx="1190" cy="560" r="4" />
      </motion.svg>

      {/* D. Scroll-reactive dimensional gradient orbs */}
      <motion.div className="living-orb orb-violet" style={{ y: orbVioletY }}>
        <span />
      </motion.div>

      <motion.div className="living-orb orb-cyan" style={{ y: orbCyanY }}>
        <span />
      </motion.div>

      <motion.div className="living-orb orb-indigo" style={{ y: orbBlueY }}>
        <span />
      </motion.div>

      <motion.div className="living-orb orb-magenta" style={{ y: orbMagentaY }}>
        <span />
      </motion.div>

      <div className="living-orb orb-center-glow">
        <span />
      </div>

      {/* E. Orbital geometric reticle */}
      <motion.svg
        className="living-geo-layer"
        viewBox="0 0 1200 1200"
        style={{ rotate: geoRotate }}
      >
        <circle cx="600" cy="600" r="340" strokeDasharray="6 14" />
        <circle cx="600" cy="600" r="470" strokeDasharray="2 18" />
        <circle cx="600" cy="600" r="560" strokeOpacity="0.35" />
      </motion.svg>

      {/* F. 3D-Projected Neural Network Canvas */}
      <canvas ref={canvasRef} className="living-neural-canvas" />

      {/* G. Fine film grain texture */}
      <div className="living-noise-overlay" />

      {/* H. Subtle viewport HUD telemetry rails (wide desktop) */}
      <div className="hud-rail hud-rail-left">
        <span>NEURAL.SYS // 0x4A</span>
        <div className="hud-ticks" />
        <span>TENSOR.MESH</span>
      </div>

      <div className="hud-rail hud-rail-right">
        <span>DEPTH // {String(scrollPct).padStart(3, '0')}%</span>
        <div className="hud-ticks" />
        <span>SYNC: ACTIVE</span>
      </div>
    </div>
  );
}
