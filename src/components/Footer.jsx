import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import personalData from '../data/personalData';

const footerLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' }
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link className="brand" to="/" aria-label="Back to home">
          <span className="brand-mark">
            <Sparkles size={16} />
          </span>
          <span className="brand-name">
            {personalData.firstName}
            <span>.</span>
          </span>
        </Link>

        <nav className="footer-nav" aria-label="Footer navigation">
          {footerLinks.map((item) => (
            <Link key={item.to} to={item.to} className="footer-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="footer-meta">
          <p>Designed &amp; built by {personalData.name}</p>
          <span>© {new Date().getFullYear()} · All rights reserved</span>
        </div>
      </div>
    </footer>
  );
}
