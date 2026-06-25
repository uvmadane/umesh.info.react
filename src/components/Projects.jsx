import React, { useState } from 'react';
import { ExternalLink, Layers, Search, X, CheckCircle2 } from 'lucide-react';

export default function Projects() {
  const projectsData = [
    {
      id: 1,
      title: "Assetcaset Platform",
      category: "platform",
      tech: ["ReactJS", "NextJS", "Material UI", "SCSS", "Bootstrap", "REST APIs"],
      subtitle: "Property listing, renting, and pg search application",
      shortDesc: "A complete real-estate application supporting property listings, PG lookup, tower structures, and builder admin controls.",
      longDesc: "Developed a property listing platform with options for buying, selling, renting, and finding PG accommodations. Built with React and Next.js, utilizing code-splitting and lazy-loading techniques to minimize load times and maximize SEO visibility.",
      features: [
        "Implemented custom Admin Panel for listing management and property approval workflows.",
        "Integrated builder Tower Management with visual mapping features.",
        "Created an Excel Bulk Registration system to parse and import massive datasets asynchronously.",
        "Added enquiry routing algorithm to show buyers context-aware related properties."
      ]
    },
    {
      id: 2,
      title: "React Movie Web Panel",
      category: "panel",
      tech: ["ReactJS", "Redux", "REST APIs", "TMDB API", "CSS Modules"],
      subtitle: "Dynamic movie information catalog",
      shortDesc: "Responsive cinema dashboard pulling real-time movie collections, ratings, and upcoming details using Redux state manager.",
      longDesc: "Developed a responsive web panel featuring sections for Popular, Top Rated, and Upcoming cinema listings, combined with detailed individual landing files. Leveraged TMDB API integration to serve content dynamically.",
      features: [
        "Constructed Global Search box in the sticky header for unified, real-time query resolution.",
        "Implemented paginated lists to deliver smooth, scalable data pagination.",
        "Utilized Redux store to manage client-side state caching, preventing redundant API requests.",
        "Custom animations mapping detail overlays on hover."
      ]
    },
    {
      id: 3,
      title: "User Profile Management System",
      category: "utility",
      tech: ["ReactJS", "React Router", "REST APIs", "CSS Grid"],
      subtitle: "User profiles explorer with dynamic routing",
      shortDesc: "Profile utility featuring list views, details explorer, search, and dynamic parameter routing.",
      longDesc: "Implemented a profile administrator dashboard with routing and dynamic resource fetching. Fully optimized around handling loading skeletons and API failure states to guarantee clean UX flows.",
      features: [
        "Created UserList component showcasing active profiles with responsive column sizing.",
        "Developed dynamic URL parameter routing (UserDetail) using React Router dom hooks.",
        "Built instant text filter searching to search users by name or email.",
        "Implemented client retry mechanisms and styled error banners."
      ]
    },
    {
      id: 4,
      title: "Employee Management Dashboard",
      category: "utility",
      tech: ["ReactJS", "REST APIs", "CSS Flexbox", "Postman"],
      subtitle: "Staff administration control panel",
      shortDesc: "Internal staff panel with visual employee list tables and paginated database reads.",
      longDesc: "Developed a clean layout console enabling human resource managers to look up staff logs. Integrates external JSON resources with full support for paging, sort controls, and modern responsive alignment.",
      features: [
        "Constructed paginated tabular grids matching mockups precisely.",
        "Connected postman mock servers to execute and test updates.",
        "Designed and implemented CSS flex matrices for seamless tablet and mobile layouts.",
        "Clean, visual icons for immediate identification of staff status."
      ]
    }
  ];

  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = projectsData.filter(proj => {
    const matchesFilter = activeFilter === "all" || proj.category === activeFilter;
    const matchesSearch = proj.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          proj.tech.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Featured Work</h2>
          <p className="section-subtitle">A collection of systems I've developed, ranging from real-estate applications to interactive utility consoles.</p>
        </div>

        {/* Filters and Search toolbar */}
        <div className="projects-toolbar">
          <div className="filter-buttons">
            <button 
              className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              All Project
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'platform' ? 'active' : ''}`}
              onClick={() => setActiveFilter('platform')}
            >
              Platforms
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'panel' ? 'active' : ''}`}
              onClick={() => setActiveFilter('panel')}
            >
              Web Panels
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'utility' ? 'active' : ''}`}
              onClick={() => setActiveFilter('utility')}
            >
              Utilities
            </button>
          </div>

          <div className="search-bar-wrapper glass-card">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search by title or tech..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="project-search-input"
            />
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="projects-grid grid-cols-2">
          {filteredProjects.map(proj => (
            <div key={proj.id} className="project-card glass-card">
              <div className="project-card-banner">
                <Layers className="banner-icon" />
                <span className="project-category-tag">{proj.category.toUpperCase()}</span>
              </div>
              
              <div className="project-card-content">
                <h3 className="project-title">{proj.title}</h3>
                <h4 className="project-subtitle-text">{proj.subtitle}</h4>
                <p className="project-desc">{proj.shortDesc}</p>
                
                <div className="project-tech-tags">
                  {proj.tech.map((t, idx) => (
                    <span key={idx} className="tech-tag-badge">{t}</span>
                  ))}
                </div>

                <div className="project-card-footer">
                  <button 
                    className="btn btn-secondary btn-sm"
                    onClick={() => setSelectedProject(proj)}
                  >
                    View Case Study
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="no-projects glass-card">
            <p>No projects found matching your selection.</p>
          </div>
        )}
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-content glass-card" onClick={e => e.stopPropagation()}>
            <button 
              className="modal-close-btn" 
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="modal-header">
              <span className="modal-tag">{selectedProject.category.toUpperCase()}</span>
              <h3 className="modal-title font-bold text-2xl mt-1">{selectedProject.title}</h3>
              <p className="modal-subtitle-text text-purple">{selectedProject.subtitle}</p>
            </div>

            <div className="modal-body">
              <div className="modal-desc-section">
                <h4 className="font-semibold text-lg mb-2">Project Overview</h4>
                <p className="text-secondary">{selectedProject.longDesc}</p>
              </div>

              <div className="modal-features-section mt-6">
                <h4 className="font-semibold text-lg mb-3">Key Implementations</h4>
                <ul className="modal-features-list">
                  {selectedProject.features.map((feature, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={16} className="text-cyan flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="modal-tech-section mt-6">
                <h4 className="font-semibold text-lg mb-2">Tech Stack Used</h4>
                <div className="project-tech-tags">
                  {selectedProject.tech.map((t, idx) => (
                    <span key={idx} className="tech-tag-badge">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
