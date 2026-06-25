import React from 'react';
import { Award, BookOpen, Code, Zap, Eye } from 'lucide-react';

export default function About({ onViewResume }) {
  const highlights = [
    {
      icon: <Code className="highlight-icon" size={24} />,
      title: "Pixel-Perfect Frontend",
      desc: "Autonomously converting raw designs into real-time interfaces, matching Figma prototypes with high precision."
    },
    {
      icon: <Zap className="highlight-icon size-24" size={24} />,
      title: "Backend API Integration",
      desc: "Skillfully connecting REST APIs and database endpoints to verify smooth, synchronized application states."
    },
    {
      icon: <Award className="highlight-icon" size={24} />,
      title: "Engineering Background",
      desc: "Strong foundational knowledge built during Bachelor of Technology studies in Computer Science."
    }
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">Blending technical engineering skills with design focus to build premium digital experiences.</p>
        </div>

        <div className="grid-cols-2 about-layout">
          <div className="about-details">
            <h3 className="about-heading text-2xl font-bold mb-4">
              I am a Frontend Developer with a <span className="gradient-text-purple-cyan">Full-Stack Mindset</span>
            </h3>

            <p className="about-para text-secondary mb-6">
              With a solid foundation from my <strong>Bachelor of Technology in Computer Science and Engineering</strong> (Punyashlok Ahilyadevi Holkar Solapur University), I have evolved into a developer who understands both aesthetic frontend elements and functional systems.
            </p>
            <p className="about-para text-secondary mb-6">
              My core drive is translating complex problems into neat, interactive, and high-performance user interfaces. Currently, I work as a Frontend Developer at <a href="https://thingsup.io/" target="_blank" rel="noopener noreferrer" className="company-text-link"><strong>iobot technology</strong></a>. Prior to this, I honed my skills at <strong>VB AI Solutions Pvt Ltd</strong> as both a junior developer and an intern.
            </p>

            <div className="about-cta mb-8">
              <button
                onClick={onViewResume}
                className="btn btn-primary"
              >
                View Full Resume <Eye size={18} />
              </button>
            </div>

            <div className="about-highlights-list">
              {highlights.map((h, i) => (
                <div key={i} className="about-highlight-item">
                  <div className="icon-box glass-card">
                    {h.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">{h.title}</h4>
                    <p className="text-secondary text-sm mt-1">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="about-stats-container">
            <div className="stats-grid">
              <div className="stat-card glass-card">
                <span className="stat-num gradient-text-purple-cyan">3+</span>
                <span className="stat-label">Professional Roles</span>
              </div>

              <div className="stat-card glass-card">
                <span className="stat-num gradient-text-pink-orange">100%</span>
                <span className="stat-label">Figma-to-Code Accuracy</span>
              </div>

              <div className="stat-card glass-card">
                <span className="stat-num text-cyan">4+</span>
                <span className="stat-label">Key Production Projects</span>
              </div>

              <div className="stat-card glass-card">
                <span className="stat-num gradient-text-purple-cyan">B.Tech</span>
                <span className="stat-label">Computer Science Degree</span>
              </div>
            </div>

            <div className="education-box glass-card mt-8">
              <div className="education-header">
                <BookOpen size={20} className="text-purple" />
                <h4 className="font-bold text-lg">Education</h4>
              </div>
              <div className="education-body mt-3">
                <h5 className="font-semibold">Bachelor of Technology (Computer Science &amp; Engineering)</h5>
                <p className="text-sm text-secondary mt-1">Punyashlok Ahilyadevi Holkar Solapur University, Solapur</p>
                <span className="education-period">Graduated with hands-on project competencies</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
