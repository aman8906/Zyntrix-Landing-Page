import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
//import "./App.css"
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

import Bitcoin from "./pages/Bitcoin";
import ContactSection from "./components/Contact";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import Process from "./components/Process";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import HowWeHelp from "./components/HowWeHelp";
import "./App.css";


function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <Routes>
      {/* LANDING PAGE */}
      <Route
        path="/"
        element={
          <div className={darkMode ? "app dark" : "app"}>
            <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
            <Hero />
           
            <Services />
            <WhyUs />
            <Process />
            <HowWeHelp />
            <CTA />
            <ContactSection />
            <Footer />
          </div>
        }
      />

      {/* BITCOIN PAGE */}
      <Route path="/bitcoin" element={<Bitcoin />} />
      
    </Routes>
  );
}

export default App;
