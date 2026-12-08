import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import personalData from '../data/personalData';
import InteractiveStage from '../components/InteractiveStage';

export default function Education() {
  const { education } = personalData;
  const cgpaNumeric = parseFloat(education.cgpa) || 8.42;
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference * (1 - cgpaNumeric / 10);

  return (
    <section id="education" className="section education-section">
      <div className="section-atmosphere education-atmosphere" aria-hidden="true" />
      <div className="section-container">
        <div className="section-heading">
          <span className="section-label">ACADEMIC BACKGROUND</span>
          <h2>Education</h2>
          <p>
            My academic foundation in Artificial Intelligence and Data Science.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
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
        </motion.div>
      </div>
    </section>
  );
}
