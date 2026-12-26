
import React, { useEffect, useState } from "react";

import {
  getMyVehicles,
  addVehicle,
  updateVehicle,
  deleteVehicle,
} from "../api/api";

function MyVehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const emptyForm = {
    name: "",
    type: "Car",
    number: "",
  };

  const [form, setForm] = useState(emptyForm);

  const loadVehicles = async () => {
    try {
      setLoading(true);

      const data = await getMyVehicles();

      setVehicles(Array.isArray(data) ? data : []);
      setMessage("");
    } catch (error) {
      setMessage(error.message || "Unable to load vehicles.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVehicles();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
    setMessage("");
  };

  const openEditForm = (vehicle) => {
    setEditingId(vehicle._id);

    setForm({
      name: vehicle.name || "",
      type: vehicle.type || "Car",
      number: vehicle.number || "",
    });

    setShowForm(true);
    setMessage("");
  };

  const validateForm = () => {
    const cleanName = form.name.trim();
    const cleanNumber = form.number.trim().toUpperCase();

    if (cleanName.length < 2 || cleanName.length > 50) {
      return "Vehicle name must be between 2 and 50 characters.";
    }

    if (!["Car", "Bike"].includes(form.type)) {
      return "Please select a valid vehicle type.";
    }

    const registrationPattern =
      /^[A-Z]{2}[0-9]{1,2}[A-Z]{0,3}[0-9]{1,4}$/;

    if (!registrationPattern.test(cleanNumber)) {
      return "Enter a valid registration number, e.g. TS09AB2026.";
    }

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");

    const validationError = validateForm();

    if (validationError) {
      setMessage(validationError);
      return;
    }

    setSaving(true);

    const vehicleData = {
      name: form.name.trim(),
      type: form.type,
      number: form.number.trim().toUpperCase(),
    };

    try {
      if (editingId) {
        await updateVehicle(editingId, vehicleData);
      } else {
        await addVehicle(vehicleData);
      }

      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);

      await loadVehicles();

      setMessage(
        editingId
          ? "Vehicle updated successfully."
          : "Vehicle added successfully."
      );
    } catch (error) {
      setMessage(error.message || "Unable to save vehicle.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this vehicle?"
    );

    if (!confirmed) return;

    try {
      await deleteVehicle(id);

      setVehicles((previous) =>
        previous.filter((vehicle) => vehicle._id !== id)
      );

      setMessage("Vehicle deleted successfully.");
    } catch (error) {
      setMessage(error.message || "Unable to delete vehicle.");
    }
  };

  return (
    <section className="inner-page vehicles-page">
      <div className="vehicles-heading">
        <div>
          <span className="eyebrow">YOUR GARAGE</span>

          <h1>My Vehicles</h1>

          <p className="page-description">
            Manage your vehicles and keep them ready for their next service.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={openAddForm}
        >
          + Add Vehicle
        </button>
      </div>

      {message && (
        <p className="vehicle-message">{message}</p>
      )}

      {showForm && (
        <div className="vehicle-form-card">
          <h2>{editingId ? "Edit Vehicle" : "Add New Vehicle"}</h2>

          <form onSubmit={handleSubmit}>
            <label>Vehicle Name / Model</label>

            <input
              name="name"
              placeholder="Example: Hyundai i20"
              value={form.name}
              onChange={handleChange}
              minLength={2}
              maxLength={50}
              required
            />

            <label>Vehicle Type</label>

            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              required
            >
              <option value="Car">Car</option>
              <option value="Bike">Bike</option>
            </select>

            <label>Registration Number</label>

            <input
              name="number"
              placeholder="Example: TS09AB2026"
              value={form.number}
              onChange={handleChange}
              maxLength={10}
              required
            />

            <p className="page-description">
              Enter your registration number without spaces or hyphens.
            </p>

            <div className="form-actions">
              <button
                type="submit"
                className="primary-button"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Vehicle"
                    : "Save Vehicle"}
              </button>

              <button
                type="button"
                className="cancel-button"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setForm(emptyForm);
                  setMessage("");
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <p className="empty-message">Loading your vehicles...</p>
      ) : vehicles.length === 0 ? (
        <div className="empty-vehicles">
          <div className="empty-icon">🚘</div>

          <h2>Your garage is empty</h2>

          <p>Add your first vehicle to start booking services.</p>

          <button
            className="primary-button"
            onClick={openAddForm}
          >
            Add Your First Vehicle
          </button>
        </div>
      ) : (
        <div className="vehicle-grid">
          {vehicles.map((vehicle) => (
            <div className="vehicle-card" key={vehicle._id}>
              <div className="vehicle-card-top">
                <span className="vehicle-icon">
                  {vehicle.type === "Bike" ? "🏍️" : "🚘"}
                </span>

                <span className="vehicle-type">
                  {vehicle.type}
                </span>
              </div>

              <h2>{vehicle.name}</h2>

              <p className="registration-label">
                REGISTRATION NUMBER
              </p>

              <p className="registration-number">
                {vehicle.number}
              </p>

              <div className="vehicle-actions">
                <button onClick={() => openEditForm(vehicle)}>
                  Edit
                </button>

                <button
                  className="delete-button"
                  onClick={() => handleDelete(vehicle._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default MyVehicles;
