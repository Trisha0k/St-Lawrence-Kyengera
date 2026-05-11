import React from 'react';
import { useNavigate } from 'react-router-dom';

function NotFound() {
    const navigate = useNavigate();

    return (
        <div className="d-flex flex-column justify-content-center align-items-center min-vh-100 text-center px-3">
            <h1 className="display-1 fw-bold text-brown">404</h1>
            <h2 className="mb-3">Page Not Found</h2>
            <p className="text-muted mb-4">The page you're looking for doesn't exist or has been moved.</p>
            <button 
                onClick={() => navigate('/')}
                className="btn btn-brown btn-lg"
            >
                <i className="fas fa-home me-2"></i> Back to Home
            </button>
        </div>
    );
}

export default NotFound;