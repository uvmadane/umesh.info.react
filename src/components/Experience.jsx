import React, { useState } from 'react';
import { Briefcase, Calendar, MapPin, ChevronDown, ChevronUp } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: "Frontend Developer",
      company: "iobot technology",
      companyUrl: "https://thingsup.io/",
      location: "Pune, India",
      period: "June 2024 - Present",
      isCurrent: true,
      description: "Spearheading UI/UX implementation and frontend architecture. Collaborating with design teams and product owners to deliver highly optimized web dashboards and user portals.",
      bullets: [
        "Architecting reusable ReactJS components and state managers to ensure fast rendering times.",
        "Bridging connection gaps between high-throughput REST APIs and client displays.",
        "Refactoring legacy pages into modern, accessible frontend modules."
      ],
      skills: ["ReactJS", "REST APIs", "JavaScript", "Responsive Design"]
    },
    {
      role: "Junior Software Developer",
      company: "VB AI SOLUTIONS PVT LTD",
      location: "Pune, India (Hybrid)",
      period: "July 2023 - May 2024",
      isCurrent: false,
      description: "Managed front-end architecture and API integration tasks. Ensured perfect match between Figma mockups and deployed HTML/CSS structures.",
      bullets: [
        "Spearheaded frontend development tasks as a Junior Software Developer.",
        "Skillfully integrated backend endpoints to ensure seamless functionality.",
        "Managed the deployment process, particularly focusing on UI aspects."
      ],
      skills: ["ReactJS", "MaterialUI", "Bootstrap", "Postman", "SQL Server"]
    },
    {
      role: "Frontend Developer Intern",
      company: "VB AI SOLUTIONS PVT LTD",
      location: "Remote",
      period: "Jan 2023 - Jun 2023",
      isCurrent: false,
      description: "Served as a Frontend Developer Intern, handling UI feature implementation and user flows.",
      bullets: [
        "Independently converted raw designs into real-time interfaces, closely resembling Figma prototypes.",
        "Coded, updated, and debugged frontend components in collaborative code repositories.",
        "Assisted in planning and executing sprint projects with precision."
      ],
      skills: ["JavaScript", "HTML5", "CSS3", "AngularJS", "Git"]
    }
  ];

  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleExpand = (index) => {
    if (expandedIndex === index) {
      setExpandedIndex(null);
    } else {
      setExpandedIndex(index);
    }
  };

  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Work Experience</h2>
          <p className="section-subtitle">My professional path, transitioning from interns to engineering products in high-growth companies.</p>
        </div>

        <div className="timeline-container">
          <div className="timeline-line"></div>

          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`timeline-item ${exp.isCurrent ? 'active' : ''}`}
            >
              <div className="timeline-marker-wrapper">
                <div className={`timeline-marker ${exp.isCurrent ? 'bg-primary-glow' : ''}`}>
                  <Briefcase size={16} className="marker-icon" />
                </div>
              </div>

              <div className="timeline-content-wrapper">
                <div className="glass-card timeline-card">
                  <div className="timeline-card-header">
                    <div>
                      <div className="role-and-badge">
                        <h3 className="role-title">{exp.role}</h3>
                        {exp.isCurrent && <span className="current-badge">Current Role</span>}
                      </div>
                      {exp.companyUrl ? (
                        <a href={exp.companyUrl} target="_blank" rel="noopener noreferrer" className="company-timeline-link">
                          <h4 className="company-title">{exp.company}</h4>
                        </a>
                      ) : (
                        <h4 className="company-title">{exp.company}</h4>
                      )}
                    </div>

                    <div className="meta-details">
                      <div className="meta-item">
                        <Calendar size={14} />
                        <span>{exp.period}</span>
                      </div>
                      <div className="meta-item">
                        <MapPin size={14} />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  <p className="timeline-desc">{exp.description}</p>

                  {/* Accordion bullets */}
                  <div className="bullets-accordion">
                    <button
                      className="accordion-trigger"
                      onClick={() => toggleExpand(index)}
                    >
                      <span>Key Responsibilities</span>
                      {expandedIndex === index ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>

                    <div className={`accordion-content ${expandedIndex === index ? 'open' : ''}`}>
                      <ul className="timeline-bullets">
                        {exp.bullets.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="timeline-skills">
                    {exp.skills.map((skill, idx) => (
                      <span key={idx} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
