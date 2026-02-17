import React, { useState, useEffect } from "react";
import { FaSun, FaMoon } from "react-icons/fa";
import "../App.css"
import Logo from "../assets/image1.png"; // import your logo
const Navbar = ({ darkMode, setDarkMode }) => {
  const [menuOpen, setMenuOpen] = useState(false);


  // Scroll lock when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white dark:bg-[#0B0F1A] shadow">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">

     {/* Logo */}
         <div className="flex items-center gap-2">
           <a href="#hero">
  <img
    src={Logo}
    alt="Zyntrix Logo"
    className="w-40 h-20"
    
  />
  </a>
</div>


          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#services" className="nav-link">Services</a>
            <a href="#why-us" className="nav-link">Why Us</a>
            <a href="#process" className="nav-link">Process</a>
            <a href="#contact" className="nav-link">Contact</a>
          </nav>

          {/* Right Actions (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="w-14 h-7 flex items-center bg-gray-300 dark:bg-gray-700 rounded-full p-1 relative transition-colors"
            >
              <div
                className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full flex items-center justify-center text-yellow-500 dark:text-gray-200 transform transition-transform
                  ${darkMode ? "translate-x-7" : "translate-x-0"}`}
              >
                {darkMode ? <FaMoon size={12} /> : <FaSun size={12} />}
              </div>
            </button>

            <a
              href="#contact"
              className="px-4 py-2 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700"
            >
              Start
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col justify-between w-6 h-6 text-gray-800 dark:text-white"
          >
            <span
              className={`block h-0.5 bg-current transition-transform ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
            ></span>
            <span
              className={`block h-0.5 bg-current transition-opacity ${menuOpen ? "opacity-0" : "opacity-100"}`}
            ></span>
            <span
              className={`block h-0.5 bg-current transition-transform ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
            ></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-[#0B0F1A] border-t dark:border-gray-800">
          <div className="flex flex-col px-6 py-6 gap-6 items-center">
            <a href="#services" onClick={() => setMenuOpen(false)} className="text-lg font-medium">Services</a>
            <a href="#why-us" onClick={() => setMenuOpen(false)} className="text-lg font-medium">Why Us</a>
            <a href="#process" onClick={() => setMenuOpen(false)} className="text-lg font-medium">Process</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="text-lg font-medium">Contact</a>

            {/* Mobile Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="w-14 h-7 flex items-center bg-gray-300 dark:bg-gray-700 rounded-full p-1 relative transition-colors mt-2"
            >
              <div
                className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full flex items-center justify-center text-yellow-500 dark:text-gray-200 transform transition-transform
                  ${darkMode ? "translate-x-7" : "translate-x-0"}`}
              >
                {darkMode ? <FaMoon size={12} /> : <FaSun size={12} />}
              </div>
            </button>

            <a
              href="#contact"
              className="mt-4 w-full text-center px-4 py-2 rounded-md bg-blue-600 text-white"
            >
              Start
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
