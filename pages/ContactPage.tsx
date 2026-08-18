import React, { useState, useEffect } from 'react';
import { HotelSettings, ForeignGuest } from '../types';

interface ContactPageProps {
  settings: HotelSettings;
}

const ForeignGuestsBanner: React.FC<{ guests: ForeignGuest[] }> = ({ guests }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    if (!guests || guests.length === 0) return;

    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % guests.length);
        setIsFading(false);
      }, 500); // Fade out duration
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval);
  }, [guests]);

  if (!guests || guests.length === 0) {
    return null;
  }

  const currentGuest = guests[currentIndex];

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg animate-slideInUp">
      <h2 className="text-3xl font-bold font-serif text-brand-dark mb-6">A World of Guests</h2>
      <div className="relative h-20 overflow-hidden">
        <div className={`absolute inset-0 flex flex-col justify-center items-center text-center transition-opacity duration-500 ease-in-out ${isFading ? 'opacity-0' : 'opacity-100'}`}>
          <p className="text-2xl font-semibold text-brand-primary">{currentGuest.name}</p>
          <p className="text-lg text-gray-600">{currentGuest.country}</p>
        </div>
      </div>
    </div>
  );
};

const ContactPage: React.FC<ContactPageProps> = ({ settings }) => {
  return (
    <div className="animate-fadeIn">
      <div className="bg-brand-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center">
            <h1 className="text-4xl md:text-5xl font-bold font-serif text-brand-accent">Contact Us</h1>
            <p className="text-brand-secondary mt-2 text-lg">We're here to help. Get in touch with us for any inquiries.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left Column */}
          <div className="flex flex-col gap-8">
            {/* Contact Details */}
            <div className="bg-white p-8 rounded-lg shadow-lg animate-slideInUp">
              <h2 className="text-3xl font-bold font-serif text-brand-dark mb-6">Get in Touch</h2>
              <div className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-bold text-brand-primary">Address</h3>
                  <p>{settings.landmark}</p>
                </div>
                <div>
                  <h3 className="font-bold text-brand-primary">Phone</h3>
                  <a href={`tel:${settings.contactPhone}`} className="hover:text-brand-accent">{settings.contactPhone}</a>
                </div>
                <div>
                  <h3 className="font-bold text-brand-primary">Email</h3>
                  <a href={`mailto:${settings.contactEmail}`} className="hover:text-brand-accent">{settings.contactEmail}</a>
                </div>
                {settings.discordInviteLink && (
                  <div>
                    <h3 className="font-bold text-brand-primary">Discord Support</h3>
                    <a href={settings.discordInviteLink} target="_blank" rel="noopener noreferrer" className="hover:text-brand-accent">Join our server for help</a>
                  </div>
                )}
                <div>
                  <h3 className="font-bold text-brand-primary">Check-in / Check-out Times</h3>
                  <p><strong>Check-in:</strong> From {settings.checkInTime}</p>
                  <p><strong>Check-out:</strong> By {settings.checkOutTime}</p>
                </div>
              </div>
            </div>

            {/* Foreign Guests Banner */}
            <ForeignGuestsBanner guests={settings.foreignGuests || []} />
          </div>

          {/* Certificate */}
          <div className="rounded-lg shadow-lg overflow-hidden animate-slideInUp" style={{ animationDelay: '200ms' }}>
             {settings.businessCertificateUrl ? (
                <img
                    src={settings.businessCertificateUrl}
                    alt="Business Certificate"
                    className="w-full h-auto object-contain p-4 bg-gray-100"
                />
             ) : (
                <div className="w-full h-[450px] bg-gray-200 flex items-center justify-center">
                    <p className="text-gray-500">Certificate not available.</p>
                </div>
             )}
          </div>
        </div>
      </div>

      {/* Meet Our Team Section */}
      {settings.staff && settings.staff.length > 0 && (
         <div className="bg-brand-secondary py-8 md:py-10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-bold font-serif text-center text-brand-dark mb-10">Meet Our Team</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
                    {settings.staff.map(member => (
                        <div key={member.id} className="text-center bg-white p-6 rounded-lg shadow-lg animate-slideInUp">
                            <img src={member.imageUrl} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" loading="lazy"/>
                            <h3 className="text-xl font-bold font-serif text-brand-primary">{member.name}</h3>
                            <p className="text-gray-600">{member.role}</p>
                        </div>
                    ))}
                </div>
            </div>
         </div>
      )}
    </div>
  );
};

export default ContactPage;