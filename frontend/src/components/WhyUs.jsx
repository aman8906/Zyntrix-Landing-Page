// src/components/WhyUsSectionRedux.jsx
import React from "react";
import { useSelector } from "react-redux";
import "../styles/WhyUsSection.css";

const WhyUsSectionRedux = () => {
  const reasons = useSelector(state => state.content.whyUs);

  return (
    <section id="why-us" className="why-us-section">
      <div className="container">
        <h2 className="section-title">Why Choose Us</h2>
        <div className="why-us-grid">
          {reasons.map((reason, idx) => (
            <div className="why-us-card" key={idx}>
              <h3 className="card-title">{reason.title}</h3>
              <p className="card-description">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUsSectionRedux;
