
import React, { useState, useEffect } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import MyVehicles from "./pages/MyVehicles";
import Booking from "./pages/Booking";
import MyBookings from "./pages/MyBookings";
import AdminCustomers from "./pages/AdminCustomers";
import Login from "./auth/Login";
import Register from "./auth/Register";
import AdminPayments from "./pages/AdminPayments";
import AdminBookings from "./pages/AdminBookings";
import AdminVehicles from "./pages/AdminVehicles";
import { getCurrentUser } from "./api/api";

import "./styles/App.css";

function App() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setAuthLoading(false);
        return;
      }

      try {
        const userData = await getCurrentUser(token);
        setUser(userData);
      } catch (error) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      } finally {
        setAuthLoading(false);
      }
    };

    loadUser();
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  if (authLoading) {
    return <div className="loading-screen">Loading UrbanDrive...</div>;
  }

  return (
    <BrowserRouter>
      <Navbar user={user} onLogout={handleLogout} />

      <main>
        <Routes>
          {/* PUBLIC PAGES */}
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* LOGIN */}
          <Route
            path="/login"
            element={
              user
                ? <Navigate to={user.role === "admin" ? "/admin" : "/dashboard"} replace />
                : <Login onLogin={handleLogin} />
            }
          />

          {/* REGISTER */}
          <Route
            path="/register"
            element={
              user
                ? <Navigate to={user.role === "admin" ? "/admin" : "/dashboard"} replace />
                : <Register />
            }
          />

          {/* CUSTOMER DASHBOARD */}
          <Route
            path="/dashboard"
            element={
              !user
                ? <Navigate to="/login" replace />
                : user.role === "admin"
                  ? <Navigate to="/admin" replace />
                  : <Dashboard user={user} />
            }
          />

          {/* ADMIN DASHBOARD */}
          <Route
            path="/admin"
            element={
              !user
                ? <Navigate to="/login" replace />
                : user.role === "admin"
                  ? <AdminDashboard user={user} />
                  : <Navigate to="/dashboard" replace />
            }
          />
          <Route
  path="/admin/customers"
  element={
    user?.role === "admin"
      ? <AdminCustomers />
      : <Navigate to={user ? "/dashboard" : "/login"} replace />
  }
/>

<Route
  path="/admin/vehicles"
  element={
    user?.role === "admin" ? (
      <AdminVehicles />
    ) : (
      <Navigate
        to={user ? "/dashboard" : "/login"}
        replace
      />
    )
  }
/>

<Route
  path="/admin/bookings"
  element={
    user?.role === "admin" ? (
      <AdminBookings />
    ) : (
      <Navigate
        to={user ? "/dashboard" : "/login"}
        replace
      />
    )
  }
/>

<Route
  path="/admin/payments"
  element={
    user?.role === "admin" ? (
      <AdminPayments />
    ) : (
      <Navigate
        to={user ? "/dashboard" : "/login"}
        replace
      />
    )
  }
/>

          {/* MY VEHICLES */}
          <Route
            path="/my-vehicles"
            element={
              user && user.role !== "admin"
                ? <MyVehicles />
                : <Navigate to={user ? "/admin" : "/login"} replace />
            }
          />

          {/* BOOK A SERVICE */}
          <Route
            path="/book-service"
            element={
              user && user.role !== "admin"
                ? <Booking />
                : <Navigate to={user ? "/admin" : "/login"} replace />
            }
          />

          {/* MY BOOKINGS */}
          <Route
            path="/bookings"
            element={
              user && user.role !== "admin"
                ? <MyBookings />
                : <Navigate to={user ? "/admin" : "/login"} replace />
            }
          />

          {/* PAGE NOT FOUND */}
          <Route
            path="*"
            element={<h2 className="not-found">Page not found</h2>}
          />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
