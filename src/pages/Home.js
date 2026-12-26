
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            YOUR JOURNEY, OUR RESPONSIBILITY
          </span>

          <h1>
            Car care made
            <span> simple.</span>
            <br />
            Drive with confidence.
          </h1>

          <p>
            Book trusted vehicle services, manage your vehicles
            and keep your car running at its best — all in one place.
          </p>

          <div className="hero-actions">
            <Link to="/services" className="primary-button">
              Explore Services →
            </Link>

            <Link to="/register" className="secondary-button">
              Create Account
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <h3>24/7</h3>
              <p>Booking Access</p>
            </div>
            <div>
              <h3>Easy</h3>
              <p>Online Scheduling</p>
            </div>
            <div>
              <h3>Reliable</h3>
              <p>Vehicle Care</p>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-overlay">
            <span>PREMIUM VEHICLE CARE</span>
            <h2>Every mile matters.</h2>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="section-heading">
          <span className="eyebrow">WHY URBANDRIVE?</span>
          <h2>Everything your car needs.</h2>
          <p>
            A simpler way to maintain, manage and service your vehicle.
          </p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <span>01</span>
            <h3>Easy Booking</h3>
            <p>Schedule your vehicle service online without the hassle.</p>
          </div>

          <div className="feature-card">
            <span>02</span>
            <h3>Vehicle Management</h3>
            <p>Keep your vehicle information organized in one place.</p>
          </div>

          <div className="feature-card">
            <span>03</span>
            <h3>Track Services</h3>
            <p>View your bookings and stay updated on service status.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
