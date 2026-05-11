import React, { useEffect, useRef } from 'react';

function Carousel() {
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        let currentSlide = 0;
        const slides = container.querySelectorAll('.carousel-slide');
        const dots = container.querySelectorAll('.dot');

        function showSlide(n) {
            slides.forEach((slide, index) => {
                slide.classList.remove('active-slide');
            });
            dots.forEach(dot => dot.classList.remove('active'));
            
            if (n >= slides.length) currentSlide = 0;
            if (n < 0) currentSlide = slides.length - 1;
            
            if (slides[currentSlide]) {
                slides[currentSlide].classList.add('active-slide');
                dots[currentSlide].classList.add('active');
            }
        }

        function nextSlide() {
            currentSlide++;
            showSlide(currentSlide);
        }

        function prevSlide() {
            currentSlide--;
            showSlide(currentSlide);
        }

        // Show first slide immediately
        showSlide(0);

        // Auto slide
        const autoSlide = setInterval(nextSlide, 5000);

        // Add event listeners
        const prevBtn = container.querySelector('.prev');
        const nextBtn = container.querySelector('.next');
        
        if (prevBtn) prevBtn.addEventListener('click', prevSlide);
        if (nextBtn) nextBtn.addEventListener('click', nextSlide);

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentSlide = index;
                showSlide(currentSlide);
            });
        });

        return () => {
            clearInterval(autoSlide);
            if (prevBtn) prevBtn.removeEventListener('click', prevSlide);
            if (nextBtn) nextBtn.removeEventListener('click', nextSlide);
        };
    }, []);

    return (
        <div ref={containerRef} className="carousel-container" style={{marginTop: '56px'}}>
            <div className="carousel-slide active-slide">
                <img src="/assets/images/L1.jpg" alt="Slide 1" />
                <div className="carousel-text">
                    <h2>Welcome to St. Lawrence Kyengera</h2>
                    <p>Excellence in Education</p>
                </div>
            </div>
            <div className="carousel-slide">
                <img src="/assets/images/L4.jpg" alt="Slide 2" />
                <div className="carousel-text">
                    <h2>Nurturing Future Leaders</h2>
                    <p>Quality Education for All</p>
                </div>
            </div>
            <div className="carousel-slide">
                <img src="/assets/images/L3.jpg" alt="Slide 3" />
                <div className="carousel-text">
                    <h2>Building Tomorrow's Citizens</h2>
                    <p>Holistic Development</p>
                </div>
            </div>

            <button className="carousel-button prev">&#10094;</button>
            <button className="carousel-button next">&#10095;</button>

            <div className="carousel-dots">
                <span className="dot active"></span>
                <span className="dot"></span>
                <span className="dot"></span>
            </div>
        </div>
    );
}

export default Carousel;