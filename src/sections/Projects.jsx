
import projectsData from '../data/projectsData';

export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-label">SELECTED WORK</span>
          <h2>Projects & Technical Case Studies</h2>
          <p>
            Practical applications built by combining AI concepts,
            software engineering, and problem-solving.
          </p>
        </div>

        <div className="projects-list">
          {projectsData.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-card-top">
                <span className="project-number">
                  PROJECT 0{project.id}
                </span>
                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <h3>{project.title}</h3>
              <h4>{project.subtitle}</h4>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-details">
                <div>
                  <h5>Problem</h5>
                  <p>{project.problem}</p>
                </div>

                <div>
                  <h5>Solution</h5>
                  <p>{project.solution}</p>
                </div>
              </div>

              <div className="project-role">
                <strong>Role:</strong> {project.role}
              </div>

              <div className="project-features">
                <h5>Core Capabilities</h5>
                <ul>
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>

              <div className="project-workflow">
                <h5>System Workflow</h5>
                <div className="workflow-list">
                  {project.workflow.map((step, index) => (
                    <span className="workflow-step" key={step}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      {step}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-technologies">
                <h5>Technology Stack</h5>
                <div className="skill-list">
                  {project.technologies.map((technology) => (
                    <span className="skill-tag" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-focus">
                <strong>Engineering Focus:</strong>
                <p>{project.focus}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
