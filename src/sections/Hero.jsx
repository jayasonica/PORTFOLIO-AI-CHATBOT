import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Cpu } from 'lucide-react';
import personalData from '../data/personalData';
import SocialLinks from '../components/SocialLinks';
import InteractiveStage from '../components/InteractiveStage';

const neuralNodes = [
  { id: 'n0', x: 52, y: 58, r: 7.5, cluster: 0, cyan: false },
  { id: 'n1', x: 46, y: 145, r: 8.5, cluster: 1, cyan: true },
  { id: 'n2', x: 58, y: 232, r: 7.5, cluster: 2, cyan: false },
  { id: 'n3', x: 112, y: 95, r: 6.5, cluster: 0, cyan: true },
  { id: 'n4', x: 112, y: 195, r: 6.5, cluster: 1, cyan: false },
  { id: 'n5', x: 160, y: 38, r: 9, cluster: 0, cyan: true },
  { id: 'n6', x: 160, y: 252, r: 9, cluster: 2, cyan: false },
  { id: 'n7', x: 208, y: 95, r: 6.5, cluster: 1, cyan: false },
  { id: 'n8', x: 208, y: 195, r: 6.5, cluster: 2, cyan: true },
  { id: 'n9', x: 268, y: 58, r: 7.5, cluster: 0, cyan: false },
  { id: 'n10', x: 274, y: 145, r: 8.5, cluster: 1, cyan: true },
  { id: 'n11', x: 262, y: 232, r: 7.5, cluster: 2, cyan: false }
];

const neuralEdges = [
  { d: 'M 52 58 L 112 95 L 160 145', cluster: 0 },
  { d: 'M 46 145 L 160 145', cluster: 1 },
  { d: 'M 58 232 L 112 195 L 160 145', cluster: 2 },
  { d: 'M 160 38 L 160 145', cluster: 0 },
  { d: 'M 160 252 L 160 145', cluster: 2 },
  { d: 'M 160 145 L 208 95 L 268 58', cluster: 0 },
  { d: 'M 160 145 L 274 145', cluster: 1 },
  { d: 'M 160 145 L 208 195 L 262 232', cluster: 2 },
  { d: 'M 52 58 Q 106 28 160 38', cluster: 0 },
  { d: 'M 160 38 Q 214 28 268 58', cluster: 0 },
  { d: 'M 112 95 L 208 95', cluster: 1 },
  { d: 'M 112 195 L 208 195', cluster: 1 },
  { d: 'M 58 232 Q 110 262 160 252', cluster: 2 },
  { d: 'M 160 252 Q 212 262 262 232', cluster: 2 }
];

const neuralModes = [
  {
    label: 'LLMs & RAG',
    telemetry: 'FAISS · BM25 · CROSS-ENCODER',
    coreLabel: 'RAG'
  },
  {
    label: 'NLP & ML',
    telemetry: 'TRANSFORMERS · BERT · SCIKIT-LEARN',
    coreLabel: 'AI'
  },
  {
    label: 'Full-Stack AI',
    telemetry: 'PYTHON · FASTAPI · REACT · FLUTTER',
    coreLabel: 'SYS'
  }
];

export default function Hero() {
  const heroRef = useRef(null);
  const [activeMode, setActiveMode] = useState(1);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 52]);

  const currentMode = neuralModes[activeMode];

  return (
    <section id="home" className="hero" ref={heroRef}>
      <div className="section-atmosphere hero-atmosphere" aria-hidden="true" />
      <div className="hero-bg-grid" aria-hidden="true" />

      <div className="container hero-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-status">
            <span className="hero-status-dot" aria-hidden="true" />
            <span>AI &amp; DATA SCIENCE ENGINEERING</span>
          </div>

          <h1>
            Hi, I&apos;m{' '}
            <span className="gradient-text">{personalData.firstName}</span>
          </h1>

          <div className="hero-role-row">
            <h2>{personalData.role}</h2>
            <span className="hero-designation-chip">
              {personalData.designation}
            </span>
          </div>

          <p className="hero-headline">{personalData.headline}</p>

          <p className="hero-tagline">{personalData.tagline}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>Explore My Projects</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>

            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>

          <div className="hero-meta-bar">
            <SocialLinks />
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          style={{ y: visualY }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <InteractiveStage className="neural-stage" intensity={7}>
            <span className="hud-corner tl" aria-hidden="true" />
            <span className="hud-corner tr" aria-hidden="true" />
            <span className="hud-corner bl" aria-hidden="true" />
            <span className="hud-corner br" aria-hidden="true" />

            <div className="neural-stage-header">
              <div className="neural-stage-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="neural-telemetry-id">
                <Cpu size={12} aria-hidden="true" />
                {currentMode.telemetry}
              </span>
            </div>

            <div className="neural-canvas-wrap">
              <div className="neural-gyro-ring ring-a" aria-hidden="true" />
              <div className="neural-gyro-ring ring-b" aria-hidden="true" />

              <svg
                className="neural-svg"
                viewBox="0 0 320 290"
                role="img"
                aria-label="Interactive neural network representation for AI and Machine Learning systems"
              >
                <defs>
                  <linearGradient id="coreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#c4b5fd" />
                    <stop offset="55%" stopColor="#7c4dff" />
                    <stop offset="100%" stopColor="#38bdf8" />
                  </linearGradient>
                </defs>

                <circle
                  cx="160"
                  cy="145"
                  r="116"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.11"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="160"
                  cy="145"
                  r="76"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.16"
                />

                {neuralEdges.map((edge, idx) => {
                  const isFocused = edge.cluster === activeMode;
                  return (
                    <g key={edge.d}>
                      <path
                        d={edge.d}
                        className={`neural-edge ${isFocused ? 'is-focused' : ''}`}
                      />
                      <path
                        d={edge.d}
                        className={`neural-edge-pulse ${idx % 2 === 0 ? 'violet' : ''} ${
                          isFocused ? 'is-focused' : ''
                        }`}
                      />
                    </g>
                  );
                })}

                {neuralNodes.map((node) => {
                  const isFocused = node.cluster === activeMode;
                  return (
                    <circle
                      key={node.id}
                      cx={node.x}
                      cy={node.y}
                      r={isFocused ? node.r + 1.5 : node.r}
                      className={`neural-node ${node.cyan ? 'cyan' : ''} ${
                        isFocused ? 'is-focused' : ''
                      }`}
                    />
                  );
                })}
              </svg>

              <div className="neural-core-badge" aria-hidden="true">
                <span>{currentMode.coreLabel}</span>
              </div>
            </div>

            <div className="neural-stage-footer" role="tablist" aria-label="AI Core Domains">
              {neuralModes.map((mode, idx) => (
                <button
                  key={mode.label}
                  type="button"
                  role="tab"
                  aria-selected={activeMode === idx}
                  className={`neural-pill ${activeMode === idx ? 'is-active' : ''}`}
                  onClick={() => setActiveMode(idx)}
                  onMouseEnter={() => setActiveMode(idx)}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </InteractiveStage>
        </motion.div>
      </div>
    </section>
  );
}
