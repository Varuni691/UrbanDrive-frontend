import React, { useEffect, useState } from "react";

function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:5000/api/bookings",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch bookings");
        }

        setBookings(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const handleStatusChange = (id, status) => {
    setBookings((previous) =>
      previous.map((booking) =>
        booking._id === id
          ? { ...booking, newPaymentStatus: status }
          : booking
      )
    );
  };

  const updatePaymentStatus = async (booking) => {
    try {
      setUpdatingId(booking._id);
      setError("");
      setSuccess("");

      const status = booking.newPaymentStatus || booking.paymentStatus;
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/bookings/payment/${booking._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update payment status");
      }

      setBookings((previous) =>
        previous.map((item) =>
          item._id === booking._id
            ? {
                ...item,
                paymentStatus: data.paymentStatus,
                newPaymentStatus: undefined,
              }
            : item
        )
      );

      setSuccess("Payment status updated successfully.");
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredBookings = bookings.filter((booking) => {
    const searchText = search.toLowerCase();

    return [
      booking.customerName,
      booking.customerEmail,
      booking.vehicleName,
      booking.registrationNumber,
      booking.serviceType,
      booking.paymentStatus,
    ].some((value) =>
      String(value || "").toLowerCase().includes(searchText)
    );
  });

  const getStatusClass = (status) => {
    if (status === "Paid") return "payment-paid";
    if (status === "Failed") return "payment-failed";
    return "payment-pending";
  };

  return (
    <section className="inner-page admin-bookings-page">
      <span className="eyebrow">ADMINISTRATION</span>

      <h1>Booking Management</h1>

      <p className="page-description">
        View customer bookings and manage their payment status.
      </p>

      <div className="booking-summary">
        <div>
          <span>Total Bookings</span>
          <h2>{bookings.length}</h2>
        </div>

        <div>
          <span>Pending Payments</span>
          <h2>
            {bookings.filter((b) => b.paymentStatus === "Pending").length}
          </h2>
        </div>

        <div>
          <span>Paid Bookings</span>
          <h2>
            {bookings.filter((b) => b.paymentStatus === "Paid").length}
          </h2>
        </div>
      </div>

      <div className="booking-admin-toolbar">
        <input
          type="text"
          placeholder="Search customer, vehicle, service or status..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && <p>Loading bookings...</p>}

      {error && <p className="admin-error">{error}</p>}

      {success && <p className="admin-success">{success}</p>}

      {!loading && !error && (
        <div className="admin-booking-table-wrapper">
          <table className="admin-booking-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Email</th>
                <th>Vehicle</th>
                <th>Registration</th>
                <th>Service</th>
                <th>Booking Date</th>
                <th>Amount</th>
                <th>Payment Mode</th>
                <th>Payment Status</th>
                <th>Update Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredBookings.map((booking) => (
                <tr key={booking._id}>
                  <td>{booking.customerName}</td>
                  <td>{booking.customerEmail}</td>
                  <td>{booking.vehicleName}</td>
                  <td>{booking.registrationNumber}</td>
                  <td>{booking.serviceType || "N/A"}</td>
                  <td>
                    {booking.bookingDate
                      ? new Date(booking.bookingDate).toLocaleDateString()
                      : "N/A"}
                  </td>
                  <td>₹{booking.amount ?? 0}</td>
                  <td>{booking.paymentMode || "N/A"}</td>
                  <td>
                    <span
                      className={`payment-status ${getStatusClass(
                        booking.paymentStatus
                      )}`}
                    >
                      {booking.paymentStatus || "Pending"}
                    </span>
                  </td>
                  <td>
                    <div className="booking-status-actions">
                      <select
                        value={
                          booking.newPaymentStatus || booking.paymentStatus
                        }
                        onChange={(e) =>
                          handleStatusChange(booking._id, e.target.value)
                        }
                      >
                        <option value="Pending">Pending</option>
                        <option value="Paid">Paid</option>
                        <option value="Failed">Failed</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => updatePaymentStatus(booking)}
                        disabled={
                          updatingId === booking._id ||
                          (booking.newPaymentStatus || booking.paymentStatus) ===
                            booking.paymentStatus
                        }
                      >
                        {updatingId === booking._id ? "Saving..." : "Save"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredBookings.length === 0 && (
            <p className="empty-message">No matching bookings found.</p>
          )}
        </div>
      )}
    </section>
  );
}

export default AdminBookings;