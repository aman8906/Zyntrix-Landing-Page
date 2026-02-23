import React, { useState, useEffect } from "react";
import { FaSun, FaMoon } from "react-icons/fa";
import "../styles/Navbar.css";
import Logo from "../assets/image1.png";

const Navbar = ({ darkMode, setDarkMode }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  // Scroll lock when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  return (
    <header className={`navbar ${darkMode ? "dark" : ""}`}>
      <div className="navbar-container">
        <div className="navbar-inner">

          {/* Logo */}
          <a href="#hero" className="navbar-logo">
            <img src={Logo} alt="Zyntrix Logo" />
          </a>

          {/* Desktop Menu */}
          <nav className="navbar-menu">
            <a href="#services">Services</a>
            <a href="#why-us">Why Us</a>
            <a href="#process">Process</a>
            <a href="#contact">Contact</a>
          </nav>

          {/* Desktop Actions */}
          <div className="navbar-actions">
            {/* Dark Mode Toggle */}
            <button
              className={`theme-toggle ${darkMode ? "active" : ""}`}
              onClick={() => setDarkMode(!darkMode)}
            >
              <span className="toggle-thumb">
                {darkMode ? <FaMoon /> : <FaSun />}
              </span>
            </button>

            <a href="#contact" className="start-btn">
              Start
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className={`mobile-menu ${darkMode ? "dark" : ""}`}>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#why-us" onClick={() => setMenuOpen(false)}>Why Us</a>
          <a href="#process" onClick={() => setMenuOpen(false)}>Process</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>

          <button
            className={`theme-toggle ${darkMode ? "active" : ""}`}
            onClick={() => setDarkMode(!darkMode)}
          >
            <span className="toggle-thumb">
              {darkMode ? <FaMoon /> : <FaSun />}
            </span>
          </button>

          <a href="#contact" className="start-btn full">
            Start
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;