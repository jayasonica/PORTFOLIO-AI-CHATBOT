
import { useState } from 'react';
import AmbientParticles from './components/AmbientParticles';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Chatbot from './components/Chatbot';

import Hero from './sections/Hero';
import About from './sections/About';
import Education from './sections/Education';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Contact from './sections/Contact';

export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('portfolio-theme') || 'dark'
  );

  const toggleTheme = () => {
    setTheme((currentTheme) => {
      const newTheme =
        currentTheme === 'dark' ? 'light' : 'dark';

      localStorage.setItem('portfolio-theme', newTheme);

      return newTheme;
    });
  };

  return (
    <div className="app-shell" data-theme={theme}>
      <AmbientParticles />

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main>
        <Hero />
        <About />
        <Education />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
      <Chatbot />
    </div>
  );
}
