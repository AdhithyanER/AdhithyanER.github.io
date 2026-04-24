import React, { useEffect, useRef, useState } from 'react';
import './Contact.css';

function Contact({ setActiveSection }) {
  const [isVisible, setIsVisible] = useState(false);
  const contactRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (setActiveSection) {
            setActiveSection('contact');
          }
        } else {
          setIsVisible(false); // Reset visibility when scrolled out of view
        }
      },
      { threshold: 0.2 } // Triggers when 20% of the section is visible
    );

    if (contactRef.current) {
      observer.observe(contactRef.current);
    }

    return () => {
      if (contactRef.current) observer.unobserve(contactRef.current);
    };
  }, []);

  return (
    <section 
      className={`contact ${isVisible ? 'fade-in-visible' : ''}`} 
      id="contact-section" 
      ref={contactRef}
    >
      <div className="contact-huge-text">
        <div className="text-line white-text">LET'S WORK</div>
        <div className="text-line grey-text">TOGETHER</div>
      </div>
      
      <div className="contact-footer-info">
        <a href="mailto:adhithyan.er.engineer@gmail.com" className="contact-email">adhithyan.er.engineer@gmail.com</a>
        <p className="contact-phone">+91 7306043173</p>
        <p className="contact-location">KOTTAYAM, KERALA, INDIA</p>
      </div>
    </section>
  );
}

export default Contact;
