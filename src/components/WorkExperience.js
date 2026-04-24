import React from 'react';
import './WorkExperience.css';

function WorkExperience() {
  const experiences = [
    {
      id: 1,
      company: 'Equinox Racing (SAEINDIA aBAJA)',
      position: 'Electronics Intern',
      period: 'Current, 2026',
      description: '',
      achievements: [
        <><strong style={{color: '#c4b5fd'}}>Circuit Design:</strong> Architecting custom PCB layouts and integrating a high-performance ECU for autonomous vehicle control.</>,
        <><strong style={{color: '#c4b5fd'}}>Prototyping:</strong> Developing and validating robust hardware systems and wiring harnesses for extreme off-road performance.</>
      ]
    }
  ];

  return (
    <section className="experience">
      <div className="experience-container">
        <h2 className="section-title">Work Experience</h2>
        <div className="experience-timeline">
          {experiences.map((exp) => (
            <div key={exp.id} className="experience-item">
              <div className="experience-content">
                <h3 className="job-title">{exp.position}</h3>
                <p className="company">{exp.company}</p>
                <p className="period">{exp.period}</p>
                {exp.description && <p className="description">{exp.description}</p>}
                <ul className="achievements">
                  {exp.achievements.map((achievement, idx) => (
                    <li key={idx}>✓ {achievement}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WorkExperience;
