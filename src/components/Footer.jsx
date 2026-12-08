import { Sparkles } from 'lucide-react';
import personalData from '../data/personalData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="brand" href="#home" aria-label="Back to home">
          <span className="brand-mark">
            <Sparkles size={17} />
          </span>
        </a>

        <p>Designed & built by {personalData.name}</p>

        <span>
          © {new Date().getFullYear()} · All rights reserved
        </span>
      </div>
    </footer>
  );
}
