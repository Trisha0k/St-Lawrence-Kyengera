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
    const [validated, setValidated] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        
        if (form.checkValidity() === false) {
            e.stopPropagation();
            setValidated(true);
            return;
        }

        try {
            const response = await api.post('/contact', formData);
            setMessage(response.data.message);
            setFormData({ full_name: '', phone_number: '', email: '', user_message: '' });
            setValidated(false);
        } catch (error) {
            setMessage(error.response?.data?.message || 'Failed to send message');
        }
    };

    return (
        <div>
            <Navbar />
            
            {/* Background Section */}
            <div className="super-section">
                <div className="super-overlay">
                    <h1>Contact Us</h1>
                </div>
            </div>

            {/* Contact Section */}
            <section className="contact-section">
                <div className="container">
                    <h2 className="text-center text-brown mb-5" data-aos="fade-up">Get in Touch</h2>
                    <div className="row g-4">
                        <div className="col-lg-6">
                            <div className="contact-form">
                                <form id="contactForm" onSubmit={handleSubmit} className={validated ? 'was-validated' : ''} noValidate>
                                    <div className="mb-3">
                                        <label htmlFor="fullName" className="form-label">Full Name *</label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            id="fullName" 
                                            name="full_name" 
                                            value={formData.full_name}
                                            onChange={handleChange}
                                            required 
                                        />
                                        <div className="invalid-feedback">Please enter your full name.</div>
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="userPhone" className="form-label">Phone Number *</label>
                                        <input 
                                            type="tel" 
                                            className="form-control" 
                                            id="userPhone" 
                                            name="phone_number" 
                                            value={formData.phone_number}
                                            onChange={handleChange}
                                            required 
                                            pattern="^\+?[0-9\s\-]{7,15}$" 
                                        />
                                        <div className="invalid-feedback">Please enter a valid phone number.</div>
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="userEmail" className="form-label">Email *</label>
                                        <input 
                                            type="email" 
                                            className="form-control" 
                                            id="userEmail" 
                                            name="email" 
                                            value={formData.email}
                                            onChange={handleChange}
                                            required 
                                        />
                                        <div className="invalid-feedback">Please enter a valid email address.</div>
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="userMessage" className="form-label">Message *</label>
                                        <textarea 
                                            className="form-control" 
                                            id="userMessage" 
                                            name="user_message" 
                                            rows="5" 
                                            value={formData.user_message}
                                            onChange={handleChange}
                                            required
                                        ></textarea>
                                        <div className="invalid-feedback">Please enter your message.</div>
                                    </div>
                                    <button type="submit" className="btn contact-btn w-100">Submit</button>
                                    {message && (
                                        <div id="formFeedback" className={`form-feedback text-center ${message.includes('success') ? 'text-success' : 'text-danger'}`}>
                                            {message}
                                        </div>
                                    )}
                                </form>
                            </div>
                        </div>

                        <div className="col-lg-6 mb-4 mb-lg-0 gap-4">
                            <div className="contact-map card shadow-sm" data-aos="fade-right" data-aos-delay="200" style={{background: '#fff', border: 'none'}}>
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7665459226564!2d32.4968204735772!3d0.2918899640656843!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177da3b62589d94f%3A0x7e8f46462baa5ec5!2sSt.%20Lawrence%20Primary%20School!5e0!3m2!1sen!2sug!4v1731862007877!5m2!1sen!2sug"
                                    width="600"
                                    height="500"
                                    style={{border: 0, borderRadius: '8px', display: 'block', margin: '0 auto', maxWidth: '100%'}}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade">
                                </iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default Contact;