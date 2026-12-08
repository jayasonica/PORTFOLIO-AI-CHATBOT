
import personalData from '../data/personalData';

export default function Contact() {
  const contactLinks = [
    {
      label: 'Email',
      value: personalData.email,
      href: `mailto:${personalData.email}`
    },
    {
      label: 'LinkedIn',
      value: 'Connect on LinkedIn',
      href: personalData.linkedin
    },
    {
      label: 'GitHub',
      value: 'Explore my repositories',
      href: personalData.github
    }
  ];

  return (
    <section id="contact" className="section contact-section">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-label">GET IN TOUCH</span>
          <h2>Let's Connect & Collaborate</h2>
          <p>
            Interested in AI, Machine Learning, Generative AI,
            and building meaningful technology solutions?
            Feel free to connect with me.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-message">
            <h3>Let's Build Something Intelligent</h3>
            <p>
              I am interested in connecting with developers,
              technology enthusiasts, and professionals working
              in AI, Machine Learning, Data Science, and software
              engineering.
            </p>

            <p className="contact-location">
              Location: {personalData.location}
            </p>
          </div>

          <div className="contact-links">
            {contactLinks.map((link) => (
              <a
                className="contact-link-card"
                href={link.href}
                key={link.label}
                target={link.label === 'Email' ? '_self' : '_blank'}
                rel="noreferrer"
              >
                <span>{link.label}</span>
                <strong>{link.value}</strong>
                <span className="contact-arrow">↗</span>
              </a>
            ))}
          </div>
        </div>

        <div className="career-objective">
          <span className="section-label">CAREER OBJECTIVE</span>
          <p>{personalData.careerObjective}</p>
        </div>
      </div>
    </section>
  );
}
