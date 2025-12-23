import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './RegisterYourself.css';

const RegisterYourself = () => {
    const [register, setRegister] = useState({
        name: "",
        mobileNumber: "",
        emailId: "",
        password: "",
        gender: ""
    });

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        fetch("http://localhost:8080/api/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(register)
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Registration failed");
                }
                return response.json();
            })
            .then(() => {
                setRegister({
                    name: "",
                    mobileNumber: "",
                    emailId: "",
                    password: "",
                    gender: ""
                });
                alert("Registration successful! Please login.");
                navigate("/student-login");
            })
            .catch((error) => {
                console.error("Error during registration:", error);
                alert("Failed to register. Please try again.");
            });
    };

    const handleChange = (e) => {
        setRegister({ ...register, [e.target.name]: e.target.value });
    };

    return (
        <div className="register-container">
            <div className="register-card">
                <h1>Student Registration</h1>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <input
                            type="text"
                            name="name"
                            className="form-input"
                            value={register.name}
                            onChange={handleChange}
                            placeholder="Full Name"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <input
                            type="tel"
                            name="mobileNumber"
                            className="form-input"
                            value={register.mobileNumber}
                            onChange={handleChange}
                            placeholder="Mobile Number"
                            required
                            pattern="[0-9]{10}"
                            title="Please enter a valid 10-digit mobile number"
                        />
                    </div>
                    <div className="form-group">
                        <input
                            type="email"
                            name="emailId"
                            className="form-input"
                            value={register.emailId}
                            onChange={handleChange}
                            placeholder="Email Address"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <input
                            type="password"
                            name="password"
                            className="form-input"
                            value={register.password}
                            onChange={handleChange}
                            placeholder="Password"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <select
                            name="gender"
                            className="form-select"
                            value={register.gender}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <button type="submit" className="register-btn">Create Account</button>
                </form>

                <div className="register-links">
                    <Link to="/">Back to Home</Link>
                    <Link to="/student-login">Already registered?</Link>
                </div>
            </div>
        </div>
    );
};

export default RegisterYourself;
