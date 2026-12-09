import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Briefcase,
  Cpu,
  FolderGit2,
  Home,
  Mail,
  User
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import ThemeToggle from './ThemeToggle';
import { NavBar as TubelightNavBar } from './ui/tubelight-navbar';

const navItems = [
  { name: 'Home', url: '/', icon: Home },
  { name: 'About', url: '/about', icon: User },
  { name: 'Skills', url: '/skills', icon: Cpu },
  { name: 'Projects', url: '/projects', icon: FolderGit2 },
  { name: 'Experience', url: '/experience', icon: Briefcase },
  { name: 'Contact', url: '/contact', icon: Mail }
];

export default function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="navbar container" aria-label="Primary navigation">
        <Link className="brand" to="/">
          <span className="brand-mark">
            <BrandLogo />
          </span>
          <span className="brand-name">
            Jaya Sonica<span>.</span>
          </span>
        </Link>

        <TubelightNavBar items={navItems} />

        <div className="nav-actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <Link className="nav-contact" to="/contact">
            Let&apos;s talk
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </nav>
    </header>
  );
}
