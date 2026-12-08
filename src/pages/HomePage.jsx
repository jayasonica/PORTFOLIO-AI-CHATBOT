import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Briefcase,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  Mail,
  Sparkles
} from 'lucide-react';
import personalData from '../data/personalData';
import projectsData from '../data/projectsData';
import experienceData from '../data/experienceData';
import SocialLinks from '../components/SocialLinks';
import InteractiveStage from '../components/InteractiveStage';
import ProjectVisual from '../components/ProjectVisual';
import SplitText from '../components/motion/SplitText';
import SpotlightCard from '../components/motion/SpotlightCard';
import { GlowCard } from '../components/ui/spotlight-card';
import Magnet from '../components/motion/Magnet';
import PageTransition from '../components/motion/PageTransition';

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

const technicalHighlights = [
  {
    title: 'Generative AI & RAG',
    icon: Sparkles,
    summary:
      'Retrieval-Augmented Generation pipelines combining semantic search, BM25, and Cross-Encoder reranking.',
    tags: ['FAISS', 'Ollama', 'BM25', 'Cross-Encoder']
  },
  {
    title: 'Machine Learning & NLP',
    icon: BrainCircuit,
    summary:
      'Transformer architectures, sentiment classification, Named Entity Recognition, and computer vision.',
    tags: ['PyTorch', 'BERT', 'Scikit-learn', 'OpenCV']
  },
  {
    title: 'Data Science & BI',
    icon: Database,
    summary:
      'Exploratory analysis, preprocessing, dashboard engineering, and KPI interpretation.',
    tags: ['Pandas', 'NumPy', 'Power BI', 'Tableau']
  },
  {
    title: 'Full-Stack Engineering',
    icon: Code2,
    summary:
      'End-to-end interfaces and backend APIs built cleanly for real-world usability.',
    tags: ['React.js', 'FastAPI', 'Flutter', 'PostgreSQL']
  }
];

export default function HomePage() {
  const [activeMode, setActiveMode] = useState(1);
  const [featuredIdx, setFeaturedIdx] = useState(0);

  const currentMode = neuralModes[activeMode];
  const featuredProject = projectsData[featuredIdx];
  const latestExp = experienceData[0];

  return (
    <PageTransition>
      {/* 1. HERO SECTION */}
      <section className="hero">
        <div className="section-atmosphere hero-atmosphere" aria-hidden="true" />
        <div className="hero-bg-grid" aria-hidden="true" />

        <div className="container hero-container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-status">
              <span className="hero-status-dot" aria-hidden="true" />
              <span>AI &amp; DATA SCIENCE ENGINEERING</span>
            </div>

            <SplitText
              tag="h1"
              text={`Hi, I'm ${personalData.firstName}`}
              className="hero-split-title"
              effect="rise"
              splitType="chars"
              delay={35}
              duration={0.95}
              staggerFrom="start"
              trigger="load"
              hoverEffect="lift"
              accentColor="var(--primary)"
              textAlign="left"
            />

            <div className="hero-role-row">
              <h2 className="gradient-text">{personalData.role}</h2>
              <span className="hero-designation-chip">
                {personalData.designation}
              </span>
            </div>

            <p className="hero-headline">{personalData.headline}</p>
            <p className="hero-tagline">{personalData.tagline}</p>

            <div className="hero-actions">
              <Magnet>
                <Link to="/projects" className="btn btn-primary">
                  <span>Explore My Projects</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </Magnet>

              <Magnet strength={0.18}>
                <Link to="/contact" className="btn btn-outline">
                  Contact Me
                </Link>
              </Magnet>
            </div>

            <div className="hero-meta-bar">
              <SocialLinks />
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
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

      {/* 2. PROFESSIONAL INTRODUCTION STRIP */}
      <section className="section about-section">
        <div className="section-atmosphere about-atmosphere" aria-hidden="true" />
        <div className="section-container">
          <div className="home-intro-grid">
            <motion.div
              className="home-intro-copy"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              <span className="section-label">ENGINEERING APPROACH</span>
              <h2>Bridging AI Theory with End-to-End Software Products</h2>
              <p>{personalData.summary}</p>
              <Link to="/about" className="inline-route-link">
                <span>Explore my background &amp; philosophy</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <SpotlightCard className="home-philosophy-card">
                <span className="detail-index">LEARN BY BUILDING</span>
                <blockquote>&ldquo;{personalData.philosophy}&rdquo;</blockquote>
                <div className="home-edu-chip-row">
                  <span>{personalData.education.degree} · {personalData.education.specialization}</span>
                  <strong>CGPA {personalData.education.cgpa}</strong>
                </div>
              </SpotlightCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED PROJECTS INTERACTIVE SHOWCASE */}
      <section className="section projects-section">
        <div className="section-atmosphere projects-atmosphere" aria-hidden="true" />
        <div className="section-container">
          <div className="section-header-split">
            <div className="section-heading">
              <span className="section-label">FEATURED WORK</span>
              <SplitText
                tag="h2"
                text="Interactive Project Showcase"
                effect="blur"
                splitType="words"
                delay={45}
                duration={0.75}
                trigger="view"
                textAlign="left"
              />
            </div>

            <Link to="/projects" className="btn btn-outline">
              <span>View All Case Studies</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="featured-switcher" role="tablist" aria-label="Featured projects">
            {projectsData.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={featuredIdx === idx}
                className={`featured-tab-btn ${featuredIdx === idx ? 'is-active' : ''}`}
                onClick={() => setFeaturedIdx(idx)}
              >
                <span className="featured-tab-num">0{idx + 1}</span>
                <div className="featured-tab-text">
                  <strong>{project.title}</strong>
                  <small>{project.category}</small>
                </div>
              </button>
            ))}
          </div>

          <motion.div
            key={featuredProject.id}
            className={`project-showcase project-showcase-${featuredIdx + 1} home-featured-panel`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32 }}
          >
            <div className="project-main">
              <div className="project-intro">
                <div className="project-card-top">
                  <span className="project-number">
                    0{featuredIdx + 1} — {featuredProject.category.toUpperCase()}
                  </span>
                </div>

                <h3>{featuredProject.title}</h3>
                <h4>{featuredProject.subtitle}</h4>
                <p className="project-description">{featuredProject.description}</p>

                <div className="project-role">
                  <strong>MY ROLE</strong>
                  <span>{featuredProject.role}</span>
                </div>

                <div className="skill-list" style={{ marginTop: 20 }}>
                  {featuredProject.technologies.map((tech) => (
                    <span className="skill-tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div style={{ marginTop: 24 }}>
                  <Link to="/projects" className="inline-route-link">
                    <span>Inspect architecture, workflow &amp; capabilities</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <ProjectVisual index={featuredIdx} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. TECHNICAL HIGHLIGHTS */}
      <section className="section skills-section">
        <div className="section-atmosphere skills-atmosphere" aria-hidden="true" />
        <div className="section-container">
          <div className="section-header-split">
            <div className="section-heading">
              <span className="section-label">TECHNICAL HIGHLIGHTS</span>
              <SplitText
                tag="h2"
                text="Core Engineering Stack"
                effect="blur"
                splitType="words"
                delay={45}
                duration={0.75}
                trigger="view"
                textAlign="left"
              />
            </div>

            <Link to="/skills" className="btn btn-outline">
              <span>Explore All 9 Skill Domains</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="highlights-grid">
            {technicalHighlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                >
                  <GlowCard
                    customSize
                    glowColor={idx % 2 === 0 ? 'purple' : 'blue'}
                    className="highlight-card"
                  >
                    <span className="skill-icon-box" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                    <div className="skill-list">
                      {item.tags.map((tag) => (
                        <span className="skill-tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </GlowCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. EXPERIENCE & EDUCATION PREVIEW */}
      <section className="section">
        <div className="section-atmosphere experience-atmosphere" aria-hidden="true" />
        <div className="section-container">
          <div className="section-heading">
            <span className="section-label">EXPERIENCE &amp; CREDENTIALS</span>
            <h2>Industry Exposure &amp; Academic Track</h2>
          </div>

          <div className="home-preview-dual">
            {latestExp && (
              <SpotlightCard className="home-preview-card">
                <div className="home-preview-head">
                  <span className="skill-icon-box" aria-hidden="true">
                    <Briefcase size={18} />
                  </span>
                  <span className="timeline-period">{latestExp.period}</span>
                </div>
                <span className="detail-index">{latestExp.type.toUpperCase()}</span>
                <h3>{latestExp.role}</h3>
                <h4>{latestExp.company}</h4>
                <p>{latestExp.description}</p>
                <Link to="/experience" className="inline-route-link">
                  <span>View full experience timeline</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </SpotlightCard>
            )}

            <SpotlightCard className="home-preview-card">
              <div className="home-preview-head">
                <span className="skill-icon-box" aria-hidden="true">
                  <GraduationCap size={18} />
                </span>
                <span className="timeline-type">CGPA {personalData.education.cgpa}</span>
              </div>
              <span className="detail-index">ACADEMIC FOUNDATION</span>
              <h3>
                {personalData.education.degree} – {personalData.education.specialization}
              </h3>
              <h4>{personalData.education.institution}</h4>
              <p>
                {personalData.education.status} building practical AI, Machine
                Learning, and full-stack software systems.
              </p>
              <div className="home-dual-links">
                <Link to="/about" className="inline-route-link">
                  <span>Academic profile</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* 6. CALL-TO-ACTION BANNER */}
      <section className="section contact-section">
        <div className="section-atmosphere contact-atmosphere" aria-hidden="true" />
        <div className="section-container">
          <InteractiveStage className="home-cta-banner" intensity={3}>
            <span className="hud-corner tl" aria-hidden="true" />
            <span className="hud-corner tr" aria-hidden="true" />
            <span className="hud-corner bl" aria-hidden="true" />
            <span className="hud-corner br" aria-hidden="true" />

            <div className="home-cta-copy">
              <span className="section-label">LET&apos;S CONNECT</span>
              <h2>Ready to Collaborate on Intelligent Systems?</h2>
              <p>{personalData.careerObjective}</p>
            </div>

            <div className="home-cta-actions">
              <Magnet>
                <Link to="/contact" className="btn btn-primary">
                  <Mail size={16} aria-hidden="true" />
                  <span>Go to Contact Page</span>
                </Link>
              </Magnet>
              <a
                href={`mailto:${personalData.email}`}
                className="btn btn-outline"
              >
                <span>{personalData.email}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </InteractiveStage>
        </div>
      </section>
    </PageTransition>
  );
}
