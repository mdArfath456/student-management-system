import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import './AdminRegister.css';

const AdminRegister = () => {
  const [admin, setAdmin] = useState({
    username: "",
    passwordHash: "",
    fullName: "",
    email: "",
    phoneNumber: "",
    role: "",
  })

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:8080/api/adminRegister", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(admin)
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Registration failed");
        }
        return response.json();
      })
      .then(() => {
        setAdmin({
          username: "",
          passwordHash: "",
          fullName: "",
          email: "",
          phoneNumber: "",
          role: "",
        });
        alert("Admin Registration successful! Please login.");
        navigate("/admin-login");
      })
      .catch((error) => {
        console.error("Error during registration:", error);
        alert("Failed to register. Please try again.");
      });
  };

  const handleChange = (e) => {
    setAdmin({ ...admin, [e.target.name]: e.target.value });
  };

  return (
    <div className="admin-register-container">
      <div className="admin-register-card">
        <h1>Admin Registration</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              name="username"
              className="admin-input"
              value={admin.username}
              onChange={handleChange}
              placeholder="Username"
              required
            />
          </div>
          <div className="form-group">
            <input
              type="password"
              name="passwordHash"
              className="admin-input"
              value={admin.passwordHash}
              onChange={handleChange}
              placeholder="Password"
              required
            />
          </div>
          <div className="form-group">
            <input
              type="text"
              name="fullName"
              className="admin-input"
              value={admin.fullName}
              onChange={handleChange}
              placeholder="Full Name"
              required
            />
          </div>
          <div className="form-group">
            <input
              type="email"
              name="email"
              className="admin-input"
              value={admin.email}
              onChange={handleChange}
              placeholder="Email Address"
              required
            />
          </div>
          <div className="form-group">
            <input
              type="tel"
              name="phoneNumber"
              className="admin-input"
              value={admin.phoneNumber}
              onChange={handleChange}
              placeholder="Phone Number"
              required
            />
          </div>
          <div className="form-group">
            <select
              name="role"
              className="admin-select"
              value={admin.role}
              onChange={handleChange}
              required
            >
              <option value="">Select Role</option>
              <option value="Super_Admin">Super Admin</option>
              <option value="Institute_Admin">Institute Admin</option>
            </select>
          </div>
          <button type="submit" className="admin-btn">Register Admin</button>
        </form>

        <div className="admin-links">
          <Link to="/">Home</Link>
          <Link to="/admin-login">Admin Login</Link>
        </div>
      </div>
    </div>
  )
}

export default AdminRegister
