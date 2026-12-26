
import React from "react";

const services = [
  {
    number: "01",
    title: "General Service",
    description: "Complete vehicle inspection and routine maintenance."
  },
  {
    number: "02",
    title: "Oil Change",
    description: "Engine oil replacement and filter inspection."
  },
  {
    number: "03",
    title: "Brake Service",
    description: "Brake inspection, repair and maintenance."
  },
  {
    number: "04",
    title: "Engine Diagnostics",
    description: "Identify and diagnose vehicle performance issues."
  },
  {
    number: "05",
    title: "AC Service",
    description: "Air conditioning inspection and maintenance."
  },
  {
    number: "06",
    title: "Wheel Alignment",
    description: "Improve vehicle stability and tyre performance."
  }
];

function Services() {
  return (
    <section className="inner-page">
      <span className="eyebrow">OUR SERVICES</span>
      <h1>Professional care for every drive.</h1>
      <p className="page-description">
        Explore our vehicle maintenance and repair services.
      </p>

      <div className="feature-grid">
        {services.map((service) => (
          <div className="feature-card" key={service.number}>
            <span>{service.number}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
