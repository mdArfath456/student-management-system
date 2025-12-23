import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    const isAuthenticated = localStorage.getItem('studentAuth') === 'true';

    if (!isAuthenticated) {
        return <Navigate to="/student-login" replace />;
    }

    return children;
};

export default ProtectedRoute;
