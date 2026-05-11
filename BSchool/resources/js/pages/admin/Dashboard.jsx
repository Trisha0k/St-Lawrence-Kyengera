import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';

function Dashboard() {
    const [stats, setStats] = useState({ admissions: 0, messages: 0, events: 0 });
    const [admissions, setAdmissions] = useState([]);
    const [messages, setMessages] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [statsRes, admissionsRes, messagesRes] = await Promise.all([
                api.get('/admin/stats'),
                api.get('/admin/admissions'),
                api.get('/admin/messages')
            ]);
            setStats(statsRes.data);
            setAdmissions(admissionsRes.data);
            setMessages(messagesRes.data);
        } catch (error) {
            if (error.response?.status === 401) {
                navigate('/admin/login');
            }
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/admin/login');
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-blue-600 text-white p-4">
                <div className="container mx-auto flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                    <button onClick={handleLogout} className="bg-red-500 px-4 py-2 rounded hover:bg-red-600">
                        Logout
                    </button>
                </div>
            </nav>

            <div className="container mx-auto p-6">
                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-gray-600 text-sm">Total Admissions</h3>
                        <p className="text-3xl font-bold">{stats.admissions}</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-gray-600 text-sm">Total Messages</h3>
                        <p className="text-3xl font-bold">{stats.messages}</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-gray-600 text-sm">Total Events</h3>
                        <p className="text-3xl font-bold">{stats.events}</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-gray-600 text-sm">Total Staff</h3>
                        <p className="text-3xl font-bold">{stats.staff || 0}</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-gray-600 text-sm">Total Students</h3>
                        <p className="text-3xl font-bold">{stats.students || 0}</p>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <button onClick={() => navigate('/admin/students')} className="bg-blue-500 text-white p-4 rounded-lg hover:bg-blue-600">
                        Manage Students
                    </button>
                    <button onClick={() => navigate('/admin/staff')} className="bg-green-500 text-white p-4 rounded-lg hover:bg-green-600">
                        Manage Staff
                    </button>
                    <button onClick={() => navigate('/admin/events')} className="bg-purple-500 text-white p-4 rounded-lg hover:bg-purple-600">
                        Manage Events
                    </button>
                    <button onClick={() => navigate('/admin/gallery')} className="bg-orange-500 text-white p-4 rounded-lg hover:bg-orange-600">
                        Manage Gallery
                    </button>
                </div>

                {/* Recent Admissions */}
                <div className="bg-white p-6 rounded-lg shadow mb-8">
                    <h2 className="text-2xl font-bold mb-4">Recent Admissions</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b">
                                    <th className="text-left p-2">Student Name</th>
                                    <th className="text-left p-2">Class</th>
                                    <th className="text-left p-2">Parent</th>
                                    <th className="text-left p-2">Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {admissions.map((admission) => (
                                    <tr key={admission.id} className="border-b">
                                        <td className="p-2">{admission.student_first_name} {admission.student_last_name}</td>
                                        <td className="p-2">{admission.class}</td>
                                        <td className="p-2">{admission.parent_first_name} {admission.parent_last_name}</td>
                                        <td className="p-2">{new Date(admission.submitted_at).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recent Messages */}
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-2xl font-bold mb-4">Recent Messages</h2>
                    <div className="space-y-4">
                        {messages.map((message) => (
                            <div key={message.id} className="border-b pb-4">
                                <div className="flex justify-between">
                                    <h3 className="font-semibold">{message.full_name}</h3>
                                    <span className="text-sm text-gray-500">{new Date(message.created_at).toLocaleDateString()}</span>
                                </div>
                                <p className="text-sm text-gray-600">{message.email} | {message.phone_number}</p>
                                <p className="mt-2">{message.user_message}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
