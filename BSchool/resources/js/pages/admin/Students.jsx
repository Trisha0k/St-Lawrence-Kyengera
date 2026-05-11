import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';

function Students() {
    const [students, setStudents] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: '', student_id: '', class: '', section: '', date_of_birth: '', gender: '',
        parent_name: '', parent_phone: '', parent_email: '', address: '', admission_date: '', photo: null
    });
    const navigate = useNavigate();

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            const response = await api.get('/admin/students');
            setStudents(response.data);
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
                await api.put(`/admin/students/${editingId}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                await api.post('/admin/students', data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            }
            fetchStudents();
            resetForm();
        } catch (error) {
            alert(error.response?.data?.message || 'Operation failed');
        }
    };

    const handleEdit = (student) => {
        setEditingId(student.id);
        setFormData({
            name: student.name,
            student_id: student.student_id,
            class: student.class,
            section: student.section || '',
            date_of_birth: student.date_of_birth,
            gender: student.gender,
            parent_name: student.parent_name,
            parent_phone: student.parent_phone,
            parent_email: student.parent_email || '',
            address: student.address,
            admission_date: student.admission_date,
            photo: null
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (confirm('Delete this student?')) {
            try {
                await api.delete(`/admin/students/${id}`);
                fetchStudents();
            } catch (error) {
                alert('Delete failed');
            }
        }
    };

    const resetForm = () => {
        setFormData({
            name: '', student_id: '', class: '', section: '', date_of_birth: '', gender: '',
            parent_name: '', parent_phone: '', parent_email: '', address: '', admission_date: '', photo: null
        });
        setEditingId(null);
        setShowForm(false);
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-blue-600 text-white p-4">
                <div className="container mx-auto flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Student Management</h1>
                    <button onClick={() => navigate('/admin/dashboard')} className="bg-gray-700 px-4 py-2 rounded hover:bg-gray-800">
                        Back to Dashboard
                    </button>
                </div>
            </nav>

            <div className="container mx-auto p-6">
                <button onClick={() => setShowForm(!showForm)} className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 mb-6">
                    {showForm ? 'Cancel' : 'Add Student'}
                </button>

                {showForm && (
                    <div className="bg-white p-6 rounded-lg shadow mb-6">
                        <h2 className="text-2xl font-bold mb-4">{editingId ? 'Edit' : 'Add'} Student</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <input name="name" placeholder="Full Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required className="border p-2 rounded" />
                                <input name="student_id" placeholder="Student ID" value={formData.student_id} onChange={(e) => setFormData({...formData, student_id: e.target.value})} required className="border p-2 rounded" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <input name="class" placeholder="Class" value={formData.class} onChange={(e) => setFormData({...formData, class: e.target.value})} required className="border p-2 rounded" />
                                <input name="section" placeholder="Section" value={formData.section} onChange={(e) => setFormData({...formData, section: e.target.value})} className="border p-2 rounded" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <input type="date" name="date_of_birth" value={formData.date_of_birth} onChange={(e) => setFormData({...formData, date_of_birth: e.target.value})} required className="border p-2 rounded" />
                                <select name="gender" value={formData.gender} onChange={(e) => setFormData({...formData, gender: e.target.value})} required className="border p-2 rounded">
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                </select>
                            </div>
                            <input name="parent_name" placeholder="Parent Name" value={formData.parent_name} onChange={(e) => setFormData({...formData, parent_name: e.target.value})} required className="border p-2 rounded w-full" />
                            <div className="grid grid-cols-2 gap-4">
                                <input name="parent_phone" placeholder="Parent Phone" value={formData.parent_phone} onChange={(e) => setFormData({...formData, parent_phone: e.target.value})} required className="border p-2 rounded" />
                                <input type="email" name="parent_email" placeholder="Parent Email" value={formData.parent_email} onChange={(e) => setFormData({...formData, parent_email: e.target.value})} className="border p-2 rounded" />
                            </div>
                            <textarea name="address" placeholder="Address" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} required className="border p-2 rounded w-full" rows="2"></textarea>
                            <input type="date" name="admission_date" value={formData.admission_date} onChange={(e) => setFormData({...formData, admission_date: e.target.value})} required className="border p-2 rounded w-full" />
                            <input type="file" name="photo" onChange={(e) => setFormData({...formData, photo: e.target.files[0]})} accept="image/*" className="border p-2 rounded w-full" />
                            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
                                {editingId ? 'Update' : 'Add'} Student
                            </button>
                        </form>
                    </div>
                )}

                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-2xl font-bold mb-4">Students List</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b">
                                    <th className="text-left p-2">Student ID</th>
                                    <th className="text-left p-2">Name</th>
                                    <th className="text-left p-2">Class</th>
                                    <th className="text-left p-2">Parent</th>
                                    <th className="text-left p-2">Phone</th>
                                    <th className="text-left p-2">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {students.map((student) => (
                                    <tr key={student.id} className="border-b">
                                        <td className="p-2">{student.student_id}</td>
                                        <td className="p-2">{student.name}</td>
                                        <td className="p-2">{student.class}</td>
                                        <td className="p-2">{student.parent_name}</td>
                                        <td className="p-2">{student.parent_phone}</td>
                                        <td className="p-2">
                                            <button onClick={() => handleEdit(student)} className="bg-yellow-500 text-white px-3 py-1 rounded mr-2 hover:bg-yellow-600">Edit</button>
                                            <button onClick={() => handleDelete(student.id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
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

export default Students;
