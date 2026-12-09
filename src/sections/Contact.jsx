
import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Send,
  LoaderCircle
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/SocialLinks';
import InteractiveStage from '../components/InteractiveStage';
import personalData from '../data/personalData';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    subject: '',
    message: ''
  });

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
      // Clipboard API unavailable
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (sending) return;

    setSending(true);
    setStatus({ type: '', message: '' });

    try {
      const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceID || !templateID || !publicKey) {
        throw new Error('Email service configuration is missing.');
      }

      await emailjs.send(
        serviceID,
        templateID,
        {
          from_name: formData.from_name,
          from_email: formData.from_email,
          subject: formData.subject,
          message: formData.message
        },
        { publicKey }
      );

      setStatus({
        type: 'success',
        message: 'Your message has been sent successfully! Thank you for reaching out.'
      });

      setFormData({
        from_name: '',
        from_email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      console.error('EmailJS error:', error);

      setStatus({
        type: 'error',
        message: 'Unable to send your message. Please try again or contact me directly by email.'
      });
    } finally {
      setSending(false);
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

                  <ArrowUpRight
                    className="contact-arrow"
                    size={18}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </InteractiveStage>
        </motion.div>

        {/* EmailJS Contact Form */}
        <motion.div
          className="contact-form-wrapper"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <div className="contact-form-heading">
            <span className="section-label">SEND A MESSAGE</span>
            <h3>Have Something in Mind?</h3>
            <p>Fill in the details below. I'll get back to you soon.</p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-grid">
              <div className="contact-form-field">
                <label htmlFor="from_name">First Name</label>
                <input
                  id="from_name"
                  type="text"
                  name="from_name"
                  placeholder="Your first name"
                  value={formData.from_name}
                  onChange={handleChange}
                  required
                  maxLength={80}
                  autoComplete="given-name"
                />
              </div>

              <div className="contact-form-field">
                <label htmlFor="from_email">Email Address</label>
                <input
                  id="from_email"
                  type="email"
                  name="from_email"
                  placeholder="your@email.com"
                  value={formData.from_email}
                  onChange={handleChange}
                  required
                  maxLength={254}
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="contact-form-field">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                type="text"
                name="subject"
                placeholder="What would you like to discuss?"
                value={formData.subject}
                onChange={handleChange}
                required
                maxLength={150}
              />
            </div>

            <div className="contact-form-field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                maxLength={3000}
              />
            </div>

            {status.message && (
              <div
                className={`contact-form-status ${status.type}`}
                role="status"
                aria-live="polite"
              >
                {status.message}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary contact-submit-btn"
              disabled={sending}
            >
              {sending ? (
                <>
                  <LoaderCircle size={17} className="contact-spinner" />
                  <span>Sending Message...</span>
                </>
              ) : (
                <>
                  <Send size={17} />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </motion.div>

        <div className="career-objective">
          <span className="section-label">CAREER OBJECTIVE</span>
          <p>{personalData.careerObjective}</p>
        </div>
      </div>
    </section>
  );
}
