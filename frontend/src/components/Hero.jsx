import React from "react";
import { Link } from "react-router-dom";
import "../styles/Hero.css";

const Hero = () => {
  return (
  <section id="hero" className="hero">

      <div className="hero-content">
        <h1>
          Navigate the Digital Future <span>With Confidence</span>
        </h1>

        <p>
          We build, lead, and rescue digital initiatives for companies who need
          results — not just code.
        </p>

        <div className="hero-buttons">
         <a href="#contact" className="btn btn-secondary">
            Start a Conversation
          </a>

          <a href="#how-we-work" className="btn btn-secondary">
            See How We Work
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
