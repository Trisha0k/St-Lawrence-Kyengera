import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../api/axios';

function AdminLayout({ children }) {
    const [sidebarActive, setSidebarActive] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = async () => {
        try {
            await api.post('/admin/logout');
        } catch (error) {
            console.error('Logout error:', error);
        }
        localStorage.removeItem('token');
        navigate('/admin/login');
    };

    const handleNavClick = (path) => {
        navigate(path);
        if (sidebarActive) {
            setSidebarActive(false);
        }
    };

    const toggleSidebar = () => {
        setSidebarActive(!sidebarActive);
    };

    const isActive = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    return (
        <div>
            {/* Top Navbar */}
            <div className="top-navbar">
                <button className="btn btn-light btn-sm d-md-none" id="menuToggle" onClick={toggleSidebar}>
                    <i className="fas fa-bars"></i>
                </button>
                <h5 className="mb-0">St. Lawrence Dashboard</h5>
                <div>
                    <span className="me-3 fw-bold text-white">Welcome, Admin</span>
                    <button onClick={handleLogout} className="btn btn-sm btn-outline-light">Logout</button>
                </div>
            </div>

            {/* Sidebar */}
            <div className={`sidebar ${sidebarActive ? 'active' : ''}`} id="sidebar">
                <div className="logo">
                    <img src="/assets/images/logo3.png" alt="Logo" />
                </div>
                <div className="motto">Light to Success</div>
                <ul className="nav flex-column mt-3">
                    <li className="nav-item">
                        <a 
                            className={`nav-link ${isActive('/admin/dashboard')}`} 
                            href="#" 
                            onClick={(e) => { e.preventDefault(); handleNavClick('/admin/dashboard'); }}
                        >
                            <i className="fas fa-tachometer-alt me-2"></i> Dashboard
                        </a>
                    </li>
                    <li className="nav-item">
                        <a 
                            className={`nav-link ${isActive('/admin/messages')}`} 
                            href="#" 
                            onClick={(e) => { e.preventDefault(); handleNavClick('/admin/messages'); }}
                        >
                            <i className="fas fa-envelope me-2"></i> Messages
                        </a>
                    </li>
                    <li className="nav-item">
                        <a 
                            className={`nav-link ${isActive('/admin/gallery')}`} 
                            href="#" 
                            onClick={(e) => { e.preventDefault(); handleNavClick('/admin/gallery'); }}
                        >
                            <i className="fas fa-images me-2"></i> Gallery
                        </a>
                    </li>
                    <li className="nav-item">
                        <a 
                            className={`nav-link ${isActive('/admin/events')}`} 
                            href="#" 
                            onClick={(e) => { e.preventDefault(); handleNavClick('/admin/events'); }}
                        >
                            <i className="fas fa-calendar me-2"></i> Events
                        </a>
                    </li>
                    <li className="nav-item">
                        <a 
                            className={`nav-link ${isActive('/admin/admissions')}`} 
                            href="#" 
                            onClick={(e) => { e.preventDefault(); handleNavClick('/admin/admissions'); }}
                        >
                            <i className="fas fa-file-signature me-2"></i> Admissions
                        </a>
                    </li>
                    <li className="nav-item">
                        <a 
                            className={`nav-link ${isActive('/admin/students')}`} 
                            href="#" 
                            onClick={(e) => { e.preventDefault(); handleNavClick('/admin/students'); }}
                        >
                            <i className="fas fa-user-graduate me-2"></i> Students
                        </a>
                    </li>
                    <li className="nav-item">
                        <a 
                            className={`nav-link ${isActive('/admin/staff')}`} 
                            href="#" 
                            onClick={(e) => { e.preventDefault(); handleNavClick('/admin/staff'); }}
                        >
                            <i className="fas fa-chalkboard-teacher me-2"></i> Staff
                        </a>
                    </li>
                    <li className="nav-item">
                        <a 
                            className="nav-link text-danger" 
                            href="/"
                            onClick={(e) => { e.preventDefault(); handleNavClick('/'); }}
                        >
                            <i className="fas fa-globe me-2"></i> Visit Website
                        </a>
                    </li>
                </ul>
            </div>

            {/* Overlay for mobile */}
            <div className={`sidebar-overlay ${sidebarActive ? 'active' : ''}`} id="sidebarOverlay" onClick={toggleSidebar}></div>

            {/* Main Content */}
            <div className="main-content">
                {children}
            </div>
        </div>
    );
}

export default AdminLayout;
