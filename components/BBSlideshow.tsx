import React, { useState, useEffect } from 'react';
import { BBSlide } from '../types';

interface BBSlideshowProps {
    slides: BBSlide[];
}

const BBSlideshow: React.FC<BBSlideshowProps> = ({ slides }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (!slides || slides.length === 0) return;

        const timer = setTimeout(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
        }, 3000); // Change slide every 3 seconds

        return () => clearTimeout(timer);
    }, [currentIndex, slides]);
    
    if (!slides || slides.length === 0) {
        return <div className="w-full h-full bg-gray-900 flex items-center justify-center text-white">No slides to display.</div>;
    }

    return (
        <div className="relative w-full h-full bg-gray-900 overflow-hidden">
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                >
                    <img
                        src={slide.imageUrl}
                        alt={slide.title}
                        className="w-full h-full object-cover"
                        loading={index === 0 ? 'eager' : 'lazy'}
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-50" />
                </div>
            ))}
            
             <div className="absolute inset-0 z-10 flex items-center justify-center p-4">
                <div className="text-center text-white">
                    {/* Animate title and subtitle based on current slide */}
                    {slides.map((slide, index) => (
                        <div key={slide.id} className={`transition-all duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100 transform-none' : 'opacity-0 transform -translate-y-4'}`}>
                            {index === currentIndex && (
                                <>
                                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-wide uppercase" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
                                        {slide.title}
                                    </h1>
                                    <p className="mt-4 text-lg md:text-xl lg:text-2xl text-orange-400 font-light" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}>
                                        {slide.subtitle}
                                    </p>
                                    <div className="mt-8 space-x-4">
                                        <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-lg transition-transform hover:scale-105">Products</button>
                                        <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg transition-transform hover:scale-105">Services</button>
                                        <button className="bg-transparent border-2 border-white hover:bg-white hover:text-black text-white font-bold py-3 px-8 rounded-lg transition-colors">Schemes</button>
                                    </div>
                                </>
                            )}
                        </div>
                    ))}
                </div>
            </div>
            
            {/* Navigation Arrows */}
            <button
                onClick={() => setCurrentIndex((currentIndex - 1 + slides.length) % slides.length)}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 p-2 rounded-full text-white transition-colors"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
            </button>
            <button
                onClick={() => setCurrentIndex((currentIndex + 1) % slides.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 p-2 rounded-full text-white transition-colors"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
            </button>
        </div>
    );
};

export default BBSlideshow;