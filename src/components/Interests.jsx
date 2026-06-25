import React from 'react';
import { Camera, Compass, BookOpen, Gamepad2, Palette } from 'lucide-react';

export default function Interests() {
  const interests = [
    {
      name: "Web Designing",
      icon: <Palette size={20} />,
      desc: "Creating sleek vector visuals and translating complex layouts into code.",
      color: "purple"
    },
    {
      name: "Photography",
      icon: <Camera size={20} />,
      desc: "Capturing scenic cityscapes and clean close-up frames.",
      color: "cyan"
    },
    {
      name: "Travelling",
      icon: <Compass size={20} />,
      desc: "Exploring new horizons, cultures, and finding visual inspiration.",
      color: "pink"
    },
    {
      name: "Reading",
      icon: <BookOpen size={20} />,
      desc: "Deep diving into technical journals and structural designs.",
      color: "blue"
    },
    {
      name: "Gaming",
      icon: <Gamepad2 size={20} />,
      desc: "Relaxing with strategic simulations and multiplayer runs.",
      color: "emerald"
    }
  ];

  return (
    <section id="interests" className="interests-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Beyond Coding</h2>
          <p className="section-subtitle">A glimpse into my creative pursuits, interests, and how I spend my time outside work.</p>
        </div>

        <div className="interests-grid">
          {interests.map((item, index) => (
            <div key={index} className={`interest-card glass-card hover-glow-${item.color}`}>
              <div className={`interest-icon-box color-${item.color}`}>
                {item.icon}
              </div>
              <h3 className="interest-name font-bold text-lg mt-3">{item.name}</h3>
              <p className="interest-desc text-secondary text-sm mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
