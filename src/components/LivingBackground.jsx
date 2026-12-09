import { useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';

export default function LivingBackground() {
  const { scrollYProgress } = useScroll();
  const [scrollPct, setScrollPct] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setScrollPct(Math.round(latest * 100));
  });

  // Multi-speed scroll parallax
  const orbVioletY = useTransform(scrollYProgress, [0, 1], ['0vh', '-26vh']);
  const orbCyanY = useTransform(scrollYProgress, [0, 1], ['0vh', '24vh']);
  const orbSecondaryY = useTransform(scrollYProgress, [0, 1], ['0vh', '-18vh']);
  const orbMagentaY = useTransform(scrollYProgress, [0, 1], ['0vh', '-32vh']);
  const geoRotate = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const gridY = useTransform(scrollYProgress, [0, 1], ['0px', '-110px']);
  const circuitY = useTransform(scrollYProgress, [0, 1], ['0px', '-65px']);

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

      <motion.div className="living-orb orb-indigo" style={{ y: orbSecondaryY }}>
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

      {/* F. Fine film grain texture */}
      <div className="living-noise-overlay" />

      {/* G. Subtle viewport HUD telemetry rails (wide desktop) */}
      <div className="hud-rail hud-rail-left">
        <span>AZURE.SYS // 0x4A</span>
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
