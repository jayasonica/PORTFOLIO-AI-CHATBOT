import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  FolderOpen,
  Music,
  Pause,
  Play,
  Sparkles,
  Video
} from 'lucide-react';
import projectsData from '../data/projectsData';
import InteractiveStage from '../components/InteractiveStage';

const ragStages = [
  { id: 0, label: '01 Ingest', status: 'PDF text extraction & semantic chunking' },
  { id: 1, label: '02 Retrieve', status: 'Hybrid FAISS + BM25 + Cross-Encoder' },
  { id: 2, label: '03 Answer', status: 'Ollama context-aware LLM synthesis' }
];

const sentimentPresets = [
  {
    key: 'positive',
    label: 'Positive',
    pos: 88,
    neu: 32,
    neg: 12,
    output: 'Positive Sentiment · NER Extracted'
  },
  {
    key: 'neutral',
    label: 'Neutral',
    pos: 36,
    neu: 82,
    neg: 24,
    output: 'Neutral Sentiment · Balanced Review'
  },
  {
    key: 'negative',
    label: 'Negative',
    pos: 16,
    neu: 28,
    neg: 86,
    output: 'Negative Sentiment · Issue Flagged'
  }
];

const trackoraTabs = [
  { key: 'audio', label: 'AUDIO', subtitle: 'AUDIO TRACK COLLECTION', icon: Music },
  { key: 'video', label: 'VIDEO', subtitle: 'VIDEO TRACK COLLECTION', icon: Video },
  { key: 'library', label: 'LIBRARY', subtitle: 'UNIFIED KARAOKE VAULT', icon: FolderOpen }
];

function ProjectVisual({ index }) {
  const [ragStage, setRagStage] = useState(1);
  const [sentimentIdx, setSentimentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [trackTab, setTrackTab] = useState(2);

  const currentSentiment = sentimentPresets[sentimentIdx];
  const currentTrackMode = trackoraTabs[trackTab];

  return (
    <InteractiveStage
      className={`project-visual project-visual-${index + 1}`}
      intensity={5}
    >
      <span className="hud-corner tl" aria-hidden="true" />
      <span className="hud-corner tr" aria-hidden="true" />
      <span className="hud-corner bl" aria-hidden="true" />
      <span className="hud-corner br" aria-hidden="true" />

      <div className="visual-top">
        <div className="visual-top-window">
          <span className="visual-window-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>PROJECT VISUALIZATION</span>
        </div>
        <span>0{index + 1} / 03</span>
      </div>

      {index === 0 && (
        <div className="rag-visual">
          <div className={`visual-document ${ragStage === 0 ? 'is-highlighted' : ''}`}>
            <span className="visual-icon">PDF</span>

            <div className="document-lines" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </div>

            <span>DOCUMENT</span>
          </div>

          <div className="visual-connector" aria-hidden="true">
            <ArrowDown size={15} />
          </div>

          <div className={`visual-engine ${ragStage === 1 ? 'is-highlighted' : ''}`}>
            <span>AI</span>
            <strong>RETRIEVAL ENGINE</strong>
            <small>FAISS · BM25 · RERANKING</small>
          </div>

          <div className="visual-connector" aria-hidden="true">
            <ArrowDown size={15} />
          </div>

          <div className={`visual-answer ${ragStage === 2 ? 'is-highlighted' : ''}`}>
            <span aria-hidden="true">
              <Sparkles size={19} />
            </span>
            <div>
              <strong>GENERATED ANSWER</strong>
              <small>Context-aware response</small>
            </div>
          </div>

          <div className="visual-interactive-bar" role="tablist" aria-label="RAG pipeline stages">
            {ragStages.map((stage) => (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={ragStage === stage.id}
                className={`visual-chip-btn ${ragStage === stage.id ? 'is-active' : ''}`}
                onClick={() => setRagStage(stage.id)}
              >
                {stage.label}
              </button>
            ))}
          </div>
          <p className="visual-status-readout">{ragStages[ragStage].status}</p>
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

            <div className="visual-interactive-bar compact" role="tablist" aria-label="Sample review sentiment">
              {sentimentPresets.map((preset, idx) => (
                <button
                  key={preset.key}
                  type="button"
                  role="tab"
                  aria-selected={sentimentIdx === idx}
                  className={`visual-chip-btn ${sentimentIdx === idx ? 'is-active' : ''}`}
                  onClick={() => setSentimentIdx(idx)}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="sentiment-bars">
            <div>
              <span>Positive</span>
              <div className="sentiment-bar-track">
                <i
                  className="bar-positive"
                  style={{ width: `${currentSentiment.pos}%` }}
                />
              </div>
            </div>

            <div>
              <span>Neutral</span>
              <div className="sentiment-bar-track">
                <i
                  className="bar-neutral"
                  style={{ width: `${currentSentiment.neu}%` }}
                />
              </div>
            </div>

            <div>
              <span>Negative</span>
              <div className="sentiment-bar-track">
                <i
                  className="bar-negative"
                  style={{ width: `${currentSentiment.neg}%` }}
                />
              </div>
            </div>
          </div>

          <div className="sentiment-result">
            <span>OUTPUT</span>
            <strong>{currentSentiment.output}</strong>
          </div>
        </div>
      )}

      {index === 2 && (
        <div className="trackora-visual">
          <div className="trackora-player">
            <div className="trackora-cover">T</div>

            <div className="trackora-track">
              <strong>TRACKORA</strong>
              <span>{currentTrackMode.subtitle}</span>
            </div>

            <button
              type="button"
              className="trackora-play"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause waveform preview' : 'Play waveform preview'}
            >
              {isPlaying ? (
                <Pause size={14} fill="currentColor" />
              ) : (
                <Play size={14} fill="currentColor" />
              )}
            </button>
          </div>

          <div className={`waveform ${isPlaying ? 'is-playing' : ''}`} aria-hidden="true">
            {Array.from({ length: 30 }, (_, i) => (
              <i
                key={i}
                style={{
                  '--wave-height': `${18 + ((i * 19) % 44)}px`,
                  '--wave-delay': `${(i % 7) * 0.12}s`
                }}
              />
            ))}
          </div>

          <div className="trackora-controls" role="tablist" aria-label="Trackora media views">
            {trackoraTabs.map((tab, idx) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={trackTab === idx}
                  className={`trackora-tab-btn ${trackTab === idx ? 'is-active' : ''}`}
                  onClick={() => setTrackTab(idx)}
                >
                  <Icon size={12} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </InteractiveStage>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="section-atmosphere projects-atmosphere" aria-hidden="true" />
      <div className="section-container">
        <div className="section-header-split">
          <div className="section-heading">
            <span className="section-label">SELECTED WORK / 2026</span>
            <h2>Projects &amp; Technical Case Studies</h2>
          </div>

          <p className="section-subcopy">
            Practical applications built by combining AI concepts, software
            engineering, and problem-solving.
          </p>
        </div>

        <div className="projects-list">
          {projectsData.map((project, index) => (
            <motion.article
              className={`project-showcase project-showcase-${index + 1}`}
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="project-card-top">
                <span className="project-number">
                  0{index + 1} — SELECTED PROJECT
                </span>

                <span className="project-category">{project.category}</span>
              </div>

              <div className="project-main">
                <div className="project-intro">
                  <h3>{project.title}</h3>
                  <h4>{project.subtitle}</h4>
                  <p className="project-description">{project.description}</p>

                  <div className="project-role">
                    <strong>MY ROLE</strong>
                    <span>{project.role}</span>
                  </div>
                </div>

                <ProjectVisual index={index} />
              </div>

              <div className="project-details">
                <div className="project-panel project-problem">
                  <span className="detail-index">01 / CHALLENGE</span>
                  <h5>Problem</h5>
                  <p>{project.problem}</p>
                </div>

                <div className="project-panel project-solution">
                  <span className="detail-index">02 / APPROACH</span>
                  <h5>Solution</h5>
                  <p>{project.solution}</p>
                </div>
              </div>

              <div className="project-lower">
                <div className="project-panel project-features">
                  <span className="detail-index">WHAT IT DOES</span>
                  <h5>Core Capabilities</h5>

                  <ul>
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-panel project-workflow">
                  <span className="detail-index">HOW IT WORKS</span>
                  <h5>System Workflow</h5>

                  <div className="workflow-list">
                    {project.workflow.map((step, stepIndex) => (
                      <div className="workflow-step" key={step}>
                        <span>{String(stepIndex + 1).padStart(2, '0')}</span>
                        <strong>{step}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="project-panel project-technologies">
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
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
