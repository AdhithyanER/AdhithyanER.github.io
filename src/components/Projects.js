import React from 'react';
import './Projects.css';

function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Autonomous ATV Electronics',
      description: 'Designing the core electrical architecture and wiring harnesses for a competition-grade autonomous vehicle. Implementing hardware-in-the-loop systems to ensure reliable sensor communication and power distribution under extreme conditions.',
      tags: ['Embedded Systems', 'Hardware Design', 'C++', 'System Integration'],
      image: '/images/atv.png'
    },
    {
      id: 2,
      title: 'IoT Flood Alert Network',
      description: 'Developed a real-time water level monitoring system using ESP32 and ultrasonic sensors. It features a custom Web Server interface to provide instant, wide-scale emergency notifications and live data visualization during flood events.',
      tags: ['ESP32', 'IoT', 'Web Servers', 'MicroPython'],
      image: '/images/flood.png'
    },
    {
      id: 3,
      title: 'Smart Waste Management System',
      description: 'An automated "Smart Dustbin" designed to improve urban hygiene. Utilizes proximity sensors for touchless operation and real-time fill-level monitoring to optimize waste collection cycles through an integrated hardware unit.',
      tags: ['Arduino', 'Sensors', 'Automation', 'Hardware Prototyping'],
      image: '/images/dustbin.png'
    }
  ];

  return (
    <section className="projects">
      <div className="projects-container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="project-footer">
                <button 
                  className="project-btn"
                  onClick={() => {
                    const section = document.getElementById('projects-section');
                    if (section) section.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  View Project &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
