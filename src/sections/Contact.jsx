import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, MapPin } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/SocialLinks';
import InteractiveStage from '../components/InteractiveStage';
import personalData from '../data/personalData';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const contactLinks = [
    {
      label: 'Email',
      value: personalData.email,
      href: `mailto:${personalData.email}`,
      icon: Mail
    },
    {
      label: 'LinkedIn',
      value: 'Connect on LinkedIn',
      href: personalData.linkedin,
      icon: LinkedInIcon
    },
    {
      label: 'GitHub',
      value: 'Explore my repositories',
      href: personalData.github,
      icon: GitHubIcon
    }
  ];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="section-atmosphere contact-atmosphere" aria-hidden="true" />
      <div className="section-container">
        <div className="section-heading">
          <span className="section-label">GET IN TOUCH</span>
          <h2>Let&apos;s Connect &amp; Collaborate</h2>
          <p>
            Interested in AI, Machine Learning, Generative AI, and building
            meaningful technology solutions? Feel free to connect with me.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <InteractiveStage className="contact-banner" intensity={3}>
            <span className="hud-corner tl" aria-hidden="true" />
            <span className="hud-corner tr" aria-hidden="true" />
            <span className="hud-corner bl" aria-hidden="true" />
            <span className="hud-corner br" aria-hidden="true" />

            <div className="contact-message">
              <div className="contact-beacon">
                <span className="hero-status-dot" aria-hidden="true" />
                <span>AI / ML &amp; DATA SCIENCE COLLABORATION</span>
              </div>

              <h3>Let&apos;s Build Something Intelligent</h3>
              <p>
                I am interested in connecting with developers, technology
                enthusiasts, and professionals working in AI, Machine Learning,
                Data Science, and software engineering.
              </p>

              <div className="contact-meta-chips">
                <span className="contact-location">
                  <MapPin size={15} aria-hidden="true" />
                  {personalData.location}
                </span>
              </div>

              <div className="contact-cta-row">
                <a
                  className="btn btn-primary"
                  href={`mailto:${personalData.email}`}
                >
                  <Mail size={16} aria-hidden="true" />
                  <span>Send an Email</span>
                </a>

                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={handleCopyEmail}
                >
                  {copied ? (
                    <>
                      <Check size={16} aria-hidden="true" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="contact-links">
              {contactLinks.map(({ label, value, href, icon: Icon }) => (
                <a
                  className="contact-link-card"
                  href={href}
                  key={label}
                  target={label === 'Email' ? '_self' : '_blank'}
                  rel="noreferrer"
                >
                  <div className="contact-link-left">
                    <span className="contact-link-icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <div className="contact-link-text">
                      <span>{label}</span>
                      <strong>{value}</strong>
                    </div>
                  </div>

                  <ArrowUpRight className="contact-arrow" size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </InteractiveStage>
        </motion.div>

        <div className="career-objective">
          <span className="section-label">CAREER OBJECTIVE</span>
          <p>{personalData.careerObjective}</p>
        </div>
      </div>
    </section>
  );
}
