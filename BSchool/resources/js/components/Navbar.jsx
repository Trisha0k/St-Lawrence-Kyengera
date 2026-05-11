import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav className="bg-blue-600 text-white shadow-lg">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center py-4">
                    <Link to="/" className="text-2xl font-bold">
                        St. Lawrence Kyengera
                    </Link>
                    
                    <div className="flex space-x-6">
                        <Link to="/" className="hover:text-blue-200">Home</Link>
                        <Link to="/about" className="hover:text-blue-200">About</Link>
                        <Link to="/admissions" className="hover:text-blue-200">Admissions</Link>
                        <Link to="/gallery" className="hover:text-blue-200">Gallery</Link>
                        <Link to="/contact" className="hover:text-blue-200">Contact</Link>
                        <Link to="/admin/login" className="hover:text-blue-200">Admin</Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;