import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    return (
        <div className="home-container fade-in">
            <h1 className="home-title">Management System</h1>

            <div className="cards-grid">
                <Link to="/register-student" className="nav-card">
                    <h2>Student Registration</h2>
                    <p>New students start here</p>
                </Link>

                <Link to="/student-login" className="nav-card">
                    <h2>Student Login</h2>
                    <p>Access your dashboard</p>
                </Link>



                <Link to="/admin-login" className="nav-card">
                    <h2>Admin Portal</h2>
                    <p>Login for administrators</p>
                </Link>

                <Link to="/admin-register" className="nav-card">
                    <h2>Admin Registration</h2>
                    <p>Register new admin</p>
                </Link>
            </div>
        </div>
    );
};

export default Home;
