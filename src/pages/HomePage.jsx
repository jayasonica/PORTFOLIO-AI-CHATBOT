import { Suspense, lazy, useEffect, useState } from 'react';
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
import GradientASCII from '../components/GradientASCII';
import SplitText from '../components/motion/SplitText';
import SpotlightCard from '../components/motion/SpotlightCard';
import { GlowCard } from '../components/ui/spotlight-card';
import Magnet from '../components/motion/Magnet';
import PageTransition from '../components/motion/PageTransition';
import HolographicFallback from '../components/three/HolographicFallback';

const HolographicNeuralScene = lazy(
  () => import('../components/three/HolographicNeuralScene')
);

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

export default function HomePage({ theme = 'dark' }) {
  const [activeMode, setActiveMode] = useState(1);
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isLight = theme === 'light';
  const currentMode = neuralModes[activeMode];
  const featuredProject = projectsData[featuredIdx];
  const latestExp = experienceData[0];

  return (
    <PageTransition>
      {/* 1. HERO SECTION */}
      <section className="hero">
        <div className="hero-ascii-layer" aria-hidden="true">
          <GradientASCII
            colors={['#5C0017', '#800020', '#8F7184', '#B6A0AE']}
            shape="horizon"
            characters=" .:-=+xX0S8#@"
            cellSize={isMobile ? 22 : 18}
            density={isMobile ? 0.62 : 0.72}
            glyphOpacity={isLight ? 0.48 : 0.78}
            gradientOpacity={isLight ? 0.36 : 0.65}
            glow={isLight ? 0.08 : 0.18}
            depthOfField={0.12}
            flicker={0.08}
            softness={0.65}
            scale={1.1}
            flow={0.35}
            speed={0.35}
            grain={0.04}
            variation={0.2}
            mouseInteraction
            scrambleRadius={0.1}
            clickEffect="wave"
            intro
            lightMode={isLight}
            dpr={isMobile ? 1.25 : 2}
          />
        </div>
        <div className="hero-scrim" aria-hidden="true" />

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
              accentColor="var(--primary-light)"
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

              <div className="neural-canvas-wrap holo-stage-wrap">
                <div className="holo-ambient-aura" aria-hidden="true" />
                <Suspense
                  fallback={
                    <HolographicFallback coreLabel={currentMode.coreLabel} />
                  }
                >
                  <HolographicNeuralScene
                    theme={theme}
                    activeMode={activeMode}
                    coreLabel={currentMode.coreLabel}
                  />
                </Suspense>
                <div className="holo-core-overlay" aria-hidden="true">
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
                    glowColor={idx % 2 === 0 ? 'burgundy' : 'deep'}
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
