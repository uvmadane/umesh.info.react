import React, { useState } from 'react';
import { Terminal, Layout, Wrench, Database } from 'lucide-react';
import {
  JavaScriptIcon,
  TypeScriptIcon,
  HTML5Icon,
  CSS3Icon,
  SCSSIcon,
  JSONIcon,
  ReactIcon,
  NextJSIcon,
  AngularIcon,
  BootstrapIcon,
  MaterialUIIcon,
  GitIcon,
  PostmanIcon,
  RestAPIIcon,
  SQLServerIcon,
  ElectronIcon,
  BrunoIcon,
  PostgreSqlIcon
} from './TechIcons';

export default function Skills() {
  const skillCategories = [
    {
      id: "all",
      label: "All Tech",
      icon: <Terminal size={16} />
    },
    {
      id: "languages",
      label: "Languages",
      icon: <Terminal size={16} />
    },
    {
      id: "frameworks",
      label: "Frameworks & UI",
      icon: <Layout size={16} />
    },
    {
      id: "tools",
      label: "DevOps & Tools",
      icon: <Wrench size={16} />
    },
    {
      id: "cloud",
      label: "Databases",
      icon: <Database size={16} />
    }
  ];

  const skillsData = [
    // Languages
    { name: "JavaScript", category: "languages" },
    { name: "TypeScript", category: "languages" },
    { name: "HTML5", category: "languages" },
    { name: "CSS3", category: "languages" },
    { name: "SCSS", category: "languages" },
    { name: "JSON", category: "languages" },
    
    // Frameworks & Libraries
    { name: "ReactJS", category: "frameworks" },
    { name: "NextJS", category: "frameworks" },
    { name: "AngularJS", category: "frameworks" },
    { name: "Bootstrap", category: "frameworks" },
    { name: "Material UI", category: "frameworks" },
    { name: "Electron", category: "frameworks" },
    
    // DevOps & Tools
    { name: "Git & GitHub", category: "tools" },
    { name: "Postman", category: "tools" },
    { name: "Bruno", category: "tools" },
    { name: "REST APIs", category: "tools" },
    
    // Cloud & DB
    { name: "SQL Server", category: "cloud" },
    { name: "PostgreSQL", category: "cloud" }
  ];

  const [activeTab, setActiveTab] = useState("all");

  const filteredSkills = activeTab === "all" 
    ? skillsData 
    : skillsData.filter(skill => skill.category === activeTab);

  const getTechIcon = (name) => {
    const iconSize = 44;
    switch (name) {
      case "JavaScript": return <JavaScriptIcon size={iconSize} />;
      case "TypeScript": return <TypeScriptIcon size={iconSize} />;
      case "HTML5": return <HTML5Icon size={iconSize} />;
      case "CSS3": return <CSS3Icon size={iconSize} />;
      case "SCSS": return <SCSSIcon size={iconSize} />;
      case "JSON": return <JSONIcon size={iconSize} />;
      case "ReactJS": return <ReactIcon size={iconSize} />;
      case "NextJS": return <NextJSIcon size={iconSize} />;
      case "AngularJS": return <AngularIcon size={iconSize} />;
      case "Bootstrap": return <BootstrapIcon size={iconSize} />;
      case "Material UI": return <MaterialUIIcon size={iconSize} />;
      case "Electron": return <ElectronIcon size={iconSize} />;
      case "Git & GitHub": return <GitIcon size={iconSize} />;
      case "Postman": return <PostmanIcon size={iconSize} />;
      case "Bruno": return <BrunoIcon size={iconSize} />;
      case "REST APIs": return <RestAPIIcon size={iconSize} />;
      case "SQL Server": return <SQLServerIcon size={iconSize} />;
      case "PostgreSQL": return <PostgreSqlIcon size={iconSize} />;
      default: return null;
    }
  };

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Technical Expertise</h2>
          <p className="section-subtitle">A collection of systems, languages, and technical frameworks I specialize in.</p>
        </div>

        {/* Tab Selection */}
        <div className="skills-tabs-container">
          {skillCategories.map(cat => (
            <button
              key={cat.id}
              className={`skill-tab-btn ${activeTab === cat.id ? 'active' : ''}`}
              onClick={() => setActiveTab(cat.id)}
            >
              {cat.icon}
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Brand Icon Cards Grid */}
        <div className="skills-grid">
          {filteredSkills.map((skill, index) => (
            <div key={index} className="skill-card glass-card flex-center flex-col text-center">
              <div className="tech-logo-wrapper mb-3">
                {getTechIcon(skill.name)}
              </div>
              <span className="skill-name">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
