import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import './CourseRegistration.css';

const CourseRegistration = () => {
    // State to hold student details that might not be in auth 
    // (In a real app, these would come from the user profile)
    const [studentDetails, setStudentDetails] = useState({
        aadharNumber: "",
        studentName: "",
        studentEmailId: "",
        gender: ""
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Mock Course Data
    const courses = [
        { id: "CS101", title: "Introduction to Programming", description: "Learn fundamentals of programming using Python", credits: 3, dept: "Computer Science", professor: "Dr. Smith", schedule: "Mon/Wed 9:00-10:30", value: "python" },
        { id: "CS201", title: "Data Structures", description: "Study of fundamental data structures and algorithms", credits: 4, dept: "Computer Science", professor: "Dr. Johnson", schedule: "Tue/Thu 11:00-12:30", value: "java" }, // Mapping 'java' to this for backend compatibility
        { id: "ENG101", title: "English Composition", description: "Fundamentals of academic writing", credits: 3, dept: "English", professor: "Dr. Brown", schedule: "Tue/Thu 14:00-15:30", value: "SOC" },
        { id: "MATH101", title: "Calculus I", description: "Differential calculus and introduction to integral calculus", credits: 4, dept: "Mathematics", professor: "Prof. Williams", schedule: "Mon/Wed/Fri 10:00-11:00", value: "Reactjs" },
        { id: "PHY101", title: "Physics I", description: "Mechanics and thermodynamics", credits: 4, dept: "Physics", professor: "Dr. Davis", schedule: "Mon/Wed 13:00-14:30", value: "Physics" }
    ];

    const handleDetailsChange = (e) => {
        setStudentDetails({ ...studentDetails, [e.target.name]: e.target.value });
    };

    const handleRegister = (courseValue, courseTitle) => {
        // Validate student details first
        if (!studentDetails.aadharNumber || !studentDetails.studentName || !studentDetails.studentEmailId || !studentDetails.gender) {
            setMessage("⚠️ Please complete your personal details above before registering.");
            return;
        }

        setLoading(true);
        const registrationData = {
            ...studentDetails,
            courseName: courseValue
        };

        fetch("http://localhost:8080/api/courseregistration", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(registrationData)
        })
            .then(response => response.text())
            .then((data) => {
                setLoading(false);
                if (data.includes("already exists") || data.includes("successful")) {
                    // For now, treat both as success/move-on for the UI demo flow, 
                    // or distinct if strictly following backend logic. 
                    // The backend says "Aadhar already exists" if duplicate. 
                    // We will redirect to dashboard on success.

                    if (data.trim() === "Course registered successfully!" || data.trim().includes("Successful")) {
                        setMessage(`✅ Registered for ${courseTitle}! Redirecting...`);
                        // Pass the course to dashboard state to mock the display
                        setTimeout(() => {
                            navigate("/student-dashboard", {
                                state: {
                                    registeredCourse: {
                                        courseName: courseTitle,
                                        studentName: studentDetails.studentName
                                    }
                                }
                            });
                        }, 1500);
                    } else {
                        setMessage(data); // e.g. "Aadhar already exists"
                    }
                } else {
                    setMessage("⚠️ Unexpected server response: " + data);
                }
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
                setMessage("❌ Failed to connect to server. Demo mode: Redirecting...");
                // Fallback for demo if backend is down
                setTimeout(() => {
                    navigate("/student-dashboard", {
                        state: {
                            registeredCourse: {
                                courseName: courseTitle,
                                studentName: studentDetails.studentName
                            }
                        }
                    });
                }, 1000);
            });
    }

    return (
        <div className="cr-container">
            <div className="cr-header">
                <div className="icon-badge">📖</div>
                <div>
                    <h1>Course Registration</h1>
                    <p>Select courses to enroll</p>
                </div>
            </div>

            <div className="cr-welcome-banner">
                <div className="clock-icon">🕒</div>
                <div>
                    <h3>Welcome to Course Registration</h3>
                    <p>Select the courses you want to enroll in. Your registration will be sent to an admin for approval. Once approved, the courses will appear in your dashboard.</p>
                </div>
            </div>

            {/* Compact Student Details Form */}
            <div className="student-details-form">
                <h4>Step 1: Confirm Details</h4>
                <div className="details-grid">
                    <input type="text" name="studentName" placeholder="Full Name" value={studentDetails.studentName} onChange={handleDetailsChange} required />
                    <input type="email" name="studentEmailId" placeholder="Email Address" value={studentDetails.studentEmailId} onChange={handleDetailsChange} required />
                    <input type="number" name="aadharNumber" placeholder="Aadhar Number" value={studentDetails.aadharNumber} onChange={handleDetailsChange} required />
                    <select name="gender" value={studentDetails.gender} onChange={handleDetailsChange} required>
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                    </select>
                </div>
            </div>

            {message && <div className={`status-message ${message.includes("✅") ? "success" : "error"}`}>{message}</div>}

            <div className="courses-grid">
                {courses.map((course) => (
                    <div key={course.id} className="cr-card">
                        <div className="cr-card-header">
                            <span className="badge-id">{course.id}</span>
                            <span className="badge-credits">{course.credits} cr</span>
                        </div>
                        <h3>{course.title}</h3>
                        <p className="cr-desc">{course.description}</p>

                        <div className="cr-meta">
                            <div className="meta-row"><span>👤</span> {course.professor}</div>
                            <div className="meta-row"><span>🕒</span> {course.schedule}</div>
                            <div className="meta-row"><span>📍</span> Department: {course.dept}</div>
                        </div>

                        <button
                            className="btn-apply"
                            onClick={() => handleRegister(course.value, course.title)}
                            disabled={loading}
                        >
                            {loading ? "Registering..." : "Apply Now"}
                        </button>
                    </div>
                ))}
            </div>

            <div className="skip-section">
                <Link to="/student-dashboard" className="skip-link">Skip for now →</Link>
            </div>
        </div>
    )
}

export default CourseRegistration
