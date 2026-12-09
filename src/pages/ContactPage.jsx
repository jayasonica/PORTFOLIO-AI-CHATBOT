
import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Send
} from 'lucide-react';
import personalData from '../data/personalData';
import SocialLinks, { GitHubIcon, LinkedInIcon } from '../components/SocialLinks';
import InteractiveStage from '../components/InteractiveStage';
import SplitText from '../components/motion/SplitText';
import Magnet from '../components/motion/Magnet';
import PageTransition from '../components/motion/PageTransition';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState({
    type: '',
    message: ''
  });

  const [sending, setSending] = useState(false);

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
      // Clipboard unavailable in restricted contexts
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormState((prev) => ({
      ...prev,
      [name]: value
    }));

    if (formStatus.message) {
      setFormStatus({ type: '', message: '' });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (sending) return;

    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedSubject = formState.subject.trim();
    const trimmedMessage = formState.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setFormStatus({
        type: 'error',
        message: 'Please fill in your name, email address, subject, and message.'
      });
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setFormStatus({
        type: 'error',
        message: 'Please enter a valid email address.'
      });
      return;
    }

    setSending(true);
    setFormStatus({ type: '', message: '' });

    try {
      const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
      const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

      if (!serviceID || !templateID || !publicKey) {
        throw new Error('EmailJS configuration is missing.');
      }

      const templateParams = {
        from_name: trimmedName,
        from_email: trimmedEmail,
        subject: trimmedSubject || 'Portfolio Inquiry',
        message: trimmedMessage
      };

      await emailjs.send(
        serviceID,
        templateID,
        templateParams,
        {
          publicKey
        }
      );

      setFormStatus({
        type: 'success',
        message: 'Your message has been sent successfully! Thank you for reaching out.'
      });

      setFormState({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      console.error('EmailJS Error Details:', {
        status: error?.status,
        text: error?.text,
        message: error?.message
      });

      setFormStatus({
        type: 'error',
        message: `Email error (${error?.status || 'Unknown'}): ${
          error?.text || error?.message || 'Please try again.'
        }`
      });
    } finally {
      setSending(false);
    }
  };

  const isFormValid =
    formState.name.trim() &&
    EMAIL_REGEX.test(formState.email.trim()) &&
    formState.subject.trim() &&
    formState.message.trim();

  return (
    <PageTransition>
      <section className="section page-hero-section contact-section">
        <div className="section-atmosphere contact-atmosphere" aria-hidden="true" />

        <div className="section-container">
          <div className="page-header-block">
            <span className="section-label">GET IN TOUCH</span>

            <SplitText
              tag="h1"
              text="Let's Connect & Collaborate"
              className="page-title"
              effect="rise"
              splitType="chars"
              delay={28}
              duration={0.85}
              trigger="load"
              hoverEffect="lift"
              accentColor="var(--primary)"
              textAlign="left"
            />

            <p className="section-subcopy">
              Interested in AI, Machine Learning, Generative AI, and building
              meaningful technology solutions? Feel free to connect with me.
            </p>
          </div>

          <div className="contact-page-grid">

            {/* Left: Interactive Contact Form */}

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <InteractiveStage className="contact-form-panel" intensity={3}>
                <span className="hud-corner tl" aria-hidden="true" />
                <span className="hud-corner br" aria-hidden="true" />

                <div className="contact-beacon">
                  <span className="hero-status-dot" aria-hidden="true" />
                  <span>DIRECT MESSAGE COMPOSER</span>
                </div>

                <h2>Send a Message</h2>

                <p className="contact-form-intro">
                  Fill in the details below to send a message directly to my inbox.
                </p>

                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="contact-form-row">

                    <label className="contact-field">
                      <span>Your First Name</span>

                      <input
                        type="text"
                        name="name"
                        required
                        maxLength={80}
                        value={formState.name}
                        onChange={handleChange}
                        placeholder="Enter your first name"
                        autoComplete="given-name"
                      />
                    </label>

                    <label className="contact-field">
                      <span>Your Email</span>

                      <input
                        type="email"
                        name="email"
                        required
                        maxLength={254}
                        value={formState.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        autoComplete="email"
                      />
                    </label>

                  </div>

                  <label className="contact-field">
                    <span>Subject</span>

                    <input
                      type="text"
                      name="subject"
                      required
                      maxLength={150}
                      value={formState.subject}
                      onChange={handleChange}
                      placeholder="AI / ML Collaboration, Project Inquiry..."
                    />
                  </label>

                  <label className="contact-field">
                    <span>Message</span>

                    <textarea
                      name="message"
                      rows={5}
                      required
                      maxLength={3000}
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Share what you'd like to discuss..."
                    />
                  </label>

                  <div className="contact-form-actions">

                    <Magnet>
                      <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={!isFormValid || sending}
                      >
                        <Send size={16} aria-hidden="true" />

                        <span>
                          {sending ? 'Sending Message...' : 'Send Message'}
                        </span>
                      </button>
                    </Magnet>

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
                          <span>Copy Email Address</span>
                        </>
                      )}
                    </button>

                  </div>

                  {formStatus.message && (
                    <p
                      className={`contact-form-feedback ${formStatus.type}`}
                      role="status"
                      aria-live="polite"
                    >
                      {formStatus.message}
                    </p>
                  )}

                </form>
              </InteractiveStage>
            </motion.div>

            {/* Right: Channels & Social Links */}

            <motion.div
              className="contact-sidebar"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
            >
              <InteractiveStage className="contact-channels-panel" intensity={3}>

                <h3>Let's Build Something Intelligent</h3>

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

                <div className="contact-social-block">
                  <span className="detail-index">SOCIAL PROFILES</span>
                  <SocialLinks />
                </div>

              </InteractiveStage>
            </motion.div>

          </div>

          <div className="career-objective">
            <span className="section-label">PROFESSIONAL CLOSING STATEMENT</span>
            <p>{personalData.careerObjective}</p>
          </div>

        </div>
      </section>
    </PageTransition>
  );
}
