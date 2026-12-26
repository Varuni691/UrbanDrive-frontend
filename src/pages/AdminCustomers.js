
import React, { useEffect, useState } from "react";

function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:5000/api/auth/all-users",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch customers");
        }

        setCustomers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  const filteredCustomers = customers.filter((customer) => {
    const searchText = search.toLowerCase();

    return (
      customer.name?.toLowerCase().includes(searchText) ||
      customer.email?.toLowerCase().includes(searchText)
    );
  });

  return (
    <section className="inner-page admin-customers-page">
      <span className="eyebrow">ADMINISTRATION</span>

      <h1>Customer Management</h1>

      <p className="page-description">
        View and manage registered UrbanDrive customers.
      </p>

      <div className="customer-summary">
        <div>
          <span>Total Registered Accounts</span>
          <h2>{customers.length}</h2>
        </div>
      </div>

      <div className="customer-toolbar">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && <p>Loading customers...</p>}

      {error && <p className="admin-error">{error}</p>}

      {!loading && !error && (
        <div className="customer-table-wrapper">
          <table className="customer-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Registration Date</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.map((customer) => (
                <tr key={customer._id}>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                  <td>
                    <span className={
                      customer.role === "admin"
                        ? "role-admin"
                        : "role-user"
                    }>
                      {customer.role}
                    </span>
                  </td>
                  <td>
                    {customer.createdAt
                      ? new Date(customer.createdAt).toLocaleDateString()
                      : "N/A"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredCustomers.length === 0 && (
            <p className="empty-message">
              No matching customers found.
            </p>
          )}
        </div>
      )}
    </section>
  );
}

export default AdminCustomers;
