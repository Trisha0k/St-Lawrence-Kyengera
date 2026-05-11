import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <>
            {/* Footer */}
            <footer className="pt-5 pb-4 mt-3 bg-white styled-footer">
                <div className="container">
                    <div className="row">
                        {/* Address Column */}
                        <div className="col-md-4 mb-4" data-aos="fade-up">
                            <h5 className="text-uppercase mb-4 fw-bold">Address</h5>
                            <hr className="mb-3" />
                            <p><strong>St. Lawrence Primary School</strong></p>
                            <p><i className="fas fa-home me-2"></i> Kyengera-Wakimese, Wakiso, Uganda</p>
                            <p><i className="fas fa-envelope me-2"></i> info@stlawrence.com</p>
                            <p><i className="fas fa-phone me-2"></i> +256701108078</p>
                        </div>

                        {/* Quick Links Column */}
                        <div className="col-md-4 mb-4 footer-links" data-aos="fade-up" data-aos-delay="100">
                            <h5 className="text-uppercase mb-4 fw-bold">Quick Links</h5>
                            <hr className="mb-3" />
                            <p><Link to="/">Home</Link></p>
                            <p><Link to="/about">About Us</Link></p>
                            <p><Link to="/students">Students</Link></p>
                            <p><Link to="/gallery">Gallery</Link></p>
                            <p><Link to="/contact">Contact</Link></p>
                        </div>

                        {/* Social Media Column */}
                        <div className="col-md-4 mb-4" data-aos="fade-up" data-aos-delay="200">
                            <h5 className="text-uppercase mb-4 fw-bold">Connect With Us</h5>
                            <hr className="mb-3" />
                            <p><a href="https://facebook.com" className="social-icon facebook"><i className="fab fa-facebook-f me-2"></i>Facebook</a></p>
                            <p><a href="#" className="social-icon twitter"><i className="fab fa-twitter me-2"></i>Twitter</a></p>
                            <p><a href="#" className="social-icon instagram"><i className="fab fa-instagram me-2"></i>Instagram</a></p>
                            <p><a href="https://www.tiktok.com/@st.lawrencepskyengera" className="social-icon tiktok"><i className="fab fa-tiktok me-2"></i>TikTok</a></p>
                            <p><a href="https://api.whatsapp.com/send?phone=256701108078" className="social-icon whatsapp"><i className="fab fa-whatsapp me-2"></i>Whatsapp</a></p>

                            <Link to="/admissions">
                                <button className="btn px-4 text-white" style={{backgroundColor: '#8b4513', marginTop:'10px'}}>
                                    <i className="fas fa-paper-plane me-2"></i> Apply Here
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </footer>

            {/* Bottom Footer */}
            <footer className="text-center" style={{backgroundColor: '#8B4513'}}>
                <div className="container">
                    <p className="mb-0 text-white py-3">&copy; {currentYear} St. Lawrence School. All Rights Reserved.</p>
                </div>
            </footer>
        </>
    );
}

export default Footer;