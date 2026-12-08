
import experienceData from '../data/experienceData';

export default function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-label">PROFESSIONAL EXPERIENCE</span>
          <h2>Internship & Professional Development</h2>
          <p>
            Practical exposure to Artificial Intelligence and
            Machine Learning development.
          </p>
        </div>

        <div className="experience-list">
          {experienceData.map((experience, index) => (
            <article className="experience-card" key={experience.company}>
              <div className="experience-top">
                <span className="experience-number">
                  INTERNSHIP 0{index + 1}
                </span>
                <span className="experience-period">
                  {experience.period}
                </span>
              </div>

              <h3>{experience.role}</h3>
              <h4>{experience.company}</h4>

              <p className="experience-domain">
                {experience.domain}
              </p>

              <p>{experience.description}</p>

              <h5>Professional Development</h5>
              <ul>
                {experience.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h5>Technical Focus Areas</h5>
              <div className="skill-list">
                {experience.technologies.map((technology) => (
                  <span className="skill-tag" key={technology}>
                    {technology}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
