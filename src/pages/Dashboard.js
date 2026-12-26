
import React from "react";
import { Link } from "react-router-dom";

function Dashboard({ user }) {
  return (
    <section className="inner-page dashboard-page">
      <span className="eyebrow">CUSTOMER DASHBOARD</span>

      <h1>Welcome, {user?.name || "User"}!</h1>

      <p className="page-description">
        Manage your vehicles and keep track of your service bookings.
      </p>

      <div className="feature-grid">
        <Link to="/my-vehicles" className="feature-card dashboard-card">
          <span>01</span>
          <h3>My Vehicles</h3>
          <p>Add, view and manage your vehicles.</p>
          <strong>Manage Vehicles →</strong>
        </Link>

        <Link to="/book-service" className="feature-card dashboard-card">
          <span>02</span>
          <h3>Book a Service</h3>
          <p>Schedule a service for your vehicle.</p>
          <strong>Book Now →</strong>
        </Link>

        <Link to="/bookings" className="feature-card dashboard-card">
          <span>03</span>
          <h3>My Bookings</h3>
          <p>View your service booking history.</p>
          <strong>View Bookings →</strong>
        </Link>
      </div>
    </section>
  );
}

export default Dashboard;
