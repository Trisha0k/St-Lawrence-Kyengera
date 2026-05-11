import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../api/axios';

function Students() {
    const [activeTab, setActiveTab] = useState('sports');
    const [events, setEvents] = useState([]);

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const response = await api.get('/events');
            setEvents(response.data);
        } catch (error) {
            console.error('Failed to fetch events', error);
        }
    };

    return (
        <>
            <Navbar />
            
            {/* Hero Section */}
            <div className="super-section" id="banner-section">
                <div className="super-overlay">
                    <h1 data-aos="fade-right">Learners'</h1>
                    <p data-aos="fade-left" data-aos-delay="200">Co-curricular activities</p>
                </div>
            </div>

            {/* Co-Curricular Section */}
            <div className="content-area">
                <div className="container mt-5 pt-5">
                    <h1 className="section-title mb-4" data-aos="fade-up">Why Co-Curricular at St. Lawrence</h1>

                    <div className="intro-text" data-aos="fade-up" data-aos-delay="200">
                        <p>Co-curricular activities play a vital role in the holistic development of students at St. Lawrence. They complement academic learning by fostering creativity, teamwork, leadership, and physical fitness.</p>
                        <p>Our programs include sports, music, drama, and swimming, providing students with diverse opportunities to discover and develop their talents.</p>
                    </div>

                    <div className="intro-images" data-aos="fade-up" data-aos-delay="400">
                        <img src="/assets/images/L11.jpg" alt="Co-Curricular Activity 1" />
                        <img src="/assets/images/L17.jpg" alt="Co-Curricular Activity 2" />
                    </div>

                    <div className="tabs-container" data-aos="fade-up" data-aos-delay="600">
                        <button className={`tab-btn ${activeTab === 'sports' ? 'active' : ''}`} onClick={() => setActiveTab('sports')}>Games & Sports</button>
                        <button className={`tab-btn ${activeTab === 'mdd' ? 'active' : ''}`} onClick={() => setActiveTab('mdd')}>MDD</button>
                        <button className={`tab-btn ${activeTab === 'swimming' ? 'active' : ''}`} onClick={() => setActiveTab('swimming')}>Swimming</button>
                    </div>

                    {/* Sports Section */}
                    {activeTab === 'sports' && (
                        <div className="activity-section" data-aos="fade-up">
                            <h3>Games and Sports</h3>
                            <p>Students engage in football, volleyball, athletics, and more to build health, discipline, and teamwork.</p>
                            <div className="activity-images">
                                <img src="/assets/images/L12.jpg" alt="Football Game" />
                                <img src="/assets/images/L30.jpg" alt="Volleyball Match" />
                            </div>
                            <div className="view-more-container">
                                <a href="/gallery" className="view-more-btn">View Gallery for More</a>
                            </div>
                        </div>
                    )}

                    {/* MDD Section */}
                    {activeTab === 'mdd' && (
                        <div className="activity-section" data-aos="fade-up">
                            <h3>Music, Dance, and Drama (MDD)</h3>
                            <p>Our MDD program gives learners a stage to express themselves through traditional music, drama, and dance.</p>
                            <div className="activity-images">
                                <img src="/assets/images/L29.jpg" alt="Drama Performance" />
                                <img src="/assets/images/L8.jpg" alt="Cultural Dance" />
                            </div>
                            <div className="view-more-container">
                                <a href="/gallery" className="view-more-btn">View Gallery for More</a>
                            </div>
                        </div>
                    )}

                    {/* Swimming Section */}
                    {activeTab === 'swimming' && (
                        <div className="activity-section" data-aos="fade-up">
                            <h3>Swimming</h3>
                            <p>We offer swimming classes to promote fitness, fun, and water safety skills.</p>
                            <div className="activity-images">
                                <img src="/assets/images/L22.jpg" alt="Swimming Class" />
                                <img src="/assets/images/L23.jpg" alt="Learners Swimming" />
                            </div>
                            <div className="view-more-container">
                                <a href="/gallery" className="view-more-btn">
                                    <i className="fas fa-eye"></i> View Gallery for More
                                </a>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Events Section */}
            <div className="container py-5">
                <h2 className="text-center text-brown mb-4"><i className="fas fa-bell me-2"></i> Upcoming School Events</h2>

                {events.length > 0 ? (
                    <div className="row g-4">
                        {events.map((event, index) => (
                            <div key={event.id} className="col-md-6 col-lg-4" data-aos="fade-right" data-aos-delay={200 + index * 100}>
                                <div className="event-card rounded p-3 h-100">
                                    <div className="event-title">{event.title}</div>
                                    <div className="event-date mt-2">
                                        <i className="fas fa-calendar-alt me-2"></i>{new Date(event.event_date).toLocaleDateString()}
                                    </div>
                                    <div className="event-time">
                                        <i className="fas fa-map-marker-alt me-2"></i>{event.location}
                                    </div>
                                    <hr />
                                    <p>{event.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="alert alert-info text-center">No upcoming events at the moment.</div>
                )}
            </div>

            <Footer />
        </>
    );
}

export default Students;