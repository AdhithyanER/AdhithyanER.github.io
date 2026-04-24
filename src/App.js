import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import Navigation from './components/Navigation';
import Home from './components/Home';
import About from './components/About';
import WorkExperience from './components/WorkExperience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import ContactModal from './components/ContactModal';

// Reusable scroll animation wrapper
function FadeInSection({ children, id, setActiveSection, sectionName }) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (setActiveSection && sectionName) {
              setActiveSection(sectionName);
            }
          }
        });
      },
      { threshold: 0.3 }
    );
    
    if (domRef.current) observer.observe(domRef.current);
    
    return () => {
      if (domRef.current) observer.unobserve(domRef.current);
    };
  }, [setActiveSection, sectionName]);

  return (
    <div
      id={id}
      className={`fade-in-section ${isVisible ? 'is-visible' : ''}`}
      ref={domRef}
    >
      {children}
    </div>
  );
}

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="app">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} openModal={openModal} />
      <main className="main-content">
        <FadeInSection id="home-section" setActiveSection={setActiveSection} sectionName="home">
          <Home setActiveSection={setActiveSection} />
        </FadeInSection>
        <FadeInSection id="projects-section" setActiveSection={setActiveSection} sectionName="projects">
          <Projects />
        </FadeInSection>
        <FadeInSection id="experience-section" setActiveSection={setActiveSection} sectionName="experience">
          <WorkExperience />
        </FadeInSection>
        <FadeInSection id="about-section" setActiveSection={setActiveSection} sectionName="about">
          <About />
        </FadeInSection>
        {/* Contact has its own staggered animation logic internally */}
        <Contact setActiveSection={setActiveSection} />
      </main>
      <ContactModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}

export default App;
