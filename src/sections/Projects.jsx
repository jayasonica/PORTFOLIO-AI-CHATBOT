
import projectsData from '../data/projectsData';

function ProjectVisual({ index }) {
  return (
    <div className={`project-visual project-visual-${index + 1}`}>
      <div className="visual-top">
        <span>PROJECT VISUALIZATION</span>
        <span>0{index + 1} / 03</span>
      </div>

      {index === 0 && (
        <div className="rag-visual">
          <div className="visual-document">
            <span className="visual-icon">PDF</span>

            <div className="document-lines">
              <i />
              <i />
              <i />
              <i />
            </div>

            <span>DOCUMENT</span>
          </div>

          <div className="visual-connector">↓</div>

          <div className="visual-engine">
            <span>AI</span>
            <strong>RETRIEVAL ENGINE</strong>
            <small>FAISS · BM25 · RERANKING</small>
          </div>

          <div className="visual-connector">↓</div>

          <div className="visual-answer">
            <span>✦</span>
            <div>
              <strong>GENERATED ANSWER</strong>
              <small>Context-aware response</small>
            </div>
          </div>
        </div>
      )}

      {index === 1 && (
        <div className="sentiment-visual">
          <div className="sentiment-heading">
            <span>REVIEW ANALYSIS</span>
            <span>NLP SYSTEM</span>
          </div>

          <div className="sentiment-score">
            <div>
              <strong>AI</strong>
              <span>SENTIMENT ENGINE</span>
            </div>

            <span className="sentiment-pulse">✦</span>
          </div>

          <div className="sentiment-bars">
            <div>
              <span>Positive</span>
              <i className="bar-positive" />
            </div>

            <div>
              <span>Neutral</span>
              <i className="bar-neutral" />
            </div>

            <div>
              <span>Negative</span>
              <i className="bar-negative" />
            </div>
          </div>

          <div className="sentiment-result">
            <span>OUTPUT</span>
            <strong>Customer Insights</strong>
          </div>
        </div>
      )}

      {index === 2 && (
        <div className="trackora-visual">
          <div className="trackora-player">
            <div className="trackora-cover">T</div>

            <div className="trackora-track">
              <strong>TRACKORA</strong>
              <span>YOUR MEDIA LIBRARY</span>
            </div>

            <span className="trackora-play">▶</span>
          </div>

          <div className="waveform">
            {Array.from({ length: 35 }, (_, i) => (
              <i
                key={i}
                style={{
                  '--wave-height': `${20 + ((i * 17) % 65)}px`
                }}
              />
            ))}
          </div>

          <div className="trackora-controls">
            <span>♫ AUDIO</span>
            <span>▣ VIDEO</span>
            <span>▤ LIBRARY</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-label">SELECTED WORK / 2026</span>

          <h2>Projects & Technical Case Studies</h2>

          <p>
            Practical applications built by combining AI concepts,
            software engineering, and problem-solving.
          </p>
        </div>

        <div className="projects-list">
          {projectsData.map((project, index) => (
            <article
              className={`project-card project-card-${index + 1}`}
              key={project.id}
            >
              <div className="project-card-top">
                <span className="project-number">
                  0{index + 1} — SELECTED PROJECT
                </span>

                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <div className="project-main">
                <div className="project-intro">
                  <h3>{project.title}</h3>

                  <h4>{project.subtitle}</h4>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-role">
                    <strong>MY ROLE</strong>
                    <span>{project.role}</span>
                  </div>
                </div>

                <ProjectVisual index={index} />
              </div>

              <div className="project-details">
                <div className="project-problem">
                  <span className="detail-index">01 / CHALLENGE</span>
                  <h5>Problem</h5>
                  <p>{project.problem}</p>
                </div>

                <div className="project-solution">
                  <span className="detail-index">02 / APPROACH</span>
                  <h5>Solution</h5>
                  <p>{project.solution}</p>
                </div>
              </div>

              <div className="project-lower">
                <div className="project-features">
                  <span className="detail-index">WHAT IT DOES</span>
                  <h5>Core Capabilities</h5>

                  <ul>
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-workflow">
                  <span className="detail-index">HOW IT WORKS</span>
                  <h5>System Workflow</h5>

                  <div className="workflow-list">
                    {project.workflow.map((step, stepIndex) => (
                      <div className="workflow-step" key={step}>
                        <span>
                          {String(stepIndex + 1).padStart(2, '0')}
                        </span>

                        <strong>{step}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="project-technologies">
                <div>
                  <span className="detail-index">BUILT WITH</span>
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
