import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';

function Staff() {
    const [staff, setStaff] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', position: '', department: '', bio: '', date_joined: '', photo: null
    });
    const navigate = useNavigate();

    useEffect(() => {
        fetchStaff();
    }, []);

    const fetchStaff = async () => {
        try {
            const response = await api.get('/admin/staff');
            setStaff(response.data);
        } catch (error) {
            if (error.response?.status === 401) navigate('/admin/login');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        Object.keys(formData).forEach(key => {
            if (formData[key]) data.append(key, formData[key]);
        });

        try {
            if (editingId) {
                await api.put(`/admin/staff/${editingId}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                await api.post('/admin/staff', data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            }
            fetchStaff();
            resetForm();
        } catch (error) {
            alert(error.response?.data?.message || 'Operation failed');
        }
    };

    const handleEdit = (member) => {
        setEditingId(member.id);
        setFormData({
            name: member.name,
            email: member.email,
            phone: member.phone,
            position: member.position,
            department: member.department,
            bio: member.bio || '',
            date_joined: member.date_joined,
            photo: null
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (confirm('Delete this staff member?')) {
            try {
                await api.delete(`/admin/staff/${id}`);
                fetchStaff();
            } catch (error) {
                alert('Delete failed');
            }
        }
    };

    const resetForm = () => {
        setFormData({ name: '', email: '', phone: '', position: '', department: '', bio: '', date_joined: '', photo: null });
        setEditingId(null);
        setShowForm(false);
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-blue-600 text-white p-4">
                <div className="container mx-auto flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Staff Management</h1>
                    <button onClick={() => navigate('/admin/dashboard')} className="bg-gray-700 px-4 py-2 rounded hover:bg-gray-800">
                        Back to Dashboard
                    </button>
                </div>
            </nav>

            <div className="container mx-auto p-6">
                <button onClick={() => setShowForm(!showForm)} className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 mb-6">
                    {showForm ? 'Cancel' : 'Add Staff'}
                </button>

                {showForm && (
                    <div className="bg-white p-6 rounded-lg shadow mb-6">
                        <h2 className="text-2xl font-bold mb-4">{editingId ? 'Edit' : 'Add'} Staff</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input name="name" placeholder="Full Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required className="border p-2 rounded w-full" />
                            <input type="email" name="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required className="border p-2 rounded w-full" />
                            <input name="phone" placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} required className="border p-2 rounded w-full" />
                            <input name="position" placeholder="Position" value={formData.position} onChange={(e) => setFormData({...formData, position: e.target.value})} required className="border p-2 rounded w-full" />
                            <input name="department" placeholder="Department" value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})} required className="border p-2 rounded w-full" />
                            <textarea name="bio" placeholder="Bio" value={formData.bio} onChange={(e) => setFormData({...formData, bio: e.target.value})} className="border p-2 rounded w-full" rows="3"></textarea>
                            <input type="date" name="date_joined" value={formData.date_joined} onChange={(e) => setFormData({...formData, date_joined: e.target.value})} required className="border p-2 rounded w-full" />
                            <input type="file" name="photo" onChange={(e) => setFormData({...formData, photo: e.target.files[0]})} accept="image/*" className="border p-2 rounded w-full" />
                            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
                                {editingId ? 'Update' : 'Add'} Staff
                            </button>
                        </form>
                    </div>
                )}

                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-2xl font-bold mb-4">Staff List</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b">
                                    <th className="text-left p-2">Name</th>
                                    <th className="text-left p-2">Position</th>
                                    <th className="text-left p-2">Department</th>
                                    <th className="text-left p-2">Email</th>
                                    <th className="text-left p-2">Phone</th>
                                    <th className="text-left p-2">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {staff.map((member) => (
                                    <tr key={member.id} className="border-b">
                                        <td className="p-2">{member.name}</td>
                                        <td className="p-2">{member.position}</td>
                                        <td className="p-2">{member.department}</td>
                                        <td className="p-2">{member.email}</td>
                                        <td className="p-2">{member.phone}</td>
                                        <td className="p-2">
                                            <button onClick={() => handleEdit(member)} className="bg-yellow-500 text-white px-3 py-1 rounded mr-2 hover:bg-yellow-600">Edit</button>
                                            <button onClick={() => handleDelete(member.id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Staff;
