
import personalData from '../data/personalData';

export default function Education() {
  const education = personalData.education;

  return (
    <section id="education" className="section education-section">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-label">ACADEMIC BACKGROUND</span>
          <h2>Education</h2>
          <p>
            My academic foundation in Artificial Intelligence
            and Data Science.
          </p>
        </div>

        <article className="education-card">
          <div className="education-year">
            {education.status}
          </div>

          <h3>{education.degree} – {education.specialization}</h3>

          <h4>{education.institution}</h4>
          <p>{education.shortName}</p>

          <div className="education-stats">
            <div className="education-stat">
              <span>CGPA</span>
              <strong>{education.cgpa}</strong>
            </div>

            <div className="education-stat">
              <span>Degree</span>
              <strong>{education.degree}</strong>
            </div>

            <div className="education-stat">
              <span>Specialization</span>
              <strong>AI & DS</strong>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
