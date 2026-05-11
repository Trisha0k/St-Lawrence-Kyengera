import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Gallery() {
    const [activeFilter, setActiveFilter] = useState('all');
    const [selectedImage, setSelectedImage] = useState(null);
    const [images] = useState([
        { id: 'L1', src: '/assets/images/L1.jpg', alt: 'Assemblage', category: 'primary', title: 'Assemblage' },
        { id: 'L2', src: '/assets/images/L14.jpg', alt: 'Play Time', category: 'nursery', title: 'Play Time' },
        { id: 'L3', src: '/assets/images/L3.jpg', alt: 'gathering', category: 'primary', title: 'Assemblage' },
        { id: 'L5', src: '/assets/images/L5.jpg', alt: 'Event 1', category: 'school-events', title: 'Our choir' },
        { id: 'L6', src: '/assets/images/L6.jpg', alt: 'Event2', category: 'school-events', title: 'Singing Time' },
        { id: 'L33', src: '/assets/images/L33.jpg', alt: 'Sportswear', category: 'primary', title: 'Our smartness' },
        { id: 'L7', src: '/assets/images/L7.jpg', alt: 'Event3', category: 'school-events', title: 'Thanksgiving' },
        { id: 'L8', src: '/assets/images/L8.jpg', alt: 'Mdd', category: 'co_curricular', title: 'Mdd' },
        { id: 'L10', src: '/assets/images/L10.jpg', alt: 'Play Time', category: 'school-events', title: 'Thanksgiving' },
        { id: 'L11', src: '/assets/images/L11.jpg', alt: 'Event5', category: 'school-events', title: 'Our choir' },
        { id: 'L12', src: '/assets/images/L12.jpg', alt: 'sports', category: 'co_curricular', title: 'Football Team' },
        { id: 'L13', src: '/assets/images/L13.jpg', alt: 'Event7', category: 'school-events', title: 'Prayer Time' },
        { id: 'L27', src: '/assets/images/L27.jpg', alt: 'Uniform', category: 'primary', title: 'Our smartness' },
        { id: 'L9', src: '/assets/images/L9.jpg', alt: 'Ethics', category: 'co_curricular', title: 'Scouts' },
        { id: 'L15', src: '/assets/images/L15.jpg', alt: 'work', category: 'school-events', title: 'Community work' },
        { id: 'L18', src: '/assets/images/L18.jpg', alt: 'Mdd', category: 'nursery', title: 'Showcasing talents' },
        { id: 'L22', src: '/assets/images/L22.jpg', alt: 'Play Time', category: 'nursery', title: 'Swimming' },
        { id: 'L23', src: '/assets/images/L23.jpg', alt: 'Play', category: 'nursery', title: 'Play Time' },
        { id: 'L28', src: '/assets/images/L28.jpg', alt: 'uniform', category: 'primary', title: 'Our smartness' },
        { id: 'L30', src: '/assets/images/L30.jpg', alt: 'sports', category: 'co_curricular', title: 'Netball Team' },
        { id: 'L38', src: '/assets/images/L38.jpg', alt: 'sweaters', category: 'primary', title: 'Our smartness' },
        { id: 'L32', src: '/assets/images/L32.jpg', alt: 'kids', category: 'nursery', title: 'Play Time' },
        { id: 'L29', src: '/assets/images/L29.jpg', alt: 'Mdd', category: 'nursery', title: 'Mdd' },
        { id: 'L34', src: '/assets/images/L34.jpg', alt: 'computer lessons', category: 'primary', title: 'Class Time' },
        { id: 'L35', src: '/assets/images/L35.jpg', alt: 'kids', category: 'nursery', title: 'Play Time' },
        { id: 'sl6', src: '/assets/images/sl6.jpg', alt: 'kids', category: 'nursery', title: 'Our kids' },
        { id: 'sl9', src: '/assets/images/sl9.jpg', alt: 'kids', category: 'nursery', title: 'Happy moments' },
    ]);

    const filteredImages = activeFilter === 'all' 
        ? images 
        : images.filter(img => img.category === activeFilter);

    return (
        <div>
            <Navbar />
            
            {/* Gallery Header */}
            <div className="super-section">
                <div className="super-overlay text-white text-center">
                    <h2 className="animate-fade-slide">St. Lawrence Photo Gallery</h2>
                    <p className="animate-fade-slide delay-1">Explore our potential</p>
                </div>
            </div>

            <div className="gallery-page">
                <div className="gallery-container">
                    <div className="gallery-header">
                        <h2>Our Gallery</h2>
                        <div className="gallery-categories">
                            <button 
                                className={`category-btn ${activeFilter === 'all' ? 'active' : ''}`} 
                                onClick={() => setActiveFilter('all')}
                            >
                                All
                            </button>
                            <button 
                                className={`category-btn ${activeFilter === 'co_curricular' ? 'active' : ''}`} 
                                onClick={() => setActiveFilter('co_curricular')}
                            >
                                Co-Curricular
                            </button>
                            <button 
                                className={`category-btn ${activeFilter === 'nursery' ? 'active' : ''}`} 
                                onClick={() => setActiveFilter('nursery')}
                            >
                                Nursery
                            </button>
                            <button 
                                className={`category-btn ${activeFilter === 'primary' ? 'active' : ''}`} 
                                onClick={() => setActiveFilter('primary')}
                            >
                                Primary
                            </button>
                            <button 
                                className={`category-btn ${activeFilter === 'school-events' ? 'active' : ''}`} 
                                onClick={() => setActiveFilter('school-events')}
                            >
                                School Events
                            </button>
                        </div>
                    </div>

                    <div className="gallery-images">
                        {filteredImages.map((image, index) => (
                            <div 
                                key={image.id} 
                                className="image-item show" 
                                data-aos="fade-up" 
                                data-aos-delay={index * 50}
                            >
                                <img src={image.src} alt={image.alt} />
                                <div className="overlay">
                                    <div className="overlay-content-wrapper">
                                        <div className="overlay-content">{image.title}</div>
                                        <button 
                                            className="zoom-btn"
                                            onClick={() => setSelectedImage(image)}
                                            title="View full image"
                                        >
                                            <i className="fas fa-search-plus"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div className="lightbox-modal" onClick={() => setSelectedImage(null)}>
                    <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <button 
                            className="lightbox-close"
                            onClick={() => setSelectedImage(null)}
                        >
                            <i className="fas fa-times"></i>
                        </button>
                        <img src={selectedImage.src} alt={selectedImage.alt} />
                        <p className="lightbox-caption">{selectedImage.title}</p>
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
}

export default Gallery;