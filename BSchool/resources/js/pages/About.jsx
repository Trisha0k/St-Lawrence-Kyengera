import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function About() {
    return (
        <div className="min-h-screen">
            <Navbar />
            
            {/* Hero Section */}
            <section className="bg-blue-600 text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold mb-4">About St. Lawrence Kyengera</h1>
                    <p className="text-xl">Building Excellence Since Our Foundation</p>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                        <div className="bg-blue-50 p-8 rounded-lg">
                            <h2 className="text-3xl font-bold mb-4 text-blue-600">Our Mission</h2>
                            <p className="text-lg">
                                To provide quality education that nurtures intellectual, moral, and social development 
                                of our students, preparing them to become responsible citizens and future leaders.
                            </p>
                        </div>
                        <div className="bg-green-50 p-8 rounded-lg">
                            <h2 className="text-3xl font-bold mb-4 text-green-600">Our Vision</h2>
                            <p className="text-lg">
                                To be a leading educational institution recognized for academic excellence, 
                                character development, and producing well-rounded individuals who contribute 
                                positively to society.
                            </p>
                        </div>
                    </div>

                    {/* Core Values */}
                    <div className="mb-12">
                        <h2 className="text-4xl font-bold text-center mb-8">Our Core Values</h2>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            <div className="text-center p-6 bg-white rounded-lg shadow">
                                <div className="text-4xl mb-4">📚</div>
                                <h3 className="text-xl font-bold mb-2">Excellence</h3>
                                <p>Striving for the highest standards in all we do</p>
                            </div>
                            <div className="text-center p-6 bg-white rounded-lg shadow">
                                <div className="text-4xl mb-4">🤝</div>
                                <h3 className="text-xl font-bold mb-2">Integrity</h3>
                                <p>Upholding honesty and strong moral principles</p>
                            </div>
                            <div className="text-center p-6 bg-white rounded-lg shadow">
                                <div className="text-4xl mb-4">💡</div>
                                <h3 className="text-xl font-bold mb-2">Innovation</h3>
                                <p>Embracing creativity and modern teaching methods</p>
                            </div>
                            <div className="text-center p-6 bg-white rounded-lg shadow">
                                <div className="text-4xl mb-4">❤️</div>
                                <h3 className="text-xl font-bold mb-2">Compassion</h3>
                                <p>Caring for every student's wellbeing and growth</p>
                            </div>
                        </div>
                    </div>

                    {/* About Content */}
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                        <div className="space-y-4 text-lg">
                            <p>
                                St. Lawrence Kyengera has been a beacon of educational excellence in the community, 
                                dedicated to shaping young minds and building future leaders. Our institution stands 
                                as a testament to quality education and holistic development.
                            </p>
                            <p>
                                With a team of experienced and dedicated teachers, modern facilities, and a 
                                comprehensive curriculum, we provide an environment where students can thrive 
                                academically, socially, and morally.
                            </p>
                            <p>
                                We believe in nurturing not just academic excellence, but also character development, 
                                critical thinking, and practical skills that prepare our students for the challenges 
                                of the modern world.
                            </p>
                        </div>

                        <div className="mt-12">
                            <h2 className="text-3xl font-bold mb-6">Why Choose Us?</h2>
                            <ul className="space-y-3 text-lg">
                                <li className="flex items-start">
                                    <span className="text-blue-600 mr-3">✓</span>
                                    <span>Experienced and qualified teaching staff</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-600 mr-3">✓</span>
                                    <span>Modern facilities and learning resources</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-600 mr-3">✓</span>
                                    <span>Holistic approach to education</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-600 mr-3">✓</span>
                                    <span>Strong focus on character development</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-600 mr-3">✓</span>
                                    <span>Safe and nurturing learning environment</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-600 mr-3">✓</span>
                                    <span>Active parent-school partnership</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default About;
