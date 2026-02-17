import React from "react";
import "../styles/HowWeHelp.css";

const HowWeHelp = () => {
  return (
    <section className="help" id="how-we-work">
      <div className="help-header">
        <h2>How We Help</h2>
        <p>Three ways we partner with you to solve real problems.</p>
      </div>

      <div className="help-cards">
        {/* BUILD */}
        <div className="help-card">
          <h3>Build</h3>
          <p className="subtitle">
            Digital solutions that move your business forward
          </p>
          <p>
            From MVPs to enterprise applications, we design and develop custom
            software that solves real problems. Web, mobile, cloud, and
            AI-powered solutions built with rigor and focus.
          </p>
          <a href="/build">Explore Build Services →</a>
        </div>

        {/* LEAD */}
        <div className="help-card">
          <h3>Lead</h3>
          <p className="subtitle">
            Strategic guidance without the full-time commitment
          </p>
          <p>
            Technical leadership, roadmapping, AI strategy, and architecture
            for companies who need experienced guidance without adding
            headcount.
          </p>
          <a href="/lead">Explore Lead Services →</a>
        </div>

        {/* RESCUE */}
        <div className="help-card">
          <h3>Rescue</h3>
          <p className="subtitle">
            Restore momentum to stalled projects
          </p>
          <p>
            We diagnose what’s broken, stabilize what exists, and create a
            clear path to completion. No blame — just progress.
          </p>
          <a href="/rescue">Explore Rescue Services →</a>
        </div>
      </div>
    </section>
  );
};

export default HowWeHelp;
