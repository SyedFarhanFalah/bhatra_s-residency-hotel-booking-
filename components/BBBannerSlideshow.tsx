import React, { useState, useEffect } from 'react';
import { BBSlide } from '../types';

interface BBBannerSlideshowProps {
    slides: BBSlide[];
}

const BBBannerSlideshow: React.FC<BBBannerSlideshowProps> = ({ slides }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (!slides || slides.length <= 1) return;

        const timer = setTimeout(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
        }, 3000); // Change slide every 3 seconds

        return () => clearTimeout(timer);
    }, [currentIndex, slides]);
    
    if (!slides || slides.length === 0) {
        return <div className="absolute inset-0 bg-gray-700" />;
    }

    return (
        <>
            {slides.map((slide, index) => (
                <div
                    key={slide.id || index}
                    className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100 z-0' : 'opacity-0 z-0'}`}
                >
                    <img
                        src={slide.imageUrl}
                        alt={slide.title}
                        className="w-full h-full object-cover"
                        loading={index === 0 ? 'eager' : 'lazy'}
                    />
                </div>
            ))}
            <div className="absolute inset-0 bg-black bg-opacity-40" />
            <div className="relative h-full flex flex-col items-center justify-center text-center p-4 z-10">
                {slides.map((slide, index) => (
                    <div key={slide.id || index} className={`transition-all duration-1000 ease-in-out absolute w-full px-4 ${index === currentIndex ? 'opacity-100 transform-none' : 'opacity-0 transform -translate-y-4'}`}>
                        {index === currentIndex && (
                            <>
                                <h1 className="text-4xl md:text-6xl font-extrabold tracking-wide uppercase" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
                                    {slide.title}
                                </h1>
                                <p className="mt-4 text-lg md:text-xl text-orange-400 font-light" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}>
                                    {slide.subtitle}
                                </p>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </>
    );
};

export default BBBannerSlideshow;
