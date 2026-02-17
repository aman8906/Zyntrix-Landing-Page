// src/components/ProcessSectionRedux.jsx
import React from "react";
import { useSelector } from "react-redux";
import "../styles/ProcessSection.css";

const ProcessSectionRedux = () => {
  const processSteps = useSelector(state => state.content.process);

  return (
    <section id="process" className="process-section">
      <div className="container">
        <h2 className="section-title">Our Process</h2>
        <div className="process-grid">
          {processSteps.map((step, idx) => (
            <div className="process-step" key={idx}>
              <div className="step-number">{idx + 1}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSectionRedux;
