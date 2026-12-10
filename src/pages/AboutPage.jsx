import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  Cpu,
  GraduationCap,
  Lightbulb,
  MapPin,
  Target
} from 'lucide-react';
import personalData from '../data/personalData';
import InteractiveStage from '../components/InteractiveStage';
import SplitText from '../components/motion/SplitText';
import { GlowCard } from '../components/ui/spotlight-card';
import PageTransition from '../components/motion/PageTransition';

const principles = [
  {
    title: 'Learning',
    icon: BookOpen,
    description:
      'Understand the fundamentals before implementing advanced technologies.'
  },
  {
    title: 'Engineering',
    icon: Cpu,
    description:
      'Focus on clean architecture, practical implementation, and maintainable code.'
  },
  {
    title: 'Innovation',
    icon: Lightbulb,
    description:
      'Explore emerging AI technologies and convert concepts into working applications.'
  },
  {
    title: 'Problem Solving',
    icon: Target,
    description:
      'Build applications around real-world requirements rather than technology alone.'
  }
];

const lifecycleSteps = [
  {
    code: '01',
    label: 'Problem',
    detail: 'Understanding real-world requirements and defining measurable objectives.'
  },
  {
    code: '02',
    label: 'Architecture',
    detail: 'Designing clean data pipelines, model workflows, and modular software systems.'
  },
  {
    code: '03',
    label: 'Execution',
    detail: 'Building end-to-end applications across Python, ML/LLM backends, and UI.'
  },
  {
    code: '04',
    label: 'Evaluation',
    detail: 'Testing, iterating, and refining reliability and practical usability.'
  }
];

const learningJourney = [
  {
    phase: 'PHASE 01',
    title: 'Computer Science & Programming Foundations',
    detail:
      'Building core proficiency in Python, C, Java, JavaScript, and SQL alongside clean software architecture principles.'
  },
  {
    phase: 'PHASE 02',
    title: 'Data Analytics & Business Intelligence',
    detail:
      'Working with Pandas, NumPy, exploratory data analysis, Power BI, and Tableau to transform raw data into clear insights.'
  },
  {
    phase: 'PHASE 03',
    title: 'Machine Learning, NLP & Computer Vision',
    detail:
      'Implementing supervised learning, TF-IDF, Scikit-learn, PyTorch, TensorFlow, BERT, OpenCV, and YOLO.'
  },
  {
    phase: 'PHASE 04',
    title: 'Generative AI, LLMs & RAG Systems',
    detail:
      'Designing Retrieval-Augmented Generation architectures with FAISS, BM25, Cross-Encoder reranking, and Ollama.'
  }
];

const focusAreas = [
  'Generative AI and Large Language Models',
  'Transformer Architecture and Attention Mechanisms',
  'Retrieval-Augmented Generation',
  'FAISS and Vector Similarity Search',
  'Machine Learning and Deep Learning',
  'NLP and Text Processing',
  'Computer Vision and Image Recognition',
  'Data Analytics and Business Intelligence',
  'Power BI and Tableau',
  'Full-Stack AI Application Development',
  'Python Backend Development and API Integration'
];

export default function AboutPage() {
  const [activeStep, setActiveStep] = useState(0);
  const { education } = personalData;
  const cgpaNumeric = parseFloat(education.cgpa) || 8.42;
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference * (1 - cgpaNumeric / 10);

  return (
    <PageTransition>
      {/* PAGE HEADER & OVERVIEW */}
      <section className="section page-hero-section">
        <div className="section-atmosphere about-atmosphere" aria-hidden="true" />
        <div className="section-container">
          <div className="page-header-block">
            <span className="section-label">ABOUT ME</span>
            <SplitText
              tag="h1"
              text="Engineering Intelligent Systems Through Practical Innovation"
              className="page-title"
              effect="rise"
              splitType="words, chars"
              delay={22}
              duration={0.85}
              trigger="load"
              hoverEffect="lift"
              accentColor="var(--primary)"
              textAlign="left"
            />
            <div className="page-header-meta">
              <span className="contact-location">
                <MapPin size={14} aria-hidden="true" />
                {personalData.location}
              </span>
              <span className="hero-designation-chip">
                {education.status}
              </span>
            </div>
          </div>

          <div className="about-editorial">
            <motion.div
              className="about-narrative"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <span className="about-kicker">Who I Am</span>
              <p>
                AI &amp; Data Science Engineer specializing in Artificial
                Intelligence, Machine Learning, Natural Language Processing and
                Generative AI. Experienced in exploring and applying technologies
                such as Transformer Architectures, Large Language Models (LLMs),
                Retrieval-Augmented Generation (RAG), Vector Databases, Computer
                Vision, Business Intelligence, and Intelligent Automation.
              </p>
              <p>
                Focused on developing practical, scalable, and intelligent
                software solutions by translating theoretical concepts into
                real-world applications. Involved throughout the software
                development lifecycle, from problem analysis and system
                architecture design to implementation, testing, and continuous
                improvement.
              </p>

              <blockquote className="about-philosophy">
                <h4>Learn by Building</h4>
                <p>{personalData.philosophy}</p>
              </blockquote>

              <div className="career-objective" style={{ marginTop: 12 }}>
                <span className="section-label">CAREER OBJECTIVE</span>
                <p>{personalData.careerObjective}</p>
              </div>
            </motion.div>

            <InteractiveStage as="aside" className="about-focus-panel" intensity={4}>
              <div className="lifecycle-console">
                <div className="about-focus-header">
                  <h3>Engineering Lifecycle</h3>
                  <span>INTERACTIVE FLOW</span>
                </div>

                <div className="lifecycle-steps" role="tablist" aria-label="Development Lifecycle">
                  {lifecycleSteps.map((step, idx) => (
                    <button
                      key={step.code}
                      type="button"
                      role="tab"
                      aria-selected={activeStep === idx}
                      className={`lifecycle-step-btn ${activeStep === idx ? 'is-active' : ''}`}
                      onClick={() => setActiveStep(idx)}
                      onMouseEnter={() => setActiveStep(idx)}
                    >
                      <span>{step.code}</span>
                      <strong>{step.label}</strong>
                    </button>
                  ))}
                </div>

                <p className="lifecycle-detail">
                  {lifecycleSteps[activeStep].detail}
                </p>
              </div>

              <div className="about-focus-divider" />

              <div className="about-focus-header">
                <h3>Technical Areas of Interest</h3>
                <span>{focusAreas.length} AREAS</span>
              </div>

              <div className="focus-list">
                {focusAreas.map((area) => (
                  <span className="focus-item" key={area}>
                    {area}
                  </span>
                ))}
              </div>
            </InteractiveStage>
          </div>
        </div>
      </section>

      {/* EDUCATION DOSSIER */}
      <section className="section section-alt">
        <div className="section-atmosphere education-atmosphere" aria-hidden="true" />
        <div className="section-container">
          <div className="section-heading">
            <span className="section-label">ACADEMIC BACKGROUND</span>
            <h2>Education</h2>
            <p>
              My academic foundation in Artificial Intelligence and Data Science.
            </p>
          </div>

          <InteractiveStage as="article" className="education-dossier" intensity={4}>
            <span className="hud-corner tl" aria-hidden="true" />
            <span className="hud-corner tr" aria-hidden="true" />
            <span className="hud-corner bl" aria-hidden="true" />
            <span className="hud-corner br" aria-hidden="true" />

            <div className="education-identity">
              <div className="education-badge">
                <GraduationCap size={15} aria-hidden="true" />
                <span>{education.status}</span>
              </div>

              <h3>
                {education.degree} – {education.specialization}
              </h3>

              <h4>{education.institution}</h4>
              <p className="education-short">{education.shortName}</p>
            </div>

            <div className="education-telemetry">
              <div className="cgpa-gauge" aria-label={`CGPA ${education.cgpa} out of 10`}>
                <svg viewBox="0 0 92 92" className="cgpa-ring">
                  <circle
                    cx="46"
                    cy="46"
                    r={radius}
                    className="cgpa-ring-track"
                  />
                  <motion.circle
                    cx="46"
                    cy="46"
                    r={radius}
                    className="cgpa-ring-progress"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    whileInView={{ strokeDashoffset: targetOffset }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
                <div className="cgpa-gauge-label">
                  <strong>{education.cgpa}</strong>
                  <span>CGPA</span>
                </div>
              </div>

              <div className="education-stats">
                <div className="education-stat">
                  <span>Degree</span>
                  <strong>{education.degree}</strong>
                </div>

                <div className="education-stat">
                  <span>Specialization</span>
                  <strong>AI &amp; DS</strong>
                </div>
              </div>
            </div>
          </InteractiveStage>
        </div>
      </section>

      {/* LEARNING JOURNEY & PRINCIPLES */}
      <section className="section">
        <div className="section-container">
          <div className="section-header-split">
            <div className="section-heading">
              <span className="section-label">LEARNING JOURNEY</span>
              <h2>Continuous Growth Across AI &amp; Engineering</h2>
            </div>

            <Link to="/skills" className="btn btn-outline">
              <span>Inspect Technical Stack</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="journey-grid">
            {learningJourney.map((item, idx) => (
              <motion.div
                key={item.phase}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
              >
                <GlowCard
                  customSize
                  glowColor={idx % 2 === 0 ? 'burgundy' : 'deep'}
                  className="journey-card"
                >
                  <span className="detail-index">{item.phase}</span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </GlowCard>
              </motion.div>
            ))}
          </div>

          <div className="principles-strip">
            {principles.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <motion.article
                  className="principle-item"
                  key={principle.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                >
                  <div className="principle-head">
                    <span className="principle-number">0{index + 1}</span>
                    <span className="principle-icon" aria-hidden="true">
                      <Icon size={16} />
                    </span>
                  </div>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
