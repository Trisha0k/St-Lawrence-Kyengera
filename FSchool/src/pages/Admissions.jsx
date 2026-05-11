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
        religion: '',
        class: '',
        passport_photo: null,
        school: '',
        parent_first_name: '',
        parent_last_name: '',
        phone: '',
        email: '',
        nin: '',
        address: '',
        agreement: false
    });
    const [message, setMessage] = useState('');
    const [validated, setValidated] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : type === 'file' ? files[0] : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        
        if (form.checkValidity() === false) {
            e.stopPropagation();
            setValidated(true);
            return;
        }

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
                student_first_name: '', student_last_name: '', dob: '', gender: '', religion: '',
                class: '', passport_photo: null, school: '', parent_first_name: '', parent_last_name: '',
                phone: '', email: '', nin: '', address: '', agreement: false
            });
            setValidated(false);
        } catch (error) {
            setMessage(error.response?.data?.message || 'Failed to submit application');
        }
    };

    return (
        <div>
            <Navbar />
            
            {/* Admission Header */}
            <div className="super-section">
                <div className="super-overlay text-white text-center">
                    <h2 className="animate-fade-slide">School Admission</h2>
                    <p className="animate-fade-slide delay-1">Apply now</p>
                </div>
            </div>

            <div className="container my-5">
                <h2 className="text-center admission-title">Student Admission Form</h2>

                <form 
                    id="admissionForm" 
                    onSubmit={handleSubmit} 
                    className={`needs-validation ${validated ? 'was-validated' : ''}`} 
                    noValidate
                >
                    {/* Student Information */}
                    <div className="form-section">
                        <h4>Student Information</h4>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label className="form-label required">First Name</label>
                                <input 
                                    type="text" 
                                    name="student_first_name" 
                                    className="form-control" 
                                    value={formData.student_first_name}
                                    onChange={handleChange}
                                    required 
                                />
                                <div className="invalid-feedback">Please enter your first name.</div>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label required">Last Name</label>
                                <input 
                                    type="text" 
                                    name="student_last_name" 
                                    className="form-control" 
                                    value={formData.student_last_name}
                                    onChange={handleChange}
                                    required 
                                />
                                <div className="invalid-feedback">Please enter your last name.</div>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label required">Date of Birth</label>
                                <input 
                                    type="date" 
                                    name="dob" 
                                    className="form-control" 
                                    value={formData.dob}
                                    onChange={handleChange}
                                    required 
                                />
                                <div className="invalid-feedback">Please enter your date of birth.</div>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label required">Gender</label>
                                <select 
                                    name="gender" 
                                    className="form-select" 
                                    value={formData.gender}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Gender</option>
                                    <option>Male</option>
                                    <option>Female</option>
                                </select>
                                <div className="invalid-feedback">Please select gender.</div>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label required">Religion</label>
                                <select 
                                    name="religion" 
                                    className="form-select" 
                                    value={formData.religion}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Religion</option>
                                    <option>Catholic</option>
                                    <option>Protestant</option>
                                    <option>Muslim</option>
                                    <option>Other</option>
                                </select>
                                <div className="invalid-feedback">Please select a religion.</div>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label required">Class</label>
                                <select 
                                    name="class" 
                                    className="form-select" 
                                    value={formData.class}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Class</option>
                                    <option>Baby</option>
                                    <option>Middle</option>
                                    <option>Top</option>
                                    <option>P.1</option>
                                    <option>P.2</option>
                                    <option>P.3</option>
                                    <option>P.4</option>
                                    <option>P.5</option>
                                    <option>P.6</option>
                                    <option>P.7</option>
                                </select>
                                <div className="invalid-feedback">Please select a class.</div>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label required">Passport Photo</label>
                                <input 
                                    type="file" 
                                    name="passport_photo" 
                                    className="form-control" 
                                    accept="image/*" 
                                    onChange={handleChange}
                                    required 
                                />
                                <div className="invalid-feedback">Please upload a passport photo.</div>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label required">Choose School</label>
                                <select 
                                    name="school" 
                                    className="form-select" 
                                    value={formData.school}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select School</option>
                                    <option>St. Lawrence Junior School</option>
                                    <option>St. Lawrence Primary and Nursery School</option>
                                </select>
                                <div className="invalid-feedback">Please select a school.</div>
                            </div>
                        </div>
                    </div>

                    {/* Parents Information */}
                    <div className="form-section">
                        <h4>Parents Information</h4>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label className="form-label required">First Name</label>
                                <input 
                                    type="text" 
                                    name="parent_first_name" 
                                    className="form-control" 
                                    value={formData.parent_first_name}
                                    onChange={handleChange}
                                    required 
                                />
                                <div className="invalid-feedback">Please enter parent's first name.</div>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label required">Last Name</label>
                                <input 
                                    type="text" 
                                    name="parent_last_name" 
                                    className="form-control" 
                                    value={formData.parent_last_name}
                                    onChange={handleChange}
                                    required 
                                />
                                <div className="invalid-feedback">Please enter parent's last name.</div>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label required">Phone Number</label>
                                <input 
                                    type="tel" 
                                    name="phone" 
                                    className="form-control" 
                                    placeholder="e.g. 0789123456" 
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required 
                                />
                                <div className="invalid-feedback">Please enter your phone number.</div>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Parent's Email</label>
                                <input 
                                    type="email" 
                                    name="email" 
                                    className="form-control" 
                                    placeholder="Enter your email" 
                                    value={formData.email}
                                    onChange={handleChange}
                                    required 
                                />
                                <div className="invalid-feedback">Please enter a valid email address.</div>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label required">National I.D Number (NIN)</label>
                                <input 
                                    type="text" 
                                    name="nin" 
                                    className="form-control" 
                                    value={formData.nin}
                                    onChange={handleChange}
                                    required 
                                />
                                <div className="invalid-feedback">Please enter your NIN.</div>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label required">Address / Location</label>
                                <input 
                                    type="text" 
                                    name="address" 
                                    className="form-control" 
                                    value={formData.address}
                                    onChange={handleChange}
                                    required 
                                />
                                <div className="invalid-feedback">Please enter your address.</div>
                            </div>
                        </div>
                    </div>

                    {/* Agreement and Submit */}
                    <div className="form-section">
                        <h4>Agreement and Submission</h4>
                        <div className="form-check mb-3">
                            <input 
                                className="form-check-input" 
                                type="checkbox" 
                                name="agreement" 
                                checked={formData.agreement}
                                onChange={handleChange}
                                required 
                            />
                            <label className="form-check-label">
                                By submitting this application, I confirm that all information provided is accurate and complete. I understand that any false information may result in the disqualification of my application.
                            </label>
                            <div className="invalid-feedback">You must agree before submitting.</div>
                        </div>
                        <button type="submit" className="btn px-4 text-white" style={{backgroundColor: 'brown', borderColor: 'brown'}}>
                            Submit Application
                        </button>

                        {message && (
                            <div id="message" className={`mt-3 ${message.includes('success') ? 'text-success' : 'text-danger'}`}>
                                {message}
                            </div>
                        )}
                    </div>
                </form>
            </div>

            {/* Scroll to Top Button */}
            <button 
                onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} 
                id="scrollTopBtn" 
                className="btn rounded-circle shadow" 
                style={{
                    backgroundColor: 'wheat', 
                    color: 'black', 
                    position: 'fixed', 
                    bottom: '30px', 
                    right: '30px', 
                    width: '50px', 
                    height: '50px', 
                    display: window.scrollY > 100 ? 'block' : 'none', 
                    zIndex: 9999
                }}
            >
                <i className="fas fa-arrow-up"></i>
            </button>

            <Footer />
        </div>
    );
}

export default Admissions;