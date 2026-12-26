
const API_URL = "http://localhost:5000/api";

// REGISTER USER
export const registerUser = async (userData) => {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Registration failed");
  }

  return data;
};

// LOGIN USER
export const loginUser = async (credentials) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Login failed");
  }

  return data;
};

// GET CURRENT USER
export const getCurrentUser = async (token) => {
  const response = await fetch(`${API_URL}/auth/me`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to fetch user");
  }

  return data;
};

// GET MY VEHICLES
export const getMyVehicles = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/vehicles/my`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to fetch vehicles");
  }

  return data;
};

// ADD VEHICLE
export const addVehicle = async (vehicleData) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/vehicles`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(vehicleData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to add vehicle");
  }

  return data;
};

// UPDATE VEHICLE
export const updateVehicle = async (id, vehicleData) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/vehicles/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(vehicleData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to update vehicle");
  }

  return data;
};

// DELETE VEHICLE
export const deleteVehicle = async (id) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/vehicles/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to delete vehicle");
  }

  return data;
};

// CREATE SERVICE BOOKING
export const createBooking = async (bookingData) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/bookings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(bookingData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to create booking");
  }

  return data;
};

// GET MY BOOKINGS
export const getMyBookings = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/bookings/my`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to fetch bookings");
  }

  return data;
};
