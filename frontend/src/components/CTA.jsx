// src/components/CTASection.jsx
import React from "react";
//import "../styles/CTASection.css";

const CTASection = () => {
  return (
    <section className="cta-section">
      <div className="container">
        <h2 className="cta-title">Ready to Build Something Amazing?</h2>
        <p className="cta-description">
          Let’s start a conversation about your project. Whether you need custom software, technical leadership, or project rescue, we’re here to help you move forward.
        </p>
        <div className="cta-buttons">
          <a href="#services" className="cta-btn primary-btn">Start With Discovery</a>
          <a href="#contact" className="cta-btn secondary-btn">Talk To Us</a>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
