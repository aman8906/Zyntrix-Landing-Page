// src/components/ServicesCardsRedux.jsx
import React from "react";
import { useSelector } from "react-redux";
import "../styles/ServicesCards.css";

const ServicesCardsRedux = () => {
  const services = useSelector(state => state.services);

  return (
    <section id="services" className="services-section">
      <div className="container">
        <h2 className="section-title">Our Services</h2>
        <div className="cards-grid">
          {services.map(service => (
            <div className="service-card" key={service.id}>
              <h3 className="card-title">{service.title}</h3>
              <p className="card-description">{service.description}</p>
              {service.details.map((detail, idx) => (
                <div key={idx} className="card-detail">
                  <h4>{detail.subtitle}</h4>
                  <ul>
                    {detail.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesCardsRedux;
