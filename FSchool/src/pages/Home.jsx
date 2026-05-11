import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Carousel from '../components/Carousel';

function Home() {
    return (
        <>
            <Navbar />
            <Carousel />
            
            {/* About Section */}
            <h1 style={{marginTop: '80px'}}>About Us</h1>
            <div className="image-container">
                <div className="txt">
                    <h2 data-aos="fade-left">Welcome to St.Lawrence Kyengera</h2>
                    <p data-aos="fade-right">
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
                <div className="image-top" data-aos="zoom-in">
                    <img src="/assets/images/sl6.jpg" alt="St. Lawrence School" />
                </div>
            </div>

            {/* Core Values */}
            <div className="container mt-5">
                <h2 className="text-center mb-4" data-aos="fade-up">Our Core Values</h2>
                <div className="row row-cols-1 row-cols-md-3 g-4">
                    <div className="col">
                        <div className="card shadow" data-aos="flip-left" data-aos-duration="1000">
                            <img src="/assets/images/L13.jpg" className="card-img-top" alt="God fearing" />
                            <div className="card-body">
                                <h5 className="card-title">God fearing</h5>
                                <p>We live with reverence for God, guided by His truth in all we say and do.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card shadow p-3" data-aos="zoom-in" data-aos-duration="1000">
                            <img src="/assets/images/L16.jpg" className="card-img-top" alt="Hard Work" />
                            <div className="card-body">
                                <h5 className="card-title">Hard Work</h5>
                                <p>Success is earned through dedication and resilience in our learners.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card shadow m-3" data-aos="zoom-in-up" data-aos-duration="1000">
                            <img src="/assets/images/L34.jpg" className="card-img-top" alt="Excellence" />
                            <div className="card-body">
                                <h5 className="card-title">Excellence</h5>
                                <p>We strive for the highest standards in academics, behavior, and leadership.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Curriculum Section */}
            <section className="section text-center bg-light">
                <div className="container">
                    <h2 className="mb-5 mt-5" data-aos="fade-up">Our Curriculum</h2>
                    <div className="row justify-content-center">
                        <div className="col-md-5 mb-4" data-aos="fade-right">
                            <div className="card shadow p-3">
                                <img src="/assets/images/L37.jpg" className="rounded-circle mx-auto d-block mb-3" style={{width: '150px'}} alt="Kindergarten" />
                                <h4>Kindergarten</h4>
                                <p>Blending British and Ugandan early years frameworks to foster creativity and foundational learning.</p>
                                <a href="/nursery" className="btn-more">More Details</a>
                            </div>
                        </div>
                        <div className="col-md-5 mb-4" data-aos="fade-left">
                            <div className="card shadow p-3">
                                <img src="/assets/images/L3.jpg" className="rounded-circle mx-auto d-block mb-3" style={{width: '150px'}} alt="Primary" />
                                <h4>Primary</h4>
                                <p>Following the Uganda National Curriculum with a focus on academic excellence and leadership.</p>
                                <a href="/primary" className="btn-more">More Details</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}

export default Home;