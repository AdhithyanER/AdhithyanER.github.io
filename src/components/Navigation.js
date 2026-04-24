import React from 'react';
import './Navigation.css';

function Navigation({ activeSection, setActiveSection, openModal }) {
  const handleNavClick = (sectionName, sectionId) => {
    setActiveSection(sectionName);
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="floating-nav-wrapper">
      <nav className="floating-navbar">
        <button
          className={`nav-icon-btn ${activeSection === 'home' ? 'active' : ''}`}
          onClick={() => handleNavClick('home', 'home-section')}
          title="Home"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
        </button>
        <button
          className={`nav-icon-btn ${activeSection === 'projects' ? 'active' : ''}`}
          onClick={() => handleNavClick('projects', 'projects-section')}
          title="Projects"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
        </button>
        <button
          className={`nav-icon-btn ${activeSection === 'experience' ? 'active' : ''}`}
          onClick={() => handleNavClick('experience', 'experience-section')}
          title="Work Experience"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
        </button>
        <button
          className={`nav-icon-btn ${activeSection === 'about' ? 'active' : ''}`}
          onClick={() => handleNavClick('about', 'about-section')}
          title="About"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>
        </button>
        <button
          className={`nav-icon-btn ${activeSection === 'contact' ? 'active' : ''}`}
          onClick={() => handleNavClick('contact', 'contact-section')}
          title="Contact"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
        </button>
      </nav>
    </div>
  );
}

export default Navigation;
