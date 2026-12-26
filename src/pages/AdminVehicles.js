import React, { useEffect, useState } from "react";

function AdminVehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:5000/api/vehicles",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch vehicles");
        }

        setVehicles(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicles();
  }, []);

  const getVehicleDetails = (vehicle) => {
    const make = vehicle.make || vehicle.brand || "";
    const model = vehicle.model || vehicle.vehicleModel || "";

    return (
      [make, model].filter(Boolean).join(" ") ||
      vehicle.vehicleName ||
      vehicle.name ||
      "Not provided"
    );
  };

  const getRegistrationNumber = (vehicle) =>
    vehicle.registrationNumber ||
    vehicle.registrationNo ||
    vehicle.number ||
    vehicle.vehicleNumber ||
    "Not provided";

  const filteredVehicles = vehicles.filter((vehicle) => {
    const searchText = search.toLowerCase();

    return [
      vehicle.ownerName,
      vehicle.ownerEmail,
      getVehicleDetails(vehicle),
      getRegistrationNumber(vehicle),
      vehicle.type,
    ].some((value) => String(value || "").toLowerCase().includes(searchText));
  });

  return (
    <section className="inner-page admin-vehicles-page">
      <span className="eyebrow">ADMINISTRATION</span>

      <h1>Vehicle Management</h1>

      <p className="page-description">
        View all vehicles registered by UrbanDrive customers.
      </p>

      <div className="vehicle-summary">
        <span>Total Registered Vehicles</span>
        <h2>{vehicles.length}</h2>
      </div>

      <div className="vehicle-toolbar">
        <input
          type="text"
          placeholder="Search owner, email, model or registration number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && <p>Loading vehicles...</p>}

      {error && <p className="admin-error">{error}</p>}

      {!loading && !error && (
        <div className="admin-vehicle-table-wrapper">
          <table className="admin-vehicle-table">
            <thead>
              <tr>
                <th>Owner</th>
                <th>Email</th>
                <th>Vehicle</th>
                <th>Type</th>
                <th>Registration Number</th>
                <th>Registered Date</th>
              </tr>
            </thead>

            <tbody>
              {filteredVehicles.map((vehicle) => (
                <tr key={vehicle._id}>
                  <td>{vehicle.ownerName}</td>
                  <td>{vehicle.ownerEmail}</td>
                  <td>{getVehicleDetails(vehicle)}</td>
                  <td>{vehicle.type || "Not provided"}</td>
                  <td>{getRegistrationNumber(vehicle)}</td>
                  <td>
                    {vehicle.createdAt
                      ? new Date(vehicle.createdAt).toLocaleDateString()
                      : "N/A"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredVehicles.length === 0 && (
            <p className="empty-message">
              No matching vehicles found.
            </p>
          )}
        </div>
      )}
    </section>
  );
}

export default AdminVehicles;