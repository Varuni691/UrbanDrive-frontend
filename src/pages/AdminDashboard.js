
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function AdminDashboard({ user }) {
  const [stats, setStats] = useState({
    customers: 0,
    vehicles: 0,
    bookings: 0,
    pendingPayments: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboardStats = async () => {
      try {
        const token = localStorage.getItem("token");

        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const [customerResponse, vehicleResponse, bookingResponse] =
          await Promise.all([
            fetch("http://localhost:5000/api/auth/all-users", {
              headers,
            }),
            fetch("http://localhost:5000/api/vehicles", {
              headers,
            }),
            fetch("http://localhost:5000/api/bookings", {
              headers,
            }),
          ]);

        if (
          !customerResponse.ok ||
          !vehicleResponse.ok ||
          !bookingResponse.ok
        ) {
          throw new Error("Unable to load dashboard statistics.");
        }

        const customersData = await customerResponse.json();
        const vehiclesData = await vehicleResponse.json();
        const bookingsData = await bookingResponse.json();

        const customers = Array.isArray(customersData)
          ? customersData.filter(
              (customer) => customer.role === "user"
            ).length
          : 0;

        const vehicles = Array.isArray(vehiclesData)
          ? vehiclesData.length
          : 0;

        const bookings = Array.isArray(bookingsData)
          ? bookingsData.length
          : 0;

        const pendingPayments = Array.isArray(bookingsData)
          ? bookingsData.filter(
              (booking) => booking.paymentStatus === "Pending"
            ).length
          : 0;

        setStats({
          customers,
          vehicles,
          bookings,
          pendingPayments,
        });
      } catch (err) {
        console.error("Dashboard statistics error:", err);
        setError(err.message || "Failed to load dashboard statistics.");
      } finally {
        setLoading(false);
      }
    };

    loadDashboardStats();
  }, []);

  return (
    <section className="inner-page dashboard-page">
      <span className="eyebrow">ADMINISTRATION</span>

      <h1>Welcome, {user?.name || "Administrator"}!</h1>

      <p className="page-description">
        Manage UrbanDrive customers, vehicles, bookings and payments.
      </p>

      <h2 className="admin-stats-heading">Dashboard Overview</h2>

      {error && (
        <div className="vehicle-message error-message">
          {error}
        </div>
      )}

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <span className="admin-stat-icon">👥</span>
          <p>Total Customers</p>
          <h2>{loading ? "..." : stats.customers}</h2>
        </div>

        <div className="admin-stat-card">
          <span className="admin-stat-icon">🚗</span>
          <p>Total Vehicles</p>
          <h2>{loading ? "..." : stats.vehicles}</h2>
        </div>

        <div className="admin-stat-card">
          <span className="admin-stat-icon">📅</span>
          <p>Total Bookings</p>
          <h2>{loading ? "..." : stats.bookings}</h2>
        </div>

        <div className="admin-stat-card">
          <span className="admin-stat-icon">💳</span>
          <p>Pending Payments</p>
          <h2>{loading ? "..." : stats.pendingPayments}</h2>
        </div>
      </div>

      <h2 className="admin-stats-heading">Administration Modules</h2>

      <div className="feature-grid">
        <Link
          to="/admin/customers"
          className="feature-card dashboard-card"
        >
          <span>01</span>
          <h3>Customers</h3>
          <p>View and manage registered customers.</p>
          <strong>Customer Management →</strong>
        </Link>

        <Link
          to="/admin/vehicles"
          className="feature-card dashboard-card"
        >
          <span>02</span>
          <h3>Vehicles</h3>
          <p>View all registered customer vehicles.</p>
          <strong>Vehicle Management →</strong>
        </Link>

        <Link
          to="/admin/bookings"
          className="feature-card dashboard-card"
        >
          <span>03</span>
          <h3>Bookings</h3>
          <p>View customer bookings and manage payment status.</p>
          <strong>Booking Management →</strong>
        </Link>

        <Link
          to="/admin/payments"
          className="feature-card dashboard-card"
        >
          <span>04</span>
          <h3>Payments</h3>
          <p>View payment records and monitor payment statuses.</p>
          <strong>Payment Management →</strong>
        </Link>
      </div>
    </section>
  );
}

export default AdminDashboard;
