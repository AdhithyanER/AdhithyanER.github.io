import React from 'react';
import './Home.css';

function Home({ setActiveSection }) {
  const handleContactClick = () => {
    // First navigate to contact section
    setActiveSection('contact');
    // Then smooth scroll to it after a brief delay
    setTimeout(() => {
      const contactSection = document.getElementById('contact-section');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 200);
  };

  const handleViewWorkClick = () => {
    setActiveSection('projects');
    setTimeout(() => {
      const projectsSection = document.getElementById('projects-section');
      if (projectsSection) {
        projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 200);
  };
  return (
    <section className="home">
      <div className="home-content">
        <div className="home-text">
          <h1 className="greeting">Hello! I'm</h1>
          <h2 className="name">ADHITHYAN ER</h2>
          <p className="title">Electronics and Computer Engineer</p>
          <p className="description">
            I am an Electronics and Computer Engineering student with a passion for bridging the gap between physical hardware and digital interfaces. Whether I'm architecting IoT systems with ESP32, I focus on creating seamless, efficient, and user-centric solutions. I thrive at the intersection of logic and design.
          </p>
          <div className="cta-buttons">
            <button className="btn btn-primary" onClick={handleViewWorkClick}>View My Work</button>
            <button className="btn btn-secondary" onClick={handleContactClick}>Contact Me</button>
          </div>
        </div>
        <div className="home-visual">
          <div className="profile-card">
            <svg className="bg-dashed-curve" viewBox="0 0 320 500" xmlns="http://www.w3.org/2000/svg">
              <circle cx="0" cy="40" r="80" stroke="#8b5cf6" strokeWidth="2" strokeDasharray="6 6" fill="none" />
              <path d="M -20 380 Q 80 400 160 360" stroke="#8b5cf6" strokeWidth="2" strokeDasharray="6 6" fill="none" />
            </svg>
            <div className="profile-card-image">
              <img src="/profile-photo.jpg" alt="ADHITHYAN ER" />
            </div>
            <div className="profile-card-body">
              <h3 className="profile-card-name">Adhithyan ER</h3>
              
              <div className="fire-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 11-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 002.5 2.5z" />
                </svg>
              </div>
              
              <p className="profile-card-description">
                A hardware-focused engineer building embedded vehicle systems and polished full-stack interfaces.
              </p>
              
              <div className="profile-card-socials">
                <a href="https://github.com/AdhithyanER" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <svg className="social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                </a>
                <a href="https://www.linkedin.com/in/adhithyan-e-r-29ab91347" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <svg className="social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </a>
                <a href="mailto:adhithyan.er.engineer@gmail.com" aria-label="Email">
                  <svg className="social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <span>↓</span>
      </div>
    </section>
  );
}

export default Home;
