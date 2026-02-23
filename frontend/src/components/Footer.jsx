import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/image1.png";
import "../styles/Footer.css";

const Footer = ({ darkMode }) => {
  return (
    <footer className="footer">
      <div className="footer-container">

       {/* LEFT */}
<div className="footer-left">
  <div className="footer-logo">
    <img src={logo} alt="Zyntrix Logo" />
  </div>

  

          <p>
            Custom software, technical leadership, and project rescue.
          </p>
        </div>

        {/* 🔥 IMPORTANT WRAPPER (THIS FIXES MOBILE) */}
        <div className="footer-links-wrapper">

          {/* Company */}
          <div className="footer-links">
            <h4>Company</h4>
            <ul>
              <li><Link to="/values">Our Values</Link></li>
              <li><Link to="/ventures">Ventures</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-links">
            <h4>Services</h4>
            <ul>
              <li><Link to="/build">Build</Link></li>
              <li><Link to="/lead">Lead</Link></li>
              <li><Link to="/rescue">Rescue</Link></li>
              <li><Link to="/bitcoin">Bitcoin</Link></li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <hr />
        <p>© {new Date().getFullYear()} Zyntrix. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;