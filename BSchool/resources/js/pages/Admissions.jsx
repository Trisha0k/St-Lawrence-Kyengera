import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../api/axios';

function Admissions() {
    const [formData, setFormData] = useState({
        student_first_name: '',
        student_last_name: '',
        dob: '',
        gender: '',
        class: '',
        school: '',
        religion: '',
        parent_first_name: '',
        parent_last_name: '',
        phone: '',
        email: '',
        nin: '',
        address: '',
        passport_photo: null,
    });
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: files ? files[0] : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        Object.keys(formData).forEach(key => {
            data.append(key, formData[key]);
        });

        try {
            const response = await api.post('/admissions', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setMessage(response.data.message);
            setFormData({
                student_first_name: '', student_last_name: '', dob: '', gender: '',
                class: '', school: '', religion: '', parent_first_name: '',
                parent_last_name: '', phone: '', email: '', nin: '', address: '',
                passport_photo: null
            });
        } catch (error) {
            setMessage(error.response?.data?.message || 'Submission failed');
        }
    };

    return (
        <div className="min-h-screen">
            <Navbar />
            
            <section className="py-16">
                <div className="container mx-auto px-4 max-w-2xl">
                    <h1 className="text-4xl font-bold mb-8">Admissions</h1>
                    
                    {message && (
                        <div className={`p-4 mb-4 rounded ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {message}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <input name="student_first_name" placeholder="Student First Name" onChange={handleChange} value={formData.student_first_name} required className="border p-2 rounded" />
                            <input name="student_last_name" placeholder="Student Last Name" onChange={handleChange} value={formData.student_last_name} required className="border p-2 rounded" />
                        </div>
                        
                        <input type="date" name="dob" onChange={handleChange} value={formData.dob} required className="border p-2 rounded w-full" />
                        
                        <select name="gender" onChange={handleChange} value={formData.gender} required className="border p-2 rounded w-full">
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                        </select>
                        
                        <input name="class" placeholder="Class" onChange={handleChange} value={formData.class} required className="border p-2 rounded w-full" />
                        <input name="school" placeholder="Previous School" onChange={handleChange} value={formData.school} required className="border p-2 rounded w-full" />
                        <input name="religion" placeholder="Religion" onChange={handleChange} value={formData.religion} required className="border p-2 rounded w-full" />
                        
                        <div className="grid grid-cols-2 gap-4">
                            <input name="parent_first_name" placeholder="Parent First Name" onChange={handleChange} value={formData.parent_first_name} required className="border p-2 rounded" />
                            <input name="parent_last_name" placeholder="Parent Last Name" onChange={handleChange} value={formData.parent_last_name} required className="border p-2 rounded" />
                        </div>
                        
                        <input name="phone" placeholder="Phone" onChange={handleChange} value={formData.phone} required className="border p-2 rounded w-full" />
                        <input type="email" name="email" placeholder="Email" onChange={handleChange} value={formData.email} required className="border p-2 rounded w-full" />
                        <input name="nin" placeholder="NIN" onChange={handleChange} value={formData.nin} required className="border p-2 rounded w-full" />
                        <textarea name="address" placeholder="Address" onChange={handleChange} value={formData.address} required className="border p-2 rounded w-full" rows="3"></textarea>
                        
                        <div>
                            <label className="block mb-2">Passport Photo</label>
                            <input type="file" name="passport_photo" onChange={handleChange} accept="image/*" required className="border p-2 rounded w-full" />
                        </div>
                        
                        <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 w-full">
                            Submit Application
                        </button>
                    </form>
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default Admissions;
