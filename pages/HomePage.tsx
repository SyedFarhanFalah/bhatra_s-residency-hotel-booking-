import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Room, Booking, HotelSettings } from '../types';
import RoomCard from '../components/RoomCard';
import CustomerReviews from '../components/CustomerReviews';
import GallerySlider from '../components/GallerySlider';
import { CUSTOMER_REVIEWS } from '../reviews';
import { OfferIcon } from '../components/IconComponents';

interface HomePageProps {
  rooms: Room[];
  bookings: Booking[];
  settings: HotelSettings;
}

const Slideshow: React.FC<{ banners: string[], hotelName: string }> = ({ banners, hotelName }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (banners.length === 0) return;
        const timer = setTimeout(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
        }, 5000);
        return () => clearTimeout(timer);
    }, [currentIndex, banners.length]);

    if (!banners || banners.length === 0) {
        return <div className="h-64 md:h-96 bg-brand-dark" />;
    }

    return (
        <div className="relative h-64 md:h-96 bg-gray-900 overflow-hidden">
            {banners.map((banner, index) => (
                <img
                    key={index}
                    src={banner}
                    alt={`Promotional Banner ${index + 1}`}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
                    loading={index === 0 ? 'eager' : 'lazy'}
                />
            ))}
            <div className="absolute inset-0 bg-black bg-opacity-30" /> {/* Overlay for better text contrast */}
            <div className="absolute inset-0 flex items-center justify-center p-4">
                <div className="bg-black/40 backdrop-blur-sm rounded-lg p-6 text-center text-white animate-fadeIn">
                    <h1 className="text-3xl md:text-5xl font-bold font-anime text-brand-accent leading-tight">Welcome to {hotelName}</h1>
                    <p className="mt-4 text-base md:text-lg max-w-2xl mx-auto">Your perfect getaway with exclusive in-room dining and 24/7 service.</p>
                </div>
            </div>
        </div>
    );
};

const HomePage: React.FC<HomePageProps> = ({ rooms, bookings, settings }) => {
    
    const popularRooms = useMemo(() => {
        if (bookings.length === 0) {
            return rooms.slice(0, 4);
        }
        const roomCounts = bookings.reduce((acc, booking) => {
            acc[booking.roomId] = (acc[booking.roomId] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        const sortedRoomIds = Object.keys(roomCounts).sort((a, b) => roomCounts[b] - roomCounts[a]);
        
        const popular = sortedRoomIds
            .map(id => rooms.find(room => room.id === id))
            .filter((room): room is Room => room !== undefined);

        // Ensure we always have 4 rooms to show, filling with others if needed
        const remainingRooms = rooms.filter(room => !popular.find(p => p.id === room.id));
        
        return [...popular, ...remainingRooms].slice(0, 4);

    }, [bookings, rooms]);

    const roomTypes = useMemo(() => {
        const types = rooms.reduce((acc, room) => {
            if (!acc[room.type]) {
                acc[room.type] = room.images[0];
            }
            return acc;
        }, {} as Record<string, string>);
        return Object.entries(types);
    }, [rooms]);
    
    return (
        <div className="animate-fadeIn">
            <Slideshow banners={settings.promoBanners} hotelName={settings.hotelName} />
            
            {/* Current Offer Section */}
            {settings.currentOffer?.title && (
                 <section className="bg-brand-secondary py-8">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center animate-slideInUp">
                        <div className="flex justify-center items-center gap-4 mb-4">
                            <OfferIcon className="w-10 h-10 text-brand-primary"/>
                            <h2 className="text-3xl md:text-4xl font-bold font-serif text-brand-dark">{settings.currentOffer.title}</h2>
                        </div>
                        <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-6">{settings.currentOffer.description}</p>
                        <Link to="/rooms" className="inline-block bg-brand-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-brand-accent hover:text-brand-dark transition-colors duration-300">
                            Book Now
                        </Link>
                    </div>
                </section>
            )}

            {/* Most Popular Rooms */}
            <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
                <h2 className="text-3xl md:text-4xl font-bold font-serif text-center text-brand-dark mb-10">Most Popular Rooms</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {popularRooms.map(room => (
                        <div key={room.id} className="animate-slideInUp">
                            <RoomCard room={room} />
                        </div>
                    ))}
                </div>
            </section>
            
            {/* Room Types Section */}
            <section className="bg-white py-8 md:py-10">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                     <h2 className="text-3xl md:text-4xl font-bold font-serif text-center text-brand-dark mb-10">Explore Our Room Types</h2>
                     <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 text-center">
                        {roomTypes.map(([type, imageUrl]) => (
                            <Link to="/rooms" key={type} className="relative rounded-lg overflow-hidden group shadow-lg">
                                <img src={imageUrl} alt={type} className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"/>
                                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                                    <h3 className="text-2xl font-bold font-serif text-white">{type}</h3>
                                </div>
                            </Link>
                        ))}
                     </div>
                </div>
            </section>
            
            {/* Gallery Section */}
            <section className="py-8 md:py-10">
                 <h2 className="text-3xl md:text-4xl font-bold font-serif text-center text-brand-dark mb-10">Hotel Gallery</h2>
                 <GallerySlider images={settings.galleryImages} />
            </section>

             {/* Customer Reviews Section */}
            <CustomerReviews reviews={CUSTOMER_REVIEWS} />
        </div>
    );
};

export default HomePage;