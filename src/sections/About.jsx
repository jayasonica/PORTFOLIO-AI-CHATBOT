
import personalData from '../data/personalData';

export default function About() {
  const principles = [
    {
      title: 'Learning',
      description:
        'Understand the fundamentals before implementing advanced technologies.'
    },
    {
      title: 'Engineering',
      description:
        'Focus on clean architecture, practical implementation, and maintainable code.'
    },
    {
      title: 'Innovation',
      description:
        'Explore emerging AI technologies and convert concepts into working applications.'
    },
    {
      title: 'Problem Solving',
      description:
        'Build applications around real-world requirements rather than technology alone.'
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

  return (
    <section id="about" className="section about-section">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-label">ABOUT ME</span>
          <h2>Engineering Intelligent Systems Through Practical Innovation</h2>
          <p>
            My journey in Artificial Intelligence and Data Science
          </p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>Who I Am</h3>
            <p>{personalData.summary}</p>

            <p>
              I actively explore emerging technologies and work
              across the development lifecycle — from understanding
              a problem and designing an architecture to implementing,
              testing, and improving an application.
            </p>

            <div className="about-philosophy">
              <h3>Learn by Building</h3>
              <p>{personalData.philosophy}</p>
            </div>
          </div>

          <div className="about-focus">
            <h3>Current Technical Focus</h3>
            <div className="focus-list">
              {focusAreas.map((area) => (
                <span className="focus-item" key={area}>
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="principles-grid">
          {principles.map((principle, index) => (
            <article className="principle-card" key={principle.title}>
              <span className="principle-number">
                0{index + 1}
              </span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
