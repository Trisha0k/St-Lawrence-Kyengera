import React from 'react';

function Footer() {
    return (
        <footer className="bg-gray-800 text-white py-8 mt-auto">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4">St. Lawrence Kyengera</h3>
                        <p>Excellence in Education</p>
                    </div>
                    
                    <div>
                        <h3 className="text-xl font-bold mb-4">Connect With Us</h3>
                        <div className="flex space-x-4">
                            <a href="https://facebook.com" className="social-icon facebook" title="Facebook"><i className="fab fa-facebook-f text-xl"></i></a>
                            <a href="#" className="social-icon twitter" title="Twitter"><i className="fab fa-twitter text-xl"></i></a>
                            <a href="#" className="social-icon instagram" title="Instagram"><i className="fab fa-instagram text-xl"></i></a>
                            <a href="https://www.tiktok.com/@st.lawrencepskyengera" className="social-icon tiktok" title="TikTok"><i className="fab fa-tiktok text-xl"></i></a>
                            <a href="https://api.whatsapp.com/send?phone=256701108078" className="social-icon whatsapp" title="WhatsApp"><i className="fab fa-whatsapp text-xl"></i></a>
                        </div>
                    </div>
                    
                    <div>
                        <h3 className="text-xl font-bold mb-4">Contact Info</h3>
                        <p>Kyengera, Uganda</p>
                        <p>Email: info@stlawrence.ac.ug</p>
                        <p>Phone: +256 XXX XXX XXX</p>
                    </div>
                </div>
                
                <div className="border-t border-gray-700 mt-8 pt-8 text-center">
                    <p>&copy; {new Date().getFullYear()} St. Lawrence Kyengera. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;