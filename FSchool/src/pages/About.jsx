import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function About() {
    const [studentCount, setStudentCount] = useState(0);
    const [classCount, setClassCount] = useState(0);
    const [teacherCount, setTeacherCount] = useState(0);

    useEffect(() => {
        // Counter animation
        const animateCounter = (setter, target) => {
            let count = 0;
            const step = Math.ceil(target / 100);
            const interval = setInterval(() => {
                count += step;
                if (count >= target) {
                    setter(target);
                    clearInterval(interval);
                } else {
                    setter(count);
                }
            }, 30);
        };

        animateCounter(setStudentCount, 720);
        animateCounter(setClassCount, 24);
        animateCounter(setTeacherCount, 32);
    }, []);

    return (
        <div>
            <Navbar />
            
            {/* About Header */}
            <div className="super-section">
                <div className="super-overlay text-white text-center">
                    <h2 className="animate-fade-slide">About St.Lawrence</h2>
                    <p className="animate-fade-slide delay-1">Discover who we are</p>
                </div>
            </div>

            {/* About Section */}
            <div className="container py-5">
                <h1 className="text-center mb-4 text-[#8B4513]">About Us</h1>
                <div className="row align-items-center g-4">
                    <div className="col-lg-6">
                        <div className="pe-lg-4">
                            <h2 className="mb-4" data-aos="fade-left">Welcome to St.Lawrence Kyengera</h2>
                            <p className="mb-3" data-aos="fade-right">
                                A warm welcome to St.Lawrence Primary School, we are so delightful to introduce our
                                school community to you. We are very hospitable and lively on welcoming our beloved 
                                entrants to this mighty institution.
                                St.Lawrence Primary School is a catholic founded school, however, all students from different denominations
                                are admitted. On the other hand, it is both day and boarding mixed school that nurtures learners to be good
                                citizens with a zest of life in the future careers for our mother country and outside the world.
                            </p>
                            <p data-aos="flip-right">
                                It's our duty to offer greater opportunities in regard to academics alongside co-curricular activities,
                                intending to motivate our students discover their talents in various activities held at school and pursue
                                their dreams. We enhance morals in our students towards bringing realistic and powerful leaders in different
                                aspects of life.
                            </p>
                        </div>
                    </div>
                    <div className="col-lg-6" data-aos="zoom-in">
                        <img src="/assets/images/sl6.jpg" alt="St. Lawrence School" className="img-fluid rounded shadow" />
                    </div>
                </div>
            </div>

            {/* School Statistics */}
            <section className="py-5 bg-light">
                <div className="container">
                    <h1 className="text-center mb-5 text-[#8B4513]" data-aos="zoom-in">School Statistics</h1>
                    <div className="row g-4">
                        <div className="col-md-4" data-aos="flip-left">
                            <div className="card h-100 border-0 shadow-sm text-center p-4" style={{backgroundColor: '#fffdd0'}}>
                                <i className="fas fa-user-graduate fa-3x text-[#8B4513] mb-3"></i>
                                <h2 className="display-4 fw-bold">{studentCount}</h2>
                                <p className="h5 mb-0">Total Students</p>
                            </div>
                        </div>
                        <div className="col-md-4" data-aos="flip-up">
                            <div className="card h-100 border-0 shadow-sm text-center p-4" style={{backgroundColor: '#fffdd0'}}>
                                <i className="fas fa-chalkboard fa-3x text-[#8B4513] mb-3"></i>
                                <h2 className="display-4 fw-bold">{classCount}</h2>
                                <p className="h5 mb-0">Total Classes</p>
                            </div>
                        </div>
                        <div className="col-md-4" data-aos="flip-right">
                            <div className="card h-100 border-0 shadow-sm text-center p-4" style={{backgroundColor: '#fffdd0'}}>
                                <i className="fas fa-user-tie fa-3x text-[#8B4513] mb-3"></i>
                                <h2 className="display-4 fw-bold">{teacherCount}</h2>
                                <p className="h5 mb-0">Total Teachers</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Cores */}
            <section className="py-5">
                <div className="container">
                    <h1 className="text-center mb-5 text-[#8B4513]" data-aos="fade-up">Our Cores</h1>
                    <div className="row g-4">
                        <div className="col-md-4 d-flex" data-aos="fade-right">
                            <div className="card h-100 border-0 shadow-sm flex-fill">
                                <div className="card-body">
                                    <h3 className="text-[#8B4513] mb-3">Our Motto</h3>
                                    <p className="fw-bold mb-3">Our Light To Success</p>
                                    <h4 className="text-[#8B4513] mb-3">Core Values</h4>
                                    <ul className="list-unstyled mb-0">
                                        <li><i className="fas fa-check text-success me-2"></i>God Fearing</li>
                                        <li><i className="fas fa-check text-success me-2"></i>Discipline</li>
                                        <li><i className="fas fa-check text-success me-2"></i>Excellence</li>
                                        <li><i className="fas fa-check text-success me-2"></i>Resilience</li>
                                        <li><i className="fas fa-check text-success me-2"></i>Hardwork</li>
                                        <li><i className="fas fa-check text-success me-2"></i>Integrity</li>
                                        <li><i className="fas fa-check text-success me-2"></i>Respect</li>
                                        <li><i className="fas fa-check text-success me-2"></i>Patience</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4 d-flex" data-aos="fade-up">
                            <div className="card h-100 border-0 shadow-sm flex-fill">
                                <div className="card-body d-flex flex-column">
                                    <h3 className="text-[#8B4513] mb-3">Our Mission</h3>
                                    <p className="flex-grow-1">To prepare learners to explore their potential for excellence.</p>
                                    <h3 className="text-[#8B4513] mb-3">Our Vision</h3>
                                    <p>To provide quality education that meets community aspirations.</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4 d-flex" data-aos="fade-left">
                            <div className="card h-100 border-0 shadow-sm flex-fill">
                                <div className="card-body d-flex flex-column">
                                    <h3 className="text-[#8B4513] mb-3">School Anthem</h3>
                                    <p className="flex-grow-1 fst-italic">
                                        St. Lawrence Primary School,<br />
                                        You're our Light To Success...<br />
                                        Let St. Lawrence keep sounding.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Curriculum Section */}
            <section className="py-5 text-white" style={{background: 'linear-gradient(to right, #fffdd0, #8b4513)'}}>
                <div className="container">
                    <h3 className="text-center mb-4">Our Curriculum</h3>
                    <p className="text-center mb-5">
                        The curriculum in schools plays a crucial role in shaping a student's academic journey and preparing them for future challenges. It is designed to foster a well-rounded education, combining foundational knowledge with critical thinking and practical skills. The core subjects that make up this enriching curriculum include:
                    </p>

                    <div className="row g-4">
                        <div className="col-sm-6 col-lg-3" data-aos="fade-up" data-aos-delay="100">
                            <div className="card h-100 bg-white text-dark border-0 shadow-sm">
                                <div className="card-body text-center">
                                    <h3 className="text-[#8B4513] mb-3">Maths 🔢</h3>
                                    <p>Mathematics is a fundamental subject that sharpens the mind and enhances problem-solving abilities. It teaches logical reasoning, critical thinking, and provides the foundation for understanding complex systems in the world.</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-sm-6 col-lg-3" data-aos="fade-up" data-aos-delay="200">
                            <div className="card h-100 bg-white text-dark border-0 shadow-sm">
                                <div className="card-body text-center">
                                    <h3 className="text-[#8B4513] mb-3">Social Studies 🌍</h3>
                                    <p>Social Studies focuses on human society, history, geography, and culture. It helps students understand the complexities of the world, fostering civic responsibility, global awareness, and an appreciation for diverse perspectives.</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-sm-6 col-lg-3" data-aos="fade-up" data-aos-delay="300">
                            <div className="card h-100 bg-white text-dark border-0 shadow-sm">
                                <div className="card-body text-center">
                                    <h3 className="text-[#8B4513] mb-3">Science 🔬</h3>
                                    <p>Science encourages curiosity and discovery through subjects like biology, chemistry, and physics. It involves exploring the natural world, conducting experiments, and developing an understanding of scientific principles.</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-sm-6 col-lg-3" data-aos="fade-up" data-aos-delay="400">
                            <div className="card h-100 bg-white text-dark border-0 shadow-sm">
                                <div className="card-body text-center">
                                    <h3 className="text-[#8B4513] mb-3">English 📚</h3>
                                    <p>English is the foundation of communication and literacy. It helps students express themselves clearly and effectively, fostering strong reading, writing, speaking, and listening skills essential for academic and personal success.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default About;