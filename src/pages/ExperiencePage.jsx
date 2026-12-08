import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, ArrowUpRight, Briefcase, GraduationCap } from 'lucide-react';
import experienceData from '../data/experienceData';
import personalData from '../data/personalData';
import InteractiveStage from '../components/InteractiveStage';
import SplitText from '../components/motion/SplitText';
import SpotlightCard from '../components/motion/SpotlightCard';
import PageTransition from '../components/motion/PageTransition';

export default function ExperiencePage() {
  const [selectedResponsibility, setSelectedResponsibility] = useState(0);

  return (
    <PageTransition>
      <section className="section page-hero-section">
        <div className="section-atmosphere experience-atmosphere" aria-hidden="true" />
        <div className="section-container">
          <div className="page-header-block">
            <span className="section-label">PROFESSIONAL EXPERIENCE</span>
            <SplitText
              tag="h1"
              text="Internship & Engineering Timeline"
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
              Practical exposure to Artificial Intelligence, Machine Learning,
              and Generative AI software development.
            </p>
          </div>

          <div className="experience-timeline">
            <div className="timeline-spine-pulse" aria-hidden="true" />

            {experienceData.map((experience, index) => (
              <motion.article
                className="timeline-entry"
                key={experience.company}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
              >
                <div className="timeline-marker" aria-hidden="true">
                  <span />
                </div>

                <InteractiveStage className="timeline-panel" intensity={3}>
                  <span className="hud-corner tl" aria-hidden="true" />
                  <span className="hud-corner br" aria-hidden="true" />

                  <div className="timeline-header">
                    <div>
                      <div className="timeline-meta-pills">
                        <span className="timeline-type">
                          <Briefcase size={12} style={{ marginRight: 6, verticalAlign: 'middle' }} aria-hidden="true" />
                          {experience.type} 0{index + 1}
                        </span>
                        <span className="timeline-status">
                          <Activity size={12} aria-hidden="true" />
                          AI / ML TRACK
                        </span>
                      </div>
                      <h2>{experience.role}</h2>
                      <div className="timeline-company">
                        <span>{experience.company}</span>
                        <span className="timeline-domain">· {experience.domain}</span>
                      </div>
                    </div>

                    <span className="timeline-period">{experience.period}</span>
                  </div>

                  <div className="timeline-body">
                    <p className="timeline-description">{experience.description}</p>

                    <div className="timeline-columns">
                      <div className="timeline-block">
                        <h5>Professional Development &amp; Responsibilities</h5>
                        <ul className="timeline-interactive-list">
                          {experience.responsibilities.map((item, idx) => (
                            <li key={item}>
                              <button
                                type="button"
                                className={`timeline-item-btn ${
                                  selectedResponsibility === idx ? 'is-active' : ''
                                }`}
                                onClick={() => setSelectedResponsibility(idx)}
                                onMouseEnter={() => setSelectedResponsibility(idx)}
                              >
                                <span className="timeline-item-idx">
                                  {String(idx + 1).padStart(2, '0')}
                                </span>
                                <span>{item}</span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="timeline-block">
                        <h5>Technical Focus Areas</h5>
                        <div className="skill-list">
                          {experience.technologies.map((technology) => (
                            <span className="skill-tag" key={technology}>
                              {technology}
                            </span>
                          ))}
                        </div>

                        <div className="experience-applied-note">
                          <span className="detail-index">APPLIED IN PROJECTS</span>
                          <p>
                            Explore how these concepts are implemented across my
                            RAG and NLP systems.
                          </p>
                          <Link to="/projects" className="inline-route-link">
                            <span>View Projects</span>
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </InteractiveStage>
              </motion.article>
            ))}

            {/* Academic Foundation Entry on the Timeline */}
            <motion.article
              className="timeline-entry"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
            >
              <div className="timeline-marker" aria-hidden="true">
                <span />
              </div>

              <SpotlightCard className="timeline-panel timeline-academic-panel">
                <div className="timeline-header">
                  <div>
                    <div className="timeline-meta-pills">
                      <span className="timeline-type">
                        <GraduationCap size={12} style={{ marginRight: 6, verticalAlign: 'middle' }} aria-hidden="true" />
                        ACADEMIC TRACK
                      </span>
                    </div>
                    <h3>
                      {personalData.education.degree} – {personalData.education.specialization}
                    </h3>
                    <div className="timeline-company">
                      <span>{personalData.education.institution}</span>
                      <span className="timeline-domain">· {personalData.education.shortName}</span>
                    </div>
                  </div>

                  <span className="timeline-period">
                    CGPA {personalData.education.cgpa}
                  </span>
                </div>

                <div className="timeline-body">
                  <p className="timeline-description" style={{ marginBottom: 14 }}>
                    {personalData.education.status} focused on Artificial Intelligence,
                    Machine Learning, Data Science, and end-to-end software development.
                  </p>
                  <Link to="/about" className="inline-route-link">
                    <span>Read full academic &amp; engineering profile</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </SpotlightCard>
            </motion.article>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
