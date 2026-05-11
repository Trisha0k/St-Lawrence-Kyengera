import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../api/axios';

function Home() {
    const [events, setEvents] = useState([]);
    const [galleryImages, setGalleryImages] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [eventsRes, galleryRes] = await Promise.all([
                api.get('/events'),
                api.get('/gallery')
            ]);
            setEvents(eventsRes.data.slice(0, 3));
            setGalleryImages(galleryRes.data.slice(0, 6));
        } catch (error) {
            console.error('Failed to fetch data', error);
        }
    };

    return (
        <div className="min-h-screen">
            <Navbar />
            
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold mb-4">Welcome to St. Lawrence Kyengera</h1>
                    <p className="text-xl mb-8">Excellence in Education, Building Future Leaders</p>
                    <div className="flex justify-center gap-4">
                        <a href="/admissions" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                            Apply Now
                        </a>
                        <a href="/about" className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition">
                            Learn More
                        </a>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-8">About Our School</h2>
                    <div className="max-w-3xl mx-auto text-center">
                        <p className="text-lg mb-4">
                            St. Lawrence Kyengera is committed to providing quality education and nurturing young minds 
                            to become responsible citizens and future leaders.
                        </p>
                        <p className="text-lg">
                            With experienced teachers, modern facilities, and a holistic approach to education, 
                            we ensure every student reaches their full potential.
                        </p>
                    </div>
                </div>
            </section>

            {/* Upcoming Events */}
            {events.length > 0 && (
                <section className="py-16">
                    <div className="container mx-auto px-4">
                        <h2 className="text-4xl font-bold text-center mb-8">Upcoming Events</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {events.map((event) => (
                                <div key={event.id} className="bg-white p-6 rounded-lg shadow-lg">
                                    <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                                    <p className="text-gray-600 mb-4">{event.description}</p>
                                    <div className="text-sm text-gray-500">
                                        <p>📅 {new Date(event.event_date).toLocaleDateString()}</p>
                                        <p>📍 {event.location}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Gallery Preview */}
            {galleryImages.length > 0 && (
                <section className="py-16 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <h2 className="text-4xl font-bold text-center mb-8">Gallery</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                            {galleryImages.map((image) => (
                                <div key={image.id} className="overflow-hidden rounded-lg shadow-lg">
                                    <img 
                                        src={`/storage/${image.image_path}`} 
                                        alt={image.caption} 
                                        className="w-full h-40 object-cover hover:scale-110 transition-transform"
                                    />
                                </div>
                            ))}
                        </div>
                        <div className="text-center mt-8">
                            <a href="/gallery" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 inline-block">
                                View Full Gallery
                            </a>
                        </div>
                    </div>
                </section>
            )}

            {/* Call to Action */}
            <section className="py-16 bg-blue-600 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-4">Ready to Join Us?</h2>
                    <p className="text-xl mb-8">Start your journey to excellence today</p>
                    <a href="/admissions" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 inline-block">
                        Apply for Admission
                    </a>
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default Home;
