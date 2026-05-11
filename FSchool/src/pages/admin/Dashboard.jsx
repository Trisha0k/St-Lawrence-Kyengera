import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import api from '../../api/axios';
import Chart from 'chart.js/auto';

function Dashboard() {
    const [stats, setStats] = useState({ admissions: 0, messages: 0, events: 0, staff: 0, students: 0 });
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const admissionChartRef = useRef(null);
    const studentChartRef = useRef(null);
    const admissionChartInstance = useRef(null);
    const studentChartInstance = useRef(null);

    useEffect(() => {
        fetchData();
        return () => {
            if (admissionChartInstance.current) {
                admissionChartInstance.current.destroy();
            }
            if (studentChartInstance.current) {
                studentChartInstance.current.destroy();
            }
        };
    }, []);

    const fetchData = async () => {
        try {
            const [statsRes, eventsRes] = await Promise.all([
                api.get('/admin/stats'),
                api.get('/admin/events')
            ]);
            setStats(statsRes.data);

            const eventsData = Array.isArray(eventsRes.data) ? eventsRes.data : [];
            setEvents(eventsData.slice(0, 6));

            setLoading(false);

            // Initialize charts after DOM updates
            setTimeout(initCharts, 100);
        } catch (error) {
            console.error('Error fetching data:', error);
            if (error.response?.status === 401) {
                navigate('/admin/login');
            }
            setLoading(false);
        }
    };

    const initCharts = () => {
        // Admissions Trend Chart (Monthly data - sample/mock for now)
        const admissionCtx = admissionChartRef.current?.getContext('2d');
        if (admissionCtx) {
            if (admissionChartInstance.current) {
                admissionChartInstance.current.destroy();
            }
            admissionChartInstance.current = new Chart(admissionCtx, {
                type: 'bar',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'New Admissions',
                        data: [12, 19, 15, 25, 22, 18],
                        backgroundColor: '#8B4513',
                        borderRadius: 5
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: { stepSize: 5 }
                        }
                    }
                }
            });
        }

        // Student Class Distribution Chart
        const studentCtx = studentChartRef.current?.getContext('2d');
        if (studentCtx) {
            if (studentChartInstance.current) {
                studentChartInstance.current.destroy();
            }
            studentChartInstance.current = new Chart(studentCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Nursery', 'Primary 1', 'Primary 2', 'Primary 3', 'Primary 4', 'Primary 5', 'Primary 6', 'Primary 7'],
                    datasets: [{
                        data: [45, 38, 42, 35, 40, 32, 28, 30],
                        backgroundColor: [
                            '#8B4513',
                            '#A0522D',
                            '#CD853F',
                            '#DEB887',
                            '#D2691E',
                            '#BC8F8F',
                            '#F4A460',
                            '#CD5C5C'
                        ],
                        borderWidth: 2,
                        borderColor: '#fff'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: { boxWidth: 12, font: { size: 10 } }
                        }
                    }
                }
            });
        }
    };

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center min-vh-100">
                <div className="spinner-border text-brown" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <AdminLayout>
            <div className="container-fluid px-4">
                <h2 className="my-4 d-flex align-items-center" data-aos="fade-down">
                    <i className="fas fa-tachometer-alt me-2"></i> Dashboard Overview
                </h2>

                    {/* Stats Cards */}
                    <div className="row g-4">
                        <div className="col-sm-6 col-md-3" data-aos="fade-up">
                            <div className="dashboard-card">
                                <i className="fas fa-users card-icon-bg"></i>
                                <h6>Total Students</h6>
                                <h2>{stats.students}</h2>
                            </div>
                        </div>
                        <div className="col-sm-6 col-md-3" data-aos="fade-up" data-aos-delay="100">
                            <div className="dashboard-card">
                                <i className="fas fa-user-plus card-icon-bg"></i>
                                <h6>New Admissions</h6>
                                <h2>{stats.admissions}</h2>
                            </div>
                        </div>
                        <div className="col-sm-6 col-md-3" data-aos="fade-up" data-aos-delay="200">
                            <div className="dashboard-card">
                                <i className="fas fa-chalkboard-teacher card-icon-bg"></i>
                                <h6>Total Staff</h6>
                                <h2>{stats.staff}</h2>
                            </div>
                        </div>
                        <div className="col-sm-6 col-md-3" data-aos="fade-up" data-aos-delay="300">
                            <div className="dashboard-card">
                                <i className="fas fa-book card-icon-bg"></i>
                                <h6>Total Classes</h6>
                                <h2>10</h2>
                            </div>
                        </div>
                    </div>

                    {/* Charts */}
                    <div className="row mt-5 g-4">
                        <div className="col-md-6" data-aos="fade-up">
                            <div className="card p-3 shadow rounded">
                                <h6 className="mb-3 fw-bold">
                                    <i className="fas fa-chart-bar me-2"></i>Admissions Trend
                                </h6>
                                <div style={{ height: '250px' }}>
                                    <canvas ref={admissionChartRef}></canvas>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6" data-aos="fade-up" data-aos-delay="100">
                            <div className="card p-3 shadow rounded">
                                <h6 className="mb-3 fw-bold">
                                    <i className="fas fa-chart-line me-2"></i>Student Class Distribution
                                </h6>
                                <div style={{ height: '250px' }}>
                                    <canvas ref={studentChartRef}></canvas>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Event Cards */}
                    <h4 className="mt-5">Upcoming Events</h4>
                    {Array.isArray(events) && events.length > 0 ? (
                        <div className="row g-4">
                            {events.map((event, index) => (
                                <div key={event.id} className="col-md-6 col-lg-4" data-aos="fade-right" data-aos-delay={200 + index * 100}>
                                    <div className="event-card rounded p-3 h-100">
                                        <div className="event-title fw-bold fs-5">{event.title}</div>
                                        <div className="event-date mt-2">
                                            <i className="fas fa-calendar-alt me-2"></i>
                                            {new Date(event.event_date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                                        </div>
                                        <div className="event-time mb-2">
                                            <i className="fas fa-clock me-2"></i>
                                            {new Date(`2000-01-01 ${event.event_time}`).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}
                                        </div>
                                        <hr />
                                        <p>{event.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="alert alert-info text-center mt-3">No upcoming events at the moment.</div>
                    )}
                </div>
        </AdminLayout>
    );
}

export default Dashboard;
