
import React, { useEffect, useState } from "react";
import { getMyBookings, getMyVehicles } from "../api/api";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadBookings = async () => {
      try {
        const [bookingData, vehicleData] = await Promise.all([
          getMyBookings(),
          getMyVehicles(),
        ]);

        setBookings(
          Array.isArray(bookingData)
            ? bookingData
            : bookingData.bookings || bookingData.data || []
        );

        setVehicles(
          Array.isArray(vehicleData)
            ? vehicleData
            : vehicleData.vehicles || vehicleData.data || []
        );
      } catch (err) {
        setError(err.message || "Unable to load bookings.");
      } finally {
        setLoading(false);
      }
    };

    loadBookings();
  }, []);

  const getVehicle = (vehicleId) => {
    const id =
      typeof vehicleId === "object" && vehicleId !== null
        ? vehicleId._id
        : vehicleId;

    return vehicles.find((vehicle) => vehicle._id === id);
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const [year, month, day] = date.split("-");

    return `${day}-${month}-${year}`;
  };

  if (loading) {
    return <div className="inner-page">Loading your bookings...</div>;
  }

  return (
    <section className="inner-page my-bookings-page">
      <div className="bookings-heading">
        <span className="eyebrow">CUSTOMER DASHBOARD</span>
        <h1>My Bookings</h1>
        <p className="page-description">
          Track your service appointments and payment details.
        </p>
      </div>

      {error && (
        <div className="vehicle-message error-message">
          {error}
        </div>
      )}

      {!error && bookings.length === 0 ? (
        <div className="empty-bookings">
          <h2>No bookings yet</h2>
          <p>You haven't scheduled any vehicle services.</p>
          <a href="/book-service" className="primary-btn">
            Book a Service
          </a>
        </div>
      ) : (
        <div className="bookings-grid">
          {bookings.map((booking) => {
            const vehicle = getVehicle(booking.vehicleId);

            return (
              <div className="booking-card" key={booking._id}>
                <div className="booking-card-header">
                  <div>
                    <span className="booking-label">SERVICE BOOKING</span>
                    <h2>{booking.serviceType}</h2>
                  </div>

                  <span className="payment-status">
                    {booking.paymentStatus || "Pending"}
                  </span>
                </div>

                <div className="booking-details">
                  <div>
                    <span>Vehicle</span>
                    <strong>
                      {vehicle
                        ? `${vehicle.name} (${vehicle.number})`
                        : "Vehicle details unavailable"}
                    </strong>
                  </div>

                  <div>
                    <span>Booking Date</span>
                    <strong>{formatDate(booking.bookingDate)}</strong>
                  </div>

                  <div>
                    <span>Payment Amount</span>
                    <strong>₹{Number(booking.amount || 0).toFixed(2)}</strong>
                  </div>

                  <div>
                    <span>Payment Mode</span>
                    <strong>{booking.paymentMode || "Not specified"}</strong>
                  </div>

                  <div>
                    <span>Booking ID</span>
                    <strong className="booking-id">{booking._id}</strong>
                  </div>
                </div>

                {booking.description && (
                  <div className="booking-description">
                    <span>Description</span>
                    <p>{booking.description}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default MyBookings;
