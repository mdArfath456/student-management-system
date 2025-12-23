import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./StudentLogin.css";

const StudentLogin = () => {
    const [login, setLogin] = useState({
        emailId: "",
        password: ""
    });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        fetch(`http://localhost:8080/api/login?emailId=${login.emailId}&password=${login.password}`, {
            method: "POST"
        })
            .then((response) => response.text())
            .then((data) => {
                console.log("Data received: [" + data + "]");
                if (data.trim() === "Login Successful") {
                    // alert("Login Successful, please register your course"); 
                    // Consider removing alert for a smoother UI, or use a toast
                    localStorage.setItem('studentAuth', 'true');
                    setError("");
                    navigate("/register-course");
                } else {
                    setError("Invalid email or password");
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
        <div className="login-container">
            <div className="login-card">
                <h1>Student Login</h1>
                <form className="login-form" onSubmit={handleLogin}>
                    <input
                        type="email"
                        name="emailId"
                        className="login-input"
                        value={login.emailId}
                        onChange={handleChange}
                        placeholder="Email Address"
                        required
                    />
                    <input
                        type="password"
                        name="password"
                        className="login-input"
                        value={login.password}
                        onChange={handleChange}
                        placeholder="Password"
                        required
                    />
                    <button type="submit" className="login-btn">Login</button>
                </form>

                {error && <div className="login-error">{error}</div>}

                <div className="login-links">
                    <Link to="/">Back to Home</Link>
                    <Link to="/register-student">Register Now</Link>
                </div>
            </div>
        </div>
    );
};

export default StudentLogin;
