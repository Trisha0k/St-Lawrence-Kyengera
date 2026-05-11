import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';

function Login() {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        try {
            const response = await api.post('/admin/login', credentials);
            localStorage.setItem('token', response.data.token);
            navigate('/admin/dashboard');
        } catch (error) {
            setError(error.response?.data?.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-login-container">
            <div className="admin-login-overlay"></div>
            
            <div className="container">
                <div className="row justify-content-center align-items-center min-vh-100">
                    <div className="col-md-5 col-lg-4">
                        <div className="admin-login-card" data-aos="zoom-in">
                            {/* School Logo/Header */}
                            <div className="text-center mb-4">
                                <div className="admin-logo-circle">
                                    <i className="fas fa-user-shield"></i>
                                </div>
                                <h2 className="admin-login-title">Admin Login</h2>
                                <p className="text-muted">St. Lawrence Kyengera</p>
                            </div>
                            
                            {error && (
                                <div className="alert alert-danger alert-dismissible fade show" role="alert">
                                    <i className="fas fa-exclamation-circle me-2"></i>
                                    {error}
                                    <button type="button" className="btn-close" onClick={() => setError('')}></button>
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="username" className="form-label">
                                        <i className="fas fa-user me-2"></i>Username
                                    </label>
                                    <input 
                                        type="text"
                                        id="username"
                                        name="username" 
                                        placeholder="Enter your username" 
                                        onChange={handleChange} 
                                        value={credentials.username} 
                                        required 
                                        className="form-control admin-input"
                                        disabled={loading}
                                    />
                                </div>
                                
                                <div className="mb-4">
                                    <label htmlFor="password" className="form-label">
                                        <i className="fas fa-lock me-2"></i>Password
                                    </label>
                                    <input 
                                        type="password"
                                        id="password" 
                                        name="password" 
                                        placeholder="Enter your password" 
                                        onChange={handleChange} 
                                        value={credentials.password} 
                                        required 
                                        className="form-control admin-input"
                                        disabled={loading}
                                    />
                                </div>
                                
                                <button 
                                    type="submit" 
                                    className="btn admin-login-btn w-100"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                            Logging in...
                                        </>
                                    ) : (
                                        <>
                                            <i className="fas fa-sign-in-alt me-2"></i>
                                            Login
                                        </>
                                    )}
                                </button>
                            </form>

                            <div className="text-center mt-4">
                                <a href="/" className="admin-back-link">
                                    <i className="fas fa-arrow-left me-2"></i>
                                    Back to Website
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;
