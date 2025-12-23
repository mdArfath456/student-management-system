import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const [aadharId, setAadharId] = useState('');
    const [aadhar, setAadhar] = useState(null);

    const handleFetchStudents = () => {
        if (!aadharId) {
            alert("Please enter an Aadhar ID");
            return;
        }

        fetch(`http://localhost:8080/api/fetchStudents?aadharNumber=${aadharId}`)
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Failed to fetch student data");
                }
                return res.json();
            })
            .then((data) => {
                setAadhar(data);
            })
            .catch((error) => {
                alert(error.message);
                setAadhar(null);
            });
    };

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h1 className="dashboard-title">Admin Dashboard</h1>
            </div>

            <div className="search-section">
                <p className="status-message" style={{ color: aadhar ? '#34d399' : '#94a3b8' }}>
                    {aadhar ? 'Student data retrieved successfully' : 'Enter Aadhar Number to search'}
                </p>
                <div className="search-controls">
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search by Aadhar ID..."
                        value={aadharId}
                        onChange={(e) => setAadharId(e.target.value)}
                    />
                    <button className="search-btn" onClick={handleFetchStudents}>
                        Fetch
                    </button>
                </div>
            </div>

            {aadhar && (
                <div className="results-section">
                    <h3 className="results-title">Student Details</h3>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Aadhar</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Course</th>
                                <th>Gender</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>{aadhar.aadharNumber}</td>
                                <td>{aadhar.studentName}</td>
                                <td>{aadhar.studentEmailId}</td>
                                <td>{aadhar.courseName}</td>
                                <td>{aadhar.gender}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            )}

            <Link to="/" className="back-link">Back to Home</Link>
        </div>
    );
};

export default AdminDashboard;
