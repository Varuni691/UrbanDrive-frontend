import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyVehicles, createBooking } from "../api/api";

// FIXED SERVICE PRICES
const SERVICE_PRICES = {
  "General Service": 2000,
  "Oil Change": 1000,
  "Brake Service": 1500,
  "Engine Diagnostics": 800,
  "AC Service": 1200,
  "Wheel Alignment": 700,
};

export default function Booking() {
  const navigate = useNavigate();

  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    vehicleId: "",
    serviceType: "",
    bookingDate: "",
    description: "",
  });

  const selectedPrice = SERVICE_PRICES[formData.serviceType];

  const today = (() => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  })();

  useEffect(() => {
    const loadVehicles = async () => {
      try {
        const data = await getMyVehicles();

        const vehicleList = Array.isArray(data)
          ? data
          : data.vehicles || data.data || [];

        setVehicles(vehicleList);
      } catch (err) {
        setError(err.message || "Unable to load vehicles");
      } finally {
        setLoading(false);
      }
    };

    loadVehicles();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!formData.vehicleId || !formData.serviceType || !formData.bookingDate) {
      setError("Please fill in all required fields.");
      return;
    }

    setSaving(true);

    try {
      const booking = await createBooking(formData);

      setMessage(
        `Your booking was created successfully! Service amount: ₹${Number(
          booking.amount
        ).toLocaleString("en-IN")}`
      );

      setFormData({
        vehicleId: "",
        serviceType: "",
        bookingDate: "",
        description: "",
      });
    } catch (err) {
      setError(err.message || "Unable to create booking.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="inner-page">Loading your vehicles...</div>;
  }

  return (
    <div className="booking-page">
      <div className="booking-container">
        <div className="booking-heading">
          <p className="section-label">URBANDRIVE SERVICES</p>
          <h1>Book Your Service</h1>
          <p>
            Choose your vehicle and schedule your next service appointment.
          </p>
        </div>

        {vehicles.length === 0 ? (
          <div className="booking-form-card">
            <h2>No vehicles registered</h2>
            <p>Please add a vehicle before booking a service.</p>
            <button
              className="primary-btn"
              onClick={() => navigate("/my-vehicles")}
            >
              Add Vehicle
            </button>
          </div>
        ) : (
          <form className="booking-form-card" onSubmit={handleSubmit}>
            {message && (
              <div className="vehicle-message success-message">
                {message}
              </div>
            )}

            {error && (
              <div className="vehicle-message error-message">
                {error}
              </div>
            )}

            <div className="form-group">
              <label>Select Vehicle *</label>
              <select
                name="vehicleId"
                value={formData.vehicleId}
                onChange={handleChange}
                required
              >
                <option value="">Choose your vehicle</option>
                {vehicles.map((vehicle) => (
                  <option key={vehicle._id} value={vehicle._id}>
                    {vehicle.name} - {vehicle.number}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Select Service *</label>
              <select
                name="serviceType"
                value={formData.serviceType}
                onChange={handleChange}
                required
              >
                <option value="">Choose a service</option>

                {Object.entries(SERVICE_PRICES).map(([service, price]) => (
                  <option key={service} value={service}>
                    {service} - ₹{price.toLocaleString("en-IN")}
                  </option>
                ))}
              </select>
            </div>

            {formData.serviceType && (
              <div className="form-group">
                <label>Service Amount</label>
                <h2>
                  ₹{selectedPrice.toLocaleString("en-IN")}
                </h2>
                <p>The displayed price is the fixed price for this service.</p>
              </div>
            )}

            <div className="form-group">
              <label>Preferred Booking Date *</label>
              <input
                type="date"
                name="bookingDate"
                value={formData.bookingDate}
                onChange={handleChange}
                min={today}
                required
              />
            </div>

            <div className="form-group">
              <label>Description (Optional)</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe any issues or special requirements..."
                rows="4"
              />
            </div>

            <button
              type="submit"
              className="primary-btn"
              disabled={saving}
            >
              {saving ? "Booking..." : "Confirm Booking"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}