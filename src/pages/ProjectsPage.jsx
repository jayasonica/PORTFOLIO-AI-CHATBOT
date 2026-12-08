import { useState } from 'react';
import { motion } from 'framer-motion';
import projectsData from '../data/projectsData';
import ProjectVisual from '../components/ProjectVisual';
import InteractiveStage from '../components/InteractiveStage';
import SplitText from '../components/motion/SplitText';
import PageTransition from '../components/motion/PageTransition';

const projectCategories = [
  'All',
  'Generative AI',
  'Machine Learning',
  'Application Development'
];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeWorkflowMap, setActiveWorkflowMap] = useState({});

  const visibleProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <PageTransition>
      <section className="section page-hero-section projects-section">
        <div className="section-atmosphere projects-atmosphere" aria-hidden="true" />
        <div className="section-container">
          <div className="page-header-block">
            <span className="section-label">SELECTED WORK / 2026</span>
            <SplitText
              tag="h1"
              text="Projects & Technical Case Studies"
              className="page-title"
              effect="rise"
              splitType="chars"
              delay={28}
              duration={0.85}
              trigger="load"
              hoverEffect="lift"
              accentColor="var(--primary)"
              textAlign="left"
            />
            <p className="section-subcopy">
              Practical applications built by combining AI concepts, software
              engineering, and problem-solving.
            </p>
          </div>

          <div className="skills-filter-bar" role="tablist" aria-label="Filter projects by category">
            {projectCategories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`skills-filter-btn ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      className="skills-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span>{category}</span>
                </button>
              );
            })}
          </div>

          <div className="projects-list">
            {visibleProjects.map((project) => {
              const originalIndex = projectsData.findIndex(
                (p) => p.id === project.id
              );
              const activeStep = activeWorkflowMap[project.id] ?? 0;

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.45 }}
                >
                  <InteractiveStage
                    as="article"
                    className={`project-showcase project-showcase-${originalIndex + 1} holo-project-card`}
                    intensity={2}
                  >
                    <span className="hud-corner tl" aria-hidden="true" />
                    <span className="hud-corner tr" aria-hidden="true" />
                  <div className="project-card-top">
                    <span className="project-number">
                      0{originalIndex + 1} — SELECTED PROJECT
                    </span>

                    <span className="project-category">{project.category}</span>
                  </div>

                  <div className="project-main">
                    <div className="project-intro">
                      <h2>{project.title}</h2>
                      <h4>{project.subtitle}</h4>
                      <p className="project-description">
                        {project.description}
                      </p>

                      <div className="project-role">
                        <strong>MY ROLE</strong>
                        <span>{project.role}</span>
                      </div>
                    </div>

                    <ProjectVisual index={originalIndex} />
                  </div>

                  <div className="project-details">
                    <div className="project-panel project-problem">
                      <span className="detail-index">01 / PROBLEM STATEMENT</span>
                      <h5>Problem</h5>
                      <p>{project.problem}</p>
                    </div>

                    <div className="project-panel project-solution">
                      <span className="detail-index">02 / SOLUTION APPROACH</span>
                      <h5>Solution</h5>
                      <p>{project.solution}</p>
                    </div>
                  </div>

                  <div className="project-lower">
                    <div className="project-panel project-features">
                      <span className="detail-index">IMPORTANT FEATURES</span>
                      <h5>Core Capabilities</h5>

                      <ul>
                        {project.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="project-panel project-workflow">
                      <span className="detail-index">ARCHITECTURE &amp; WORKFLOW</span>
                      <h5>System Workflow</h5>

                      <div className="workflow-list">
                        {project.workflow.map((step, stepIndex) => (
                          <button
                            type="button"
                            className={`workflow-step workflow-step-btn ${
                              activeStep === stepIndex ? 'is-active' : ''
                            }`}
                            key={step}
                            onClick={() =>
                              setActiveWorkflowMap((prev) => ({
                                ...prev,
                                [project.id]: stepIndex
                              }))
                            }
                            onMouseEnter={() =>
                              setActiveWorkflowMap((prev) => ({
                                ...prev,
                                [project.id]: stepIndex
                              }))
                            }
                          >
                            <span>
                              {String(stepIndex + 1).padStart(2, '0')}
                            </span>
                            <strong>{step}</strong>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="project-panel project-technologies">
                    <div>
                      <span className="detail-index">TECHNOLOGIES USED</span>
                      <h5>Technology Stack</h5>
                    </div>

                    <div className="skill-list">
                      {project.technologies.map((technology) => (
                        <span className="skill-tag" key={technology}>
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="project-focus">
                    <span>ENGINEERING FOCUS</span>
                    <p>{project.focus}</p>
                  </div>
                  </InteractiveStage>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
