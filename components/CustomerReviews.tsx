import React, { useState, useEffect } from 'react';
import { Review } from '../types';
import { StarIcon } from './IconComponents';

interface CustomerReviewsProps {
  reviews: Review[];
}

// Helper function to get initials from a name
const getInitials = (name: string): string => {
  const names = name.split(' ');
  if (names.length > 1) {
    return `${names[0][0]}${names[names.length - 1][0]}`;
  }
  return names[0]?.[0] || '';
};

// Helper function to generate a consistent, cute color class from a name
const nameToColor = (name: string): string => {
  const cuteColors = [
    'bg-pink-200 text-pink-800',
    'bg-blue-200 text-blue-800',
    'bg-green-200 text-green-800',
    'bg-purple-200 text-purple-800',
    'bg-yellow-200 text-yellow-800',
    'bg-indigo-200 text-indigo-800',
    'bg-red-200 text-red-800',
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % cuteColors.length;
  return cuteColors[index];
};


const CustomerReviews: React.FC<CustomerReviewsProps> = ({ reviews }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (reviews.length === 0) return;
    const timer = setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % reviews.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearTimeout(timer);
  }, [currentIndex, reviews.length]);

  if (!reviews || reviews.length === 0) {
    return null;
  }

  return (
    <section className="bg-brand-secondary py-8 md:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold font-serif text-center text-brand-dark mb-10">What Our Guests Say</h2>
        <div className="relative max-w-3xl mx-auto h-72 md:h-64 overflow-hidden">
          {reviews.map((review, index) => (
            <div
              key={review.id}
              className="absolute w-full h-full transition-all duration-700 ease-in-out"
              style={{ 
                  transform: `translateX(${(index - currentIndex) * 100}%)`,
                  opacity: index === currentIndex ? 1 : 0,
              }}
            >
              <div className="flex flex-col items-center justify-center h-full p-4">
                  {/* The speech bubble for the comment */}
                  <div className="relative w-full bg-white p-6 rounded-xl shadow-lg mb-4">
                      <div className="flex mb-2">
                          {[...Array(5)].map((_, i) => (
                              <StarIcon key={i} className={`w-5 h-5 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`} filled={i < review.rating} />
                          ))}
                      </div>
                      <p className="text-gray-700 italic text-md">"{review.comment}"</p>
                      {/* Tail of the bubble pointing down to the avatar */}
                      <div className="absolute left-8 -bottom-4 w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[15px] border-t-white"></div>
                  </div>

                  {/* Avatar and Name section */}
                  <div className="flex items-center self-start ml-4 mt-2">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-3 flex-shrink-0 ${nameToColor(review.name)}`}>
                          <span className="text-lg font-bold">{getInitials(review.name)}</span>
                      </div>
                      <p className="font-anime text-brand-primary text-lg">{review.name}</p>
                  </div>
              </div>
            </div>
          ))}
        </div>
        {/* Navigation Dots */}
        <div className="flex justify-center mt-6 space-x-2">
            {reviews.map((_, index) => (
                <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-colors duration-300 ${currentIndex === index ? 'bg-brand-primary' : 'bg-gray-300 hover:bg-gray-400'}`}
                    aria-label={`Go to review ${index + 1}`}
                />
            ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;
