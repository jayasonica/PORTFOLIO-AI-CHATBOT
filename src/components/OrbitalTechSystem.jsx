import { useState } from 'react';
import {
  BarChart3,
  Bot,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Layers,
  Layout,
  Server,
  Sparkles
} from 'lucide-react';
import InteractiveStage from './InteractiveStage';

const innerOrbitTechs = [
  {
    id: 'python',
    short: 'PY',
    name: 'Python',
    category: 'Programming Languages',
    icon: Code2,
    tone: 'emerald',
    summary: 'Core language across AI pipelines, FastAPI services, and data analysis.'
  },
  {
    id: 'pytorch',
    short: 'PT',
    name: 'PyTorch',
    category: 'AI & Machine Learning',
    icon: BrainCircuit,
    tone: 'matrix',
    summary: 'Deep learning fundamentals, tensor operations, and model experimentation.'
  },
  {
    id: 'tensorflow',
    short: 'TF',
    name: 'TensorFlow',
    category: 'AI & Machine Learning',
    icon: Cpu,
    tone: 'emerald',
    summary: 'Neural network training and machine learning workflows.'
  },
  {
    id: 'faiss',
    short: 'FS',
    name: 'FAISS',
    category: 'RAG & Vector Databases',
    icon: Layers,
    tone: 'matrix',
    summary: 'High-speed vector similarity search for Retrieval-Augmented Generation.'
  },
  {
    id: 'huggingface',
    short: 'HF',
    name: 'Hugging Face Transformers',
    category: 'NLP & Transformers',
    icon: Sparkles,
    tone: 'emerald',
    summary: 'Transformer architectures including BERT, GPT-2, and T5.'
  }
];

const outerOrbitTechs = [
  {
    id: 'react',
    short: 'RE',
    name: 'React.js',
    category: 'Frontend Development',
    icon: Layout,
    tone: 'matrix',
    summary: 'Interactive user interfaces and responsive web applications.'
  },
  {
    id: 'fastapi',
    short: 'FA',
    name: 'FastAPI',
    category: 'Backend Development',
    icon: Server,
    tone: 'emerald',
    summary: 'High-performance Python REST APIs powering AI applications.'
  },
  {
    id: 'postgres',
    short: 'PG',
    name: 'PostgreSQL',
    category: 'Databases & Developer Tools',
    icon: Database,
    tone: 'matrix',
    summary: 'Structured relational persistence and application database integration.'
  },
  {
    id: 'javascript',
    short: 'JS',
    name: 'JavaScript',
    category: 'Programming Languages',
    icon: Code2,
    tone: 'emerald',
    summary: 'Client-side interactivity and modern frontend architecture.'
  },
  {
    id: 'ollama',
    short: 'OL',
    name: 'Ollama',
    category: 'Generative AI & LLMs',
    icon: Bot,
    tone: 'matrix',
    summary: 'Local Large Language Model execution for grounded RAG answers.'
  },
  {
    id: 'sklearn',
    short: 'SK',
    name: 'Scikit-learn',
    category: 'AI & Machine Learning',
    icon: BrainCircuit,
    tone: 'emerald',
    summary: 'TF-IDF pipelines, Logistic Regression, and classical ML evaluation.'
  },
  {
    id: 'powerbi',
    short: 'BI',
    name: 'Microsoft Power BI',
    category: 'Data Analytics',
    icon: BarChart3,
    tone: 'matrix',
    summary: 'Business intelligence dashboards and KPI visual interpretation.'
  }
];

const allOrbitTechs = [...innerOrbitTechs, ...outerOrbitTechs];

export default function OrbitalTechSystem({ onSelectTech }) {
  const [selectedId, setSelectedId] = useState('python');
  const [isPaused, setIsPaused] = useState(false);

  const activeTech =
    allOrbitTechs.find((t) => t.id === selectedId) || innerOrbitTechs[0];
  const ActiveIcon = activeTech.icon;

  const handleActivate = (tech) => {
    setSelectedId(tech.id);
    if (onSelectTech) onSelectTech(tech.name);
  };

  return (
    <InteractiveStage className="orbital-panel" intensity={3}>
      <span className="hud-corner tl" aria-hidden="true" />
      <span className="hud-corner tr" aria-hidden="true" />
      <span className="hud-corner bl" aria-hidden="true" />
      <span className="hud-corner br" aria-hidden="true" />

      <div className="orbital-layout">
        <div
          className={`orbital-stage ${isPaused ? 'is-paused' : ''}`}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Tilted 3D perspective ring */}
          <div className="orbital-3d-tilt" aria-hidden="true" />

          {/* Glowing radial connection lines */}
          <svg
            className="orbital-lines-svg"
            viewBox="0 0 400 400"
            aria-hidden="true"
          >
            <circle cx="200" cy="200" r="106" className="orbital-track-circle" />
            <circle cx="200" cy="200" r="172" className="orbital-track-circle outer" />
            {Array.from({ length: 12 }, (_, idx) => {
              const angle = (idx * 30 * Math.PI) / 180;
              const x2 = 200 + Math.cos(angle) * 172;
              const y2 = 200 + Math.sin(angle) * 172;
              return (
                <line
                  key={idx}
                  x1="200"
                  y1="200"
                  x2={x2}
                  y2={y2}
                  className="orbital-spoke"
                />
              );
            })}
          </svg>

          {/* Central Glowing Sphere */}
          <div className="orbital-center-sphere">
            <div className="orbital-sphere-gloss" aria-hidden="true" />
            <span className="orbital-sphere-code">{activeTech.short}</span>
            <small>{activeTech.name}</small>
          </div>

          {/* Inner Orbit Ring */}
          <div className="orbital-ring ring-inner">
            {innerOrbitTechs.map((tech, idx) => {
              const angle = (idx / innerOrbitTechs.length) * 360;
              const Icon = tech.icon;
              const isActive = selectedId === tech.id;

              return (
                <div
                  key={tech.id}
                  className="orbital-node-anchor inner"
                  style={{ '--angle': `${angle}deg` }}
                >
                  <button
                    type="button"
                    className={`orbital-node-btn ${tech.tone} ${isActive ? 'is-active' : ''}`}
                    style={{ '--angle': `${angle}deg` }}
                    onMouseEnter={() => setSelectedId(tech.id)}
                    onFocus={() => setSelectedId(tech.id)}
                    onClick={() => handleActivate(tech)}
                    aria-label={tech.name}
                    title={tech.name}
                  >
                    <Icon size={15} aria-hidden="true" />
                    <span className="orbital-tooltip">{tech.name}</span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Outer Orbit Ring */}
          <div className="orbital-ring ring-outer">
            {outerOrbitTechs.map((tech, idx) => {
              const angle = (idx / outerOrbitTechs.length) * 360;
              const Icon = tech.icon;
              const isActive = selectedId === tech.id;

              return (
                <div
                  key={tech.id}
                  className="orbital-node-anchor outer"
                  style={{ '--angle': `${angle}deg` }}
                >
                  <button
                    type="button"
                    className={`orbital-node-btn ${tech.tone} ${isActive ? 'is-active' : ''}`}
                    style={{ '--angle': `${angle}deg` }}
                    onMouseEnter={() => setSelectedId(tech.id)}
                    onFocus={() => setSelectedId(tech.id)}
                    onClick={() => handleActivate(tech)}
                    aria-label={tech.name}
                    title={tech.name}
                  >
                    <Icon size={15} aria-hidden="true" />
                    <span className="orbital-tooltip">{tech.name}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive HUD Readout */}
        <div className="orbital-inspector">
          <span className="section-label">ORBITAL TECH MATRIX</span>

          <div className="orbital-inspector-card">
            <div className="orbital-inspector-head">
              <span className="skill-icon-box" aria-hidden="true">
                <ActiveIcon size={19} />
              </span>
              <div>
                <span className="skill-domain-tag">{activeTech.category}</span>
                <h2>{activeTech.name}</h2>
              </div>
            </div>

            <p>{activeTech.summary}</p>

            <div className="orbital-quick-list">
              {allOrbitTechs.map((tech) => (
                <button
                  key={tech.id}
                  type="button"
                  className={`orbital-chip ${selectedId === tech.id ? 'is-active' : ''}`}
                  onMouseEnter={() => setSelectedId(tech.id)}
                  onClick={() => handleActivate(tech)}
                >
                  {tech.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </InteractiveStage>
  );
}
