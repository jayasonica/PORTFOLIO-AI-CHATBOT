
import personalData from '../data/personalData';
import SocialLinks from '../components/SocialLinks';

export default function Hero() {
  return (
    <section id="home" className="hero section container">
      <div className="hero-container">
        <div className="hero-content">
          <span className="hero-label">
            AI & DATA SCIENCE ENGINEERING
          </span>

          <h1>
            Hi, I'm <span>{personalData.firstName}</span>
          </h1>

          <h2>{personalData.role}</h2>

          <p className="hero-headline">
            {personalData.headline}
          </p>

          <p className="hero-tagline">
            {personalData.tagline}
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              Explore My Projects
            </a>

            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>

          <SocialLinks />
        </div>

        <div className="hero-visual">
          <div className="hero-orb">
            <div className="orb-ring orb-ring-one" />
            <div className="orb-ring orb-ring-two" />
            <div className="orb-core">AI</div>
          </div>
        </div>
      </div>
    </section>
  );
}
