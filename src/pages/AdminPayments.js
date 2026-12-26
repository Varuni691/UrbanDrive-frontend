import React, { useEffect, useState } from "react";

function AdminPayments() {
  const [payments, setPayments] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    const fetchPayments = async () => {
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
          throw new Error(data.message || "Failed to fetch payments");
        }

        setPayments(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, []);

  const updatePaymentStatus = async (payment, status) => {
    try {
      setUpdatingId(payment._id);
      setError("");
      setSuccess("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/bookings/payment/${payment._id}`,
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
        throw new Error(data.message || "Failed to update payment");
      }

      setPayments((previous) =>
        previous.map((item) =>
          item._id === payment._id
            ? { ...item, paymentStatus: data.paymentStatus }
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

  const pendingPayments = payments.filter(
    (payment) => payment.paymentStatus === "Pending"
  );

  const paidPayments = payments.filter(
    (payment) => payment.paymentStatus === "Paid"
  );

  const failedPayments = payments.filter(
    (payment) => payment.paymentStatus === "Failed"
  );

  const totalAmount = paidPayments.reduce(
    (total, payment) => total + (Number(payment.amount) || 0),
    0
  );

  const filteredPayments = payments.filter((payment) => {
    const searchText = search.toLowerCase();

    return [
      payment.customerName,
      payment.customerEmail,
      payment.serviceType,
      payment.vehicleName,
      payment.registrationNumber,
      payment.paymentStatus,
      payment.paymentMode,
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
    <section className="inner-page admin-payments-page">
      <span className="eyebrow">ADMINISTRATION</span>

      <h1>Payment Management</h1>

      <p className="page-description">
        Monitor customer booking payments and manage payment statuses.
      </p>

      <div className="payment-summary">
        <div>
          <span>Total Payment Records</span>
          <h2>{payments.length}</h2>
        </div>

        <div>
          <span>Successful Payments</span>
          <h2>{paidPayments.length}</h2>
        </div>

        <div>
          <span>Pending Payments</span>
          <h2>{pendingPayments.length}</h2>
        </div>

        <div>
          <span>Failed Payments</span>
          <h2>{failedPayments.length}</h2>
        </div>

        <div>
          <span>Total Amount Marked Paid</span>
          <h2>₹{totalAmount.toLocaleString("en-IN")}</h2>
        </div>
      </div>

      <div className="payment-admin-toolbar">
        <input
          type="text"
          placeholder="Search customer, email, service or payment status..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && <p>Loading payment records...</p>}

      {error && <p className="admin-error">{error}</p>}

      {success && <p className="admin-success">{success}</p>}

      {!loading && !error && (
        <div className="admin-payment-table-wrapper">
          <table className="admin-payment-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Email</th>
                <th>Booking ID</th>
                <th>Service</th>
                <th>Amount</th>
                <th>Payment Mode</th>
                <th>Payment Status</th>
                <th>Update Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredPayments.map((payment) => (
                <tr key={payment._id}>
                  <td>{payment.customerName || "Unknown"}</td>

                  <td>{payment.customerEmail || "Unknown"}</td>

                  <td>{payment._id}</td>

                  <td>{payment.serviceType || "N/A"}</td>

                  <td>
                    ₹{Number(payment.amount || 0).toLocaleString("en-IN")}
                  </td>

                  <td>{payment.paymentMode || "N/A"}</td>

                  <td>
                    <span
                      className={`payment-status ${getStatusClass(
                        payment.paymentStatus
                      )}`}
                    >
                      {payment.paymentStatus || "Pending"}
                    </span>
                  </td>

                  <td>
                    <div className="payment-admin-actions">
                      <select
                        value={payment.paymentStatus || "Pending"}
                        onChange={(e) =>
                          updatePaymentStatus(payment, e.target.value)
                        }
                        disabled={updatingId === payment._id}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Paid">Paid</option>
                        <option value="Failed">Failed</option>
                      </select>

                      {updatingId === payment._id && (
                        <span className="payment-saving">Saving...</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredPayments.length === 0 && (
            <p className="empty-message">
              No matching payment records found.
            </p>
          )}
        </div>
      )}
    </section>
  );
}

export default AdminPayments;