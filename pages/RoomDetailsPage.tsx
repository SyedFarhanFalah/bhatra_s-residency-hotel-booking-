import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Room, Booking, HotelSettings } from '../types';
import BookingForm from '../components/BookingForm';
import QRCodeModal from '../components/QRCodeModal';
import { BedIcon, UserGroupIcon, ServiceIcon, ClockIcon } from '../components/IconComponents';

interface RoomDetailsPageProps {
  rooms: Room[];
  bookings: Booking[];
  onBook: (bookingDetails: Omit<Booking, 'id' | 'bookingNumber'>) => Booking;
  settings: HotelSettings;
}

const RoomDetailsPage: React.FC<RoomDetailsPageProps> = ({ rooms, bookings, onBook, settings }) => {
  const { id } = useParams<{ id: string }>();
  const room = rooms.find(r => r.id === id);

  const [showQrModal, setShowQrModal] = useState(false);
  const [currentBooking, setCurrentBooking] = useState<Booking | null>(null);
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  
  if (!room) {
    return <div className="text-center py-20">Room not found.</div>;
  }
  
  const sendBookingConfirmationEmail = (booking: Booking, settings: HotelSettings) => {
    if (!booking.guestEmail) {
        console.log("No email provided, skipping confirmation email.");
        return;
    }

    const bookingStatusUrl = `${window.location.origin}${window.location.pathname.split('#')[0]}#/booking-status`;

    const subject = `Your Booking Confirmation at ${settings.hotelName}! Booking #${booking.bookingNumber}`;

    let body = `
Dear ${booking.guestName},

Thank you for choosing ${settings.hotelName}! Your booking has been initiated.

Here are your booking details:
- Booking Number: ${booking.bookingNumber}
- Room: ${booking.roomName}
- Check-in Date: ${booking.checkInDate} (from ${settings.checkInTime})
- Check-out Date: ${booking.checkOutDate} (by ${settings.checkOutTime})
- Number of Guests: ${booking.numGuests}
    `.trim();
    
    if (booking.cabPickup) {
        body += `

Cab Pickup Details:
- Car Type: ${booking.cabPickup.carType}
- Pickup Location: ${booking.cabPickup.pickupLocation}
- Pickup Time: ${booking.cabPickup.pickupTime}
- Note: An additional charge of ₹2500 will apply.
        `.trim();
    }

    body += `

You can view or manage your booking here:
${bookingStatusUrl}

Please complete the confirmation via Discord. We look forward to welcoming you!

Sincerely,
The team at ${settings.hotelName}
    `.trim();

    // In a pure front-end app, we use a mailto: link to open the user's default email client.
    const mailtoLink = `mailto:${booking.guestEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`;
    
    // Open the email client in a new tab.
    window.open(mailtoLink, '_blank');
  };

  const handleShowQr = (booking: Booking) => {
      setCurrentBooking(booking);
      
      const discordLink = settings.discordInviteLink || 'https://discord.com';
      
      const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=256x256&data=${encodeURIComponent(discordLink)}`;

      setQrCodeUrl(qrApiUrl);
      setShowQrModal(true);
      
      // Send the confirmation email
      sendBookingConfirmationEmail(booking, settings);
  };
  
  const generateBookingDetailsText = (booking: Booking | null): string => {
      if (!booking) return '';
      
      let message = `Hello ${settings.hotelName}, I would like to confirm my booking.\n\n` +
          `Booking Number: ${booking.bookingNumber}\n` +
          `Name: ${booking.guestName}\n` +
          `Room: ${booking.roomName}\n` +
          `Check-in: ${booking.checkInDate} (from ${settings.checkInTime})\n` +
          `Check-out: ${booking.checkOutDate} (by ${settings.checkOutTime})\n` +
          `ID for Check-in: ${booking.idVerificationType}\n` +
          `Guests: ${booking.numGuests}`;

      if (booking.cabPickup) {
          message += `\n\nCab Pickup Requested:\n` +
                     `Car Type: ${booking.cabPickup.carType}\n` +
                     `Pickup From: ${booking.cabPickup.pickupLocation}\n` +
                     `Pickup Time: ${booking.cabPickup.pickupTime}`;
      }
      return message;
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {/* Left side: Images and Details */}
        <div className="lg:col-span-2">
            <h1 className="text-3xl md:text-4xl font-bold font-serif text-brand-primary mb-2">{room.name}</h1>
            <p className="text-lg text-gray-600 mb-6">{room.type}</p>
            
            {/* Image Gallery */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {room.images.map((img, index) => (
                    <div key={index} className={index === 0 ? 'sm:col-span-2' : ''}>
                        <img src={img} alt={`${room.name} view ${index + 1}`} className="w-full h-auto object-cover rounded-lg shadow-md" loading={index === 0 ? 'eager' : 'lazy'} />
                    </div>
                ))}
            </div>

            {/* Room Info Icons */}
            <div className="flex items-center text-gray-700 mb-6 space-x-6 border-t border-b py-4">
                <div className="flex items-center text-lg">
                    <UserGroupIcon className="h-6 w-6 mr-3 text-brand-primary" />
                    <span>Up to {room.maxGuests} Guests</span>
                </div>
                <div className="flex items-center text-lg">
                    <BedIcon className="h-6 w-6 mr-3 text-brand-primary" />
                    <span>{room.bedType}</span>
                </div>
            </div>

            {/* Description */}
            <div className="mb-8">
                <h2 className="text-2xl font-bold font-serif text-brand-dark mb-3">About this room</h2>
                <p className="text-gray-700 leading-relaxed">{room.description}</p>
            </div>

             {/* Services & Policies */}
            <div className="mb-8 bg-brand-secondary p-6 rounded-lg">
                <h2 className="text-2xl font-bold font-serif text-brand-dark mb-4">Services & Policies</h2>
                <ul className="space-y-3 text-gray-800">
                    <li className="flex items-center">
                        <ServiceIcon className="w-6 h-6 mr-3 text-brand-primary" />
                        <span>Breakfast, Lunch & Dinner Served in Room</span>
                    </li>
                    <li className="flex items-center">
                        <ServiceIcon className="w-6 h-6 mr-3 text-brand-primary" />
                        <span>24/7 Room Service Available</span>
                    </li>
                     <li className="flex items-center">
                        <ServiceIcon className="w-6 h-6 mr-3 text-brand-primary" />
                        <span>Tea Service delivered within 10 minutes</span>
                    </li>
                    <li className="flex items-center pt-2 border-t border-brand-primary/20">
                        <ClockIcon className="w-6 h-6 mr-3 text-brand-primary" />
                        <span><strong>Check-in:</strong> After {settings.checkInTime}</span>
                    </li>
                     <li className="flex items-center">
                        <ClockIcon className="w-6 h-6 mr-3 text-brand-primary" />
                        <span><strong>Check-out:</strong> Before {settings.checkOutTime}</span>
                    </li>
                </ul>
            </div>


            {/* Amenities */}
            <div>
                <h2 className="text-2xl font-bold font-serif text-brand-dark mb-4">Amenities</h2>
                <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2 text-gray-700">
                    {room.amenities.map((amenity, index) => (
                        <li key={index} className="flex items-center">
                             <svg className="w-5 h-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                            {amenity}
                        </li>
                    ))}
                </ul>
            </div>
        </div>

        {/* Right side: Booking Form */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-lg">
            <BookingForm room={room} bookings={bookings} onBook={onBook} onShowQr={handleShowQr} settings={settings} />
          </div>
        </div>
      </div>
      {showQrModal && currentBooking && (
        <QRCodeModal 
            bookingNumber={currentBooking.bookingNumber}
            guestEmail={currentBooking.guestEmail}
            qrCodeImage={qrCodeUrl}
            bookingDetailsText={generateBookingDetailsText(currentBooking)}
            onClose={() => setShowQrModal(false)}
        />
      )}
    </div>
  );
};

export default RoomDetailsPage;