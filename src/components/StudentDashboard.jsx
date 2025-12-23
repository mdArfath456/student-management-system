import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './StudentDashboard.css';

const StudentDashboard = () => {
    const location = useLocation();
    const [registeredCourses, setRegisteredCourses] = useState([]);

    useEffect(() => {
        // Check for courses passed via navigation state
        if (location.state?.registeredCourse) {
            const newCourse = location.state.registeredCourse;
            // In a real app, you'd fetch this from the backend. 
            // For now, we'll merge it with existing local ones or just show it.
            setRegisteredCourses(prev => {
                // simple check to avoid duplicates in this session state
                if (prev.find(c => c.courseName === newCourse.courseName)) return prev;
                return [...prev, newCourse];
            });
        }

        // Also try to load from localStorage if we're persisting it there
        const storedCourses = JSON.parse(localStorage.getItem('myCourses') || '[]');
        if (storedCourses.length > 0) {
            setRegisteredCourses(storedCourses);
        }
    }, [location.state]);

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <div className="welcome-badge">
                    <span className="dot"></span> Welcome to the Student Dashboard
                </div>
                <h1 className="dashboard-title">
                    Your Academic Journey, <span className="highlight">Simplified</span>
                </h1>
                <p className="dashboard-subtitle">
                    Access your grades, track your progress, and manage your academic life all in one beautiful, intuitive dashboard designed for students.
                </p>

                <div className="dashboard-actions">
                    <button className="btn-primary">Get Started →</button>
                    <button className="btn-secondary">Learn More</button>
                </div>
            </div>

            <div className="dashboard-cards">
                <div className="info-card">
                    <div className="icon-box">📖</div>
                    <h3>Track Progress</h3>
                    <p>Monitor your academic journey with detailed analytics</p>
                </div>

                <div className="info-card">
                    <div className="icon-box">👥</div>
                    <h3>Student Portal</h3>
                    <p>Access all your academic information in one place</p>
                </div>

                <div className="info-card">
                    <div className="icon-box">🎖️</div>
                    <h3>Achievements</h3>
                    <p>View your grades, credits, and accomplishments</p>
                </div>
            </div>

            {/* Registered Courses Section */}
            <div className="registered-courses-section">
                <h2>Your Registered Courses</h2>
                {registeredCourses.length === 0 ? (
                    <div className="no-courses">
                        <p>You haven't registered for any courses yet.</p>
                        <Link to="/register-course" className="btn-link">Register Now</Link>
                    </div>
                ) : (
                    <div className="course-grid">
                        {registeredCourses.map((course, index) => (
                            <div key={index} className="course-card-display">
                                <div className="course-header-display">
                                    <span className="course-code">{course.courseName.substring(0, 3).toUpperCase()}101</span>
                                    <span className="badge-success">Enrolled</span>
                                </div>
                                <h3>{course.courseName.toUpperCase()}</h3>
                                <p>Student: {course.studentName}</p>
                                <div className="course-footer">
                                    <span>4 Credits</span>
                                    <Link to="#" className="view-details">View Details</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <footer className="dashboard-footer">
                <p>© 2025 StudentHub. Built with Lovable.</p>
            </footer>
        </div>
    );
};

export default StudentDashboard;
