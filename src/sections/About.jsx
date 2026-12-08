import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Cpu, Lightbulb, Target } from 'lucide-react';
import personalData from '../data/personalData';
import InteractiveStage from '../components/InteractiveStage';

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
    label: 'Implementation',
    detail: 'Building end-to-end applications across Python, ML/LLM backends, and UI.'
  },
  {
    code: '04',
    label: 'Evaluation',
    detail: 'Testing, iterating, and refining reliability and practical usability.'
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

export default function About() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="about" className="section about-section">
      <div className="section-atmosphere about-atmosphere" aria-hidden="true" />
      <div className="section-container">
        <div className="section-header-split">
          <div className="section-heading">
            <span className="section-label">ABOUT ME</span>
            <h2>Engineering Intelligent Systems Through Practical Innovation</h2>
          </div>

          <p className="section-subcopy">
            My journey in Artificial Intelligence and Data Science
          </p>
        </div>

        <div className="about-editorial">
          <motion.div
            className="about-narrative"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <span className="about-kicker">Who I Am</span>

            <p>{personalData.summary}</p>

            <p>
              I actively explore emerging technologies and work across the
              development lifecycle — from understanding a problem and designing
              an architecture to implementing, testing, and improving an
              application.
            </p>

            <blockquote className="about-philosophy">
              <h4>Learn by Building</h4>
              <p>{personalData.philosophy}</p>
            </blockquote>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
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
                <h3>Current Technical Focus</h3>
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
          </motion.div>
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
  );
}
