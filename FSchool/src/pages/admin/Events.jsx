import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import api from '../../api/axios';
import { useToast } from '../../contexts/ToastContext';

function Events() {
    const [events, setEvents] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        title: '', description: '', event_date: '', event_time: ''
    });
    const navigate = useNavigate();
    const { addToast } = useToast();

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
            addToast(`Event ${editingId ? 'updated' : 'added'} successfully`, 'success');
        } catch (error) {
            addToast(error.response?.data?.message || 'Operation failed', 'error');
        }
    };

    const handleEdit = (event) => {
        setEditingId(event.id);
        setFormData({
            title: event.title,
            description: event.description,
            event_date: event.event_date,
            event_time: event.event_time
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this event?')) {
            try {
                await api.delete(`/admin/events/${id}`);
                fetchEvents();
                addToast('Event deleted successfully', 'success');
            } catch (error) {
                addToast('Delete failed', 'error');
            }
        }
    };

    const resetForm = () => {
        setFormData({ title: '', description: '', event_date: '', event_time: '' });
        setEditingId(null);
        setShowForm(false);
    };

    return (
        <AdminLayout>
            <div className="container-fluid px-4">
                <h2 className="my-4 d-flex align-items-center">
                    <i className="fas fa-calendar me-2"></i> Events Management
                </h2>

                <button 
                    onClick={() => setShowForm(!showForm)} 
                    className="btn btn-success mb-4"
                >
                    <i className={`fas fa-${showForm ? 'times' : 'plus'} me-2`}></i>
                    {showForm ? 'Cancel' : 'Add Event'}
                </button>

                {showForm && (
                    <div className="card shadow-sm mb-4">
                        <div className="card-header bg-brown text-white">
                            <h5 className="mb-0">
                                <i className="fas fa-calendar-plus me-2"></i>
                                {editingId ? 'Edit' : 'Add'} Event
                            </h5>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleSubmit}>
                                <div className="row g-3">
                                    <div className="col-12">
                                        <label className="form-label">Event Title *</label>
                                        <input 
                                            name="title" 
                                            placeholder="Event Title" 
                                            value={formData.title} 
                                            onChange={(e) => setFormData({...formData, title: e.target.value})} 
                                            required 
                                            className="form-control" 
                                        />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label">Description *</label>
                                        <textarea 
                                            name="description" 
                                            placeholder="Description" 
                                            value={formData.description} 
                                            onChange={(e) => setFormData({...formData, description: e.target.value})} 
                                            required 
                                            className="form-control" 
                                            rows="4"
                                        ></textarea>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Event Date *</label>
                                        <input 
                                            type="date" 
                                            name="event_date" 
                                            value={formData.event_date} 
                                            onChange={(e) => setFormData({...formData, event_date: e.target.value})} 
                                            required 
                                            className="form-control" 
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Event Time *</label>
                                        <input 
                                            type="time" 
                                            name="event_time" 
                                            value={formData.event_time} 
                                            onChange={(e) => setFormData({...formData, event_time: e.target.value})} 
                                            required 
                                            className="form-control" 
                                        />
                                    </div>
                                </div>
                                <button type="submit" className="btn btn-primary mt-3">
                                    <i className="fas fa-save me-2"></i>
                                    {editingId ? 'Update' : 'Add'} Event
                                </button>
                            </form>
                        </div>
                    </div>
                )}

                <div className="card shadow-sm">
                    <div className="card-header bg-brown text-white">
                        <h5 className="mb-0">
                            <i className="fas fa-list me-2"></i>
                            Events List
                        </h5>
                    </div>
                    <div className="card-body">
                        {events.length > 0 ? (
                            <div className="row g-3">
                                {events.map((event) => (
                                    <div key={event.id} className="col-md-6">
                                        <div className="event-card rounded p-3 h-100">
                                            <div className="d-flex justify-content-between align-items-start">
                                                <div className="flex-grow-1">
                                                    <h5 className="event-title">{event.title}</h5>
                                                    <p className="mb-2">{event.description}</p>
                                                    <div className="event-date">
                                                        <i className="fas fa-calendar-alt me-2"></i>
                                                        {new Date(event.event_date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                                                    </div>
                                                    <div className="event-time">
                                                        <i className="fas fa-clock me-2"></i>
                                                        {new Date(`2000-01-01 ${event.event_time}`).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}
                                                    </div>
                                                </div>
                                                <div className="d-flex flex-column gap-2">
                                                    <button onClick={() => handleEdit(event)} className="btn btn-sm btn-warning">
                                                        <i className="fas fa-edit"></i>
                                                    </button>
                                                    <button onClick={() => handleDelete(event.id)} className="btn btn-sm btn-danger">
                                                        <i className="fas fa-trash"></i>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-center text-muted py-4">No events found</p>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

export default Events;
