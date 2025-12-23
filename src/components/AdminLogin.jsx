import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import './AdminLogin.css';

const AdminLogin = () => {
    const [login, setLogin] = useState({
        username: "",
        passwordHash: ""
    });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        // Fix: Backend expects RequestParams, not JSON body
        fetch(`http://localhost:8080/api/adminLogin?username=${login.username}&passwordHash=${login.passwordHash}`, {
            method: "POST"
        })
            .then((response) => response.text())
            .then((data) => {
                console.log("Data received: [" + data + "]");
                if (data.trim() === "Login Successful") {
                    // alert("Login Successful");
                    localStorage.setItem('adminAuth', 'true');
                    setError("");
                    navigate("/admin-dashboard");
                } else {
                    setError("Invalid username or password");
                }
            })
            .catch((error) => {
                console.error("Login error:", error);
                setError("Something went wrong. Please try again.");
            });
    };

    const handleChange = (e) => {
        setLogin({ ...login, [e.target.name]: e.target.value });
    };

    return (
        <div className="admin-login-container">
            <div className="admin-login-card">
                <h1>Admin Login</h1>
                <form className="login-form" onSubmit={handleLogin}>
                    <input type="text" name="username"
                        className="admin-input"
                        value={login.username}
                        onChange={handleChange}
                        placeholder="Username"
                        required
                    />
                    <input type="password" name="passwordHash"
                        className="admin-input"
                        value={login.passwordHash}
                        onChange={handleChange}
                        placeholder="Password"
                        required
                    />
                    <button type="submit" className="admin-btn">Login</button>
                </form>

                {error && <div className="login-error">{error}</div>}

                <div className="admin-links">
                    <Link to="/">Back to Home</Link>
                    <Link to="/admin-register">Register Admin</Link>
                </div>
            </div>
        </div>
    )
}

export default AdminLogin
