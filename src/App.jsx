import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Interests from './components/Interests';
import Contact from './components/Contact';
import { Mail, Phone, ArrowUp, X, Download } from 'lucide-react';
import { Github, Linkedin } from './components/SocialIcons';
import resumePdf from './assets/Umesh Madane 7559274573.pdf';

export default function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme ? savedTheme : 'dark';
  });

  const [scrollWidth, setScrollWidth] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    // Sync theme class to document body
    if (theme === 'light') {
      document.documentElement.classList.add('light-mode');
    } else {
      document.documentElement.classList.remove('light-mode');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress percentage
      const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      setScrollWidth(scrolled);

      // Show scroll-to-top button
      if (winScroll > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      {/* Top Page Scroll Indicator Bar */}
      <div 
        className="scroll-indicator-bar" 
        style={{ width: `${scrollWidth}%` }}
      ></div>

      {/* Navigation */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Main Sections */}
      <main>
        <Hero onViewResume={() => setIsResumeOpen(true)} />
        <About onViewResume={() => setIsResumeOpen(true)} />
        <Experience />
        <Skills />
        <Projects />
        <Interests />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-container">
          <div className="footer-info">
            <h2 className="footer-logo">
              UMESH<span className="logo-dot">.</span>
            </h2>
            <p className="footer-copy">
              &copy; {new Date().getFullYear()} Umesh Madane. All rights reserved.
            </p>
          </div>
          
          <div className="footer-tech-stack">
            <p className="text-secondary text-sm">Built with React JS &amp; Vanilla CSS</p>
          </div>

          <div className="hero-socials">
            <a href="https://www.linkedin.com/in/umeshmadane" target="_blank" rel="noopener noreferrer" className="social-icon-wrapper" title="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href="https://github.com/uvmadane" target="_blank" rel="noopener noreferrer" className="social-icon-wrapper" title="GitHub">
              <Github size={18} />
            </a>
            <a href="mailto:uvmadane03@gmail.com" className="social-icon-wrapper" title="Email">
              <Mail size={18} />
            </a>
            <a href="tel:+917559274573" className="social-icon-wrapper" title="Phone">
              <Phone size={18} />
            </a>
          </div>
        </div>
      </footer>

      {/* Scroll to Top floating arrow */}
      <button 
        className={`theme-toggle-btn scroll-top-btn ${showScrollTop ? 'visible' : ''}`}
        onClick={handleScrollToTop}
        aria-label="Scroll to top"
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          zIndex: 99,
          opacity: showScrollTop ? 1 : 0,
          pointerEvents: showScrollTop ? 'auto' : 'none',
          boxShadow: 'var(--shadow-md)',
          background: 'var(--accent-primary)',
          borderColor: 'var(--accent-primary)',
          color: '#fff'
        }}
      >
        <ArrowUp size={20} />
      </button>

      {/* Resume PDF Viewer Modal */}
      {isResumeOpen && (
        <div className="modal-overlay" onClick={() => setIsResumeOpen(false)}>
          <div className="modal-content resume-modal-content glass-card" onClick={e => e.stopPropagation()}>
            <div className="resume-modal-header">
              <h3 className="modal-title font-bold text-xl">My Resume</h3>
              <div className="resume-modal-actions">
                <a 
                  href={resumePdf} 
                  download="Umesh_Madane_Resume.pdf" 
                  className="btn btn-primary btn-sm btn-download"
                  title="Download Resume"
                >
                  <Download size={16} /> 
                  <span>Download</span>
                </a>
                <button 
                  className="modal-close-btn-resume" 
                  onClick={() => setIsResumeOpen(false)}
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            
            <div className="resume-modal-body">
              <iframe 
                src={resumePdf} 
                title="Umesh Madane Resume"
                width="100%" 
                height="100%"
                className="resume-iframe"
              >
                <p>Your browser does not support viewing PDFs. Please <a href={resumePdf} download>click here to download the PDF</a>.</p>
              </iframe>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
