import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../api/axios';

function Gallery() {
    const [images, setImages] = useState([]);

    useEffect(() => {
        fetchImages();
    }, []);

    const fetchImages = async () => {
        try {
            const response = await api.get('/gallery');
            setImages(response.data);
        } catch (error) {
            console.error('Failed to fetch images', error);
        }
    };

    return (
        <div className="min-h-screen">
            <Navbar />
            
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl font-bold mb-8">Gallery</h1>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {images.map((image) => (
                            <div key={image.id} className="overflow-hidden rounded-lg shadow-lg">
                                <img 
                                    src={`/storage/${image.image_path}`} 
                                    alt={image.caption} 
                                    className="w-full h-64 object-cover hover:scale-110 transition-transform"
                                />
                                {image.caption && (
                                    <p className="p-2 text-center">{image.caption}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default Gallery;
