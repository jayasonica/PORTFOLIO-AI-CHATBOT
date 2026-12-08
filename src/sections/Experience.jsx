import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';
import experienceData from '../data/experienceData';
import InteractiveStage from '../components/InteractiveStage';

export default function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <div className="section-atmosphere experience-atmosphere" aria-hidden="true" />
      <div className="section-container">
        <div className="section-heading">
          <span className="section-label">PROFESSIONAL EXPERIENCE</span>
          <h2>Internship &amp; Professional Development</h2>
          <p>
            Practical exposure to Artificial Intelligence and Machine Learning
            development.
          </p>
        </div>

        <div className="experience-timeline">
          <div className="timeline-spine-pulse" aria-hidden="true" />

          {experienceData.map((experience, index) => (
            <motion.article
              className="timeline-entry"
              key={experience.company}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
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
                        {experience.type} 0{index + 1}
                      </span>
                      <span className="timeline-status">
                        <Activity size={12} aria-hidden="true" />
                        AI / ML TRACK
                      </span>
                    </div>
                    <h3>{experience.role}</h3>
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
                      <h5>Professional Development</h5>
                      <ul className="timeline-list">
                        {experience.responsibilities.map((item) => (
                          <li key={item}>{item}</li>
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
                    </div>
                  </div>
                </div>
              </InteractiveStage>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
