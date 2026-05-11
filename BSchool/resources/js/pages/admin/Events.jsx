import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';

function Events() {
    const [events, setEvents] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        title: '', description: '', event_date: '', location: ''
    });
    const navigate = useNavigate();

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const response = await api.get('/events');
            setEvents(response.data);
        } catch (error) {
            console.error('Failed to fetch events', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await api.put(`/admin/events/${editingId}`, formData);
            } else {
                await api.post('/admin/events', formData);
            }
            fetchEvents();
            resetForm();
        } catch (error) {
            alert(error.response?.data?.message || 'Operation failed');
        }
    };

    const handleEdit = (event) => {
        setEditingId(event.id);
        setFormData({
            title: event.title,
            description: event.description,
            event_date: event.event_date,
            location: event.location
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (confirm('Delete this event?')) {
            try {
                await api.delete(`/admin/events/${id}`);
                fetchEvents();
            } catch (error) {
                alert('Delete failed');
            }
        }
    };

    const resetForm = () => {
        setFormData({ title: '', description: '', event_date: '', location: '' });
        setEditingId(null);
        setShowForm(false);
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-blue-600 text-white p-4">
                <div className="container mx-auto flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Events Management</h1>
                    <button onClick={() => navigate('/admin/dashboard')} className="bg-gray-700 px-4 py-2 rounded hover:bg-gray-800">
                        Back to Dashboard
                    </button>
                </div>
            </nav>

            <div className="container mx-auto p-6">
                <button onClick={() => setShowForm(!showForm)} className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 mb-6">
                    {showForm ? 'Cancel' : 'Add Event'}
                </button>

                {showForm && (
                    <div className="bg-white p-6 rounded-lg shadow mb-6">
                        <h2 className="text-2xl font-bold mb-4">{editingId ? 'Edit' : 'Add'} Event</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input name="title" placeholder="Event Title" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required className="border p-2 rounded w-full" />
                            <textarea name="description" placeholder="Description" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required className="border p-2 rounded w-full" rows="4"></textarea>
                            <input type="date" name="event_date" value={formData.event_date} onChange={(e) => setFormData({...formData, event_date: e.target.value})} required className="border p-2 rounded w-full" />
                            <input name="location" placeholder="Location" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} required className="border p-2 rounded w-full" />
                            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
                                {editingId ? 'Update' : 'Add'} Event
                            </button>
                        </form>
                    </div>
                )}

                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-2xl font-bold mb-4">Events List</h2>
                    <div className="space-y-4">
                        {events.map((event) => (
                            <div key={event.id} className="border p-4 rounded">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-xl font-bold">{event.title}</h3>
                                        <p className="text-gray-600">{event.description}</p>
                                        <p className="text-sm text-gray-500 mt-2">
                                            📅 {new Date(event.event_date).toLocaleDateString()} | 📍 {event.location}
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button onClick={() => handleEdit(event)} className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600">Edit</button>
                                        <button onClick={() => handleDelete(event.id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Events;
