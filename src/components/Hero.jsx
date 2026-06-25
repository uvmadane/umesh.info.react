import { Mail, Phone, Eye, ArrowRight } from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';
import umeshPhoto from '../assets/UMESH id photo.jpg';

export default function Hero({ onViewResume }) {
  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-glow-1"></div>
      <div className="hero-glow-2"></div>

      <div className="container hero-container">
        <div className="hero-content">
          <div className="badge-wrapper">
            <span className="premium-badge">Open to Work</span>
          </div>

          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text-purple-cyan font-bold">Umesh Madane</span>
          </h1>

          <h2 className="hero-subtitle">
            Frontend Developer &amp; <span className="highlight-text">Full Stack Enthusiast</span>
          </h2>

          <p className="hero-description">
            Dedicated and forward-thinking Frontend Developer with a strong background in web development and a proven track record of innovation. Eager to leverage technical expertise and creative problem-solving to build premium web applications. Currently working at <a href="https://thingsup.io/" target="_blank" rel="noopener noreferrer" className="company-text-link"><strong>iobot technology</strong></a>.
          </p>

          <div className="hero-cta">
            <button onClick={() => handleScrollTo('projects')} className="btn btn-primary">
              Explore Projects <ArrowRight size={18} />
            </button>
            <button
              onClick={onViewResume}
              className="btn btn-secondary"
            >
              View Resume <Eye size={18} />
            </button>
          </div>

          <div className="hero-socials">
            <a href="https://www.linkedin.com/in/umeshmadane" target="_blank" rel="noopener noreferrer" className="social-icon-wrapper" title="LinkedIn">
              <Linkedin size={20} />
            </a>
            <a href="https://github.com/uvmadane" target="_blank" rel="noopener noreferrer" className="social-icon-wrapper" title="GitHub">
              <Github size={20} />
            </a>
            <a href="mailto:uvmadane03@gmail.com" className="social-icon-wrapper" title="Email">
              <Mail size={20} />
            </a>
            <a href="tel:+917559274573" className="social-icon-wrapper" title="Phone">
              <Phone size={20} />
            </a>
          </div>
        </div>

        <div className="hero-image-container">
          <div className="photo-glow-effect"></div>
          <div className="image-frame glass-card">
            <img
              src={umeshPhoto}
              alt="Umesh Madane Profile"
              className="profile-photo"
              onError={(e) => {
                // Fail-safe if image isn't found
                e.target.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80";
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
