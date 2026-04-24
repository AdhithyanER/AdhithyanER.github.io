import React, { useState } from 'react';
import './ContactModal.css';

function ContactModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Get In Touch</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <div className="contact-info-modal">
            <div className="info-item-modal">
              <span className="info-icon-modal">📧</span>
              <div>
                <h3>Email</h3>
                <p>your.email@example.com</p>
              </div>
            </div>
            <div className="info-item-modal">
              <span className="info-icon-modal">📱</span>
              <div>
                <h3>Phone</h3>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="info-item-modal">
              <span className="info-icon-modal">📍</span>
              <div>
                <h3>Location</h3>
                <p>Your City, Country</p>
              </div>
            </div>
            <div className="info-item-modal">
              <span className="info-icon-modal">💼</span>
              <div>
                <h3>LinkedIn</h3>
                <p>linkedin.com/in/yourprofile</p>
              </div>
            </div>
          </div>

          <div className="contact-form-modal">
            <h3>Send a Message</h3>
            <form>
              <div className="form-group-modal">
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className="form-group-modal">
                <input type="email" placeholder="Your Email" required />
              </div>
              <div className="form-group-modal">
                <input type="text" placeholder="Subject" required />
              </div>
              <div className="form-group-modal">
                <textarea placeholder="Your Message" rows="4" required></textarea>
              </div>
              <button type="submit" className="submit-btn-modal">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactModal;
