import React from 'react';
import './About.css';

function About() {
  return (
    <section className="about">
      <div className="about-container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I am Adhithyan ER, an Electronics and Computer Engineering student specializing in the intersection of hardware architecture and modern web development. Currently, I serve as the Electronics Lead for the Equinox Racing team, where I architect the electrical systems and hardware integration for our BAJA SAE autonomous ATV project.
            </p>
            <p>
              My workflow is rooted in a high-performance Linux (i3wm) environment, where I bridge the gap between low-level embedded systems—utilizing ESP32 and MicroPython—and scalable frontend interfaces built with React and Vite. Beyond engineering logic, I am a Visual Designer proficient in the Adobe Creative Suite, dedicated to crafting high-impact digital assets, photo compositions, and professional visual identities. Whether I'm developing autonomous vehicle systems for competition or designing seamless full-stack applications, my goal is to build technically rigorous products that deliver a professional experience.
            </p>
          </div>
          <div className="skills">
            <h3>Skills & Technologies</h3>
            <div className="skills-grid">
              <div className="skill-card">
                <span className="skill-category">Embedded Systems & IoT</span>
                <p>Microcontrollers, Sensors, Wireless Communication, IoT Protocols</p>
              </div>
              <div className="skill-card">
                <span className="skill-category">Circuit Design</span>
                <p>PCB Design, Schematic Capture, Analog/Digital Circuits, Simulation</p>
              </div>
              <div className="skill-card">
                <span className="skill-category">Visual Design</span>
                <p>Livery Design, Poster Design</p>
              </div>
              <div className="skill-card">
                <span className="skill-category">Linux & Development Environments</span>
                <p>Linux Administration, Shell Scripting, IDE Configuration, DevOps Tools</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
