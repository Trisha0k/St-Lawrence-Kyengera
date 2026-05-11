import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav className="navbar navbar-expand-sm navbar-dark fixed-top" style={{backgroundColor: '#8B4513'}}>
            <div className="container-fluid">
                <Link className="navbar-brand d-flex align-items-center" to="/">
                    <img src="/assets/images/logo3.png" style={{width: '50px', height: '50px'}} alt="Logo" />
                    <div className="scrolling-text-wrapper">
                        <div className="scrolling-text">
                            St. Lawrence Nursery and Primary School
                        </div>
                    </div>
                </Link>

                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#collapsibleNavbar">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="collapsibleNavbar">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link text-white" to="/">Home</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link text-white" to="/about">About us</Link>
                        </li>

                        <li className="nav-item dropdown">
                            <a className="nav-link dropdown-toggle text-white" href="#" id="feesDropdown" role="button" data-bs-toggle="dropdown">
                                Fees Structure
                            </a>
                            <ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/nursery">Nursery</Link></li>
                                <li><Link className="dropdown-item" to="/primary">Primary</Link></li>
                                <li><Link className="dropdown-item" to="/admissions">Admission</Link></li>
                            </ul>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link text-white" to="/students">Students</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link text-white" to="/gallery">Gallery</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link text-white" to="/contact">Contact</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;