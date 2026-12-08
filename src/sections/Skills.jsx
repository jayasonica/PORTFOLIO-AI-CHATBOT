
import skillsData from '../data/skillsData';

export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-label">TECHNICAL EXPERTISE</span>
          <h2>Technical Capabilities & Skills</h2>
          <p>
            Technologies, tools, and engineering concepts I explore
            and use to develop applications.
          </p>
        </div>

        <div className="skills-grid">
          {skillsData.map((group, index) => (
            <article className="skill-card" key={group.category}>
              <div className="skill-card-header">
                <span className="skill-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{group.category}</h3>
              </div>

              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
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
