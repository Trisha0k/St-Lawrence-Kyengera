import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Loader from './components/Loader';
import ProtectedRoute from './components/ProtectedRoute';
import { ToastProvider } from './contexts/ToastContext';
import Home from './pages/Home';
import About from './pages/About';
import Admissions from './pages/Admissions';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Students from './pages/Students';
import Nursery from './pages/Nursery';
import Primary from './pages/Primary';
import NotFound from './pages/NotFound';
import AdminLogin from './pages/admin/Login';
import AdminDashboard from './pages/admin/Dashboard';
import AdminStudents from './pages/admin/Students';
import AdminStaff from './pages/admin/Staff';
import AdminEvents from './pages/admin/Events';
import AdminGallery from './pages/admin/GalleryManagement';
import AdminMessages from './pages/admin/Messages';
import AdminAdmissions from './pages/admin/AdmissionsManagement';

function App() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // AOS is loaded via CDN in index.html
        if (window.AOS) {
            window.AOS.init({
                once: true,
                duration: 800,
            });
        }

        // Hide loader after 3 seconds
        const timer = setTimeout(() => {
            setLoading(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return <Loader />;
    }

    return (
        <ToastProvider>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/admissions" element={<Admissions />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/students" element={<Students />} />
                <Route path="/nursery" element={<Nursery />} />
                <Route path="/primary" element={<Primary />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/dashboard" element={
                    <ProtectedRoute>
                        <AdminDashboard />
                    </ProtectedRoute>
                } />
                <Route path="/admin/students" element={
                    <ProtectedRoute>
                        <AdminStudents />
                    </ProtectedRoute>
                } />
                <Route path="/admin/staff" element={
                    <ProtectedRoute>
                        <AdminStaff />
                    </ProtectedRoute>
                } />
                <Route path="/admin/events" element={
                    <ProtectedRoute>
                        <AdminEvents />
                    </ProtectedRoute>
                } />
                <Route path="/admin/gallery" element={
                    <ProtectedRoute>
                        <AdminGallery />
                    </ProtectedRoute>
                } />
                <Route path="/admin/messages" element={
                    <ProtectedRoute>
                        <AdminMessages />
                    </ProtectedRoute>
                } />
            <Route path="/admin/admissions" element={
                <ProtectedRoute>
                    <AdminAdmissions />
                </ProtectedRoute>
            } />
            <Route path="*" element={<NotFound />} />
        </Routes>
        </ToastProvider>
    );
}

export default App;
