import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../api/axios';

function Contact() {
    const [formData, setFormData] = useState({
        full_name: '',
        phone_number: '',
        email: '',
        user_message: '',
    });
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/contact', formData);
            setMessage(response.data.message);
            setFormData({ full_name: '', phone_number: '', email: '', user_message: '' });
        } catch (error) {
            setMessage(error.response?.data?.message || 'Failed to send message');
        }
    };

    return (
        <div className="min-h-screen">
            <Navbar />
            
            <section className="py-16">
                <div className="container mx-auto px-4 max-w-2xl">
                    <h1 className="text-4xl font-bold mb-8">Contact Us</h1>
                    
                    {message && (
                        <div className={`p-4 mb-4 rounded ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {message}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input 
                            name="full_name" 
                            placeholder="Full Name" 
                            onChange={handleChange} 
                            value={formData.full_name} 
                            required 
                            className="border p-3 rounded w-full"
                        />
                        <input 
                            name="phone_number" 
                            placeholder="Phone Number" 
                            onChange={handleChange} 
                            value={formData.phone_number} 
                            required 
                            className="border p-3 rounded w-full"
                        />
                        <input 
                            type="email" 
                            name="email" 
                            placeholder="Email" 
                            onChange={handleChange} 
                            value={formData.email} 
                            required 
                            className="border p-3 rounded w-full"
                        />
                        <textarea 
                            name="user_message" 
                            placeholder="Your Message" 
                            onChange={handleChange} 
                            value={formData.user_message} 
                            required 
                            className="border p-3 rounded w-full" 
                            rows="5"
                        ></textarea>
                        
                        <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 w-full">
                            Send Message
                        </button>
                    </form>
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default Contact;
