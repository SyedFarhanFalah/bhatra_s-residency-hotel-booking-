import React, { useState } from 'react';
import { Booking, HotelSettings, Room } from '../types';
import ModifyBookingModal from '../components/ModifyBookingModal';

const ConfirmationModal: React.FC<{
    onConfirm: () => void;
    onCancel: () => void;
    isProcessing: boolean;
    title: string;
    message: string;
}> = ({ onConfirm, onCancel, isProcessing, title, message }) => (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-2xl p-6 md:p-8 max-w-sm w-full text-center relative animate-fadeIn">
            <h2 className="text-xl font-bold text-brand-dark mb-4">{title}</h2>
            <p className="text-gray-600 mb-6">{message}</p>
            <div className="flex justify-center space-x-4">
                <button
                    onClick={onCancel}
                    disabled={isProcessing}
                    className="px-6 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 disabled:opacity-50"
                >
                    Go Back
                </button>
                <button
                    onClick={onConfirm}
                    disabled={isProcessing}
                    className="px-6 py-2 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors duration-300 disabled:bg-red-400 disabled:cursor-not-allowed"
                >
                    {isProcessing ? 'Cancelling...' : 'Confirm'}
                </button>
            </div>
        </div>
    </div>
);

// Fix: Define the BookingStatusPageProps interface to provide types for the component's props.
interface BookingStatusPageProps {
    rooms: Room[];
    bookings: Booking[];
    onDeleteBooking: (bookingId: string) => Promise<void>;
    onUpdateBooking: (updatedBooking: Booking) => void;
    settings: HotelSettings;
}

const BookingStatusPage: React.FC<BookingStatusPageProps> = ({ rooms, bookings, onDeleteBooking, onUpdateBooking, settings }) => {
    const [bookingNumberInput, setBookingNumberInput] = useState('');
    const [foundBooking, setFoundBooking] = useState<Booking | null>(null);
    const [message, setMessage] = useState('');
    const [isModifyModalOpen, setIsModifyModalOpen] = useState(false);
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
    const [isCancelling, setIsCancelling] = useState(false);

    const handleCheckStatus = () => {
        setMessage('');
        const booking = bookings.find(b => b.bookingNumber.toLowerCase() === bookingNumberInput.toLowerCase().trim());
        if (booking) {
            setFoundBooking(booking);
        } else {
            setFoundBooking(null);
            setMessage('Booking number not found. Please check the number and try again.');
        }
    };
    
    const handleInitiateCancel = () => {
        if (foundBooking) {
            setIsConfirmModalOpen(true);
        }
    };

    const handleConfirmCancellation = async () => {
        if (foundBooking) {
            setIsCancelling(true);
            setMessage('');
            try {
                const bookingNum = foundBooking.bookingNumber;
                await onDeleteBooking(foundBooking.id);
                setFoundBooking(null);
                setBookingNumberInput('');
                setMessage(`Your booking #${bookingNum} has been successfully cancelled.`);
            } catch (error) {
                console.error("Failed to cancel booking:", error);
                setMessage('There was an error cancelling your booking. Please try again.');
            } finally {
                setIsCancelling(false);
                setIsConfirmModalOpen(false);
            }
        }
    };
    
    const handleSaveModification = (updatedBooking: Booking) => {
        onUpdateBooking(updatedBooking);
        setFoundBooking(updatedBooking); // Update the view with the new data
        setIsModifyModalOpen(false);
        setMessage('Your booking has been successfully updated!');
    };


    return (
        <div className="animate-fadeIn">
            <div className="bg-brand-primary">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold font-serif text-brand-accent">Booking Status</h1>
                    <p className="text-brand-secondary mt-2 text-lg">Check the status of your reservation or modify/cancel your booking.</p>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
                <div className="max-w-2xl mx-auto text-center bg-white p-8 rounded-lg shadow-lg animate-slideInUp">
                    <h2 className="text-3xl font-bold font-serif text-center text-brand-dark mb-6">Find Your Reservation</h2>
                    <div className="flex flex-col sm:flex-row gap-2 justify-center">
                        <input
                            type="text"
                            value={bookingNumberInput}
                            onChange={(e) => setBookingNumberInput(e.target.value)}
                            placeholder="Enter your booking number (e.g., BR-123...)"
                            className="w-full sm:w-80 border border-gray-300 rounded-md shadow-sm py-3 px-4"
                        />
                        <button onClick={handleCheckStatus} className="bg-brand-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-brand-accent hover:text-brand-dark transition-colors duration-300">
                            Check Status
                        </button>
                    </div>

                    {message && <p className={`mt-4 text-sm ${message.includes('successfully') ? 'text-green-600' : 'text-red-600'}`} aria-live="polite">{message}</p>}
                    
                    {foundBooking && (
                        <div className="mt-8 p-6 border rounded-lg shadow-md text-left animate-fadeIn bg-gray-50">
                            <h3 className="text-xl font-bold text-brand-primary">Booking Found!</h3>
                            <p><strong>Booking #:</strong> {foundBooking.bookingNumber}</p>
                            <p><strong>Guest:</strong> {foundBooking.guestName}</p>
                            <p><strong>Room:</strong> {foundBooking.roomName}</p>
                            <p><strong>Check-in:</strong> {foundBooking.checkInDate} (from {settings.checkInTime})</p>
                            <p><strong>Check-out:</strong> {foundBooking.checkOutDate} (by {settings.checkOutTime})</p>
                            <div className="mt-4 flex space-x-4">
                               <button onClick={() => setIsModifyModalOpen(true)} className="bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                                  Modify Booking
                               </button>
                               <button 
                                  onClick={handleInitiateCancel} 
                                  className="bg-red-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700 transition-colors duration-300"
                                >
                                  Cancel Booking
                               </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            
            {isModifyModalOpen && foundBooking && (
                <ModifyBookingModal 
                    booking={foundBooking}
                    rooms={rooms}
                    allBookings={bookings}
                    onSave={handleSaveModification}
                    onClose={() => setIsModifyModalOpen(false)}
                    settings={settings}
                />
            )}

            {isConfirmModalOpen && (
                <ConfirmationModal
                    title="Confirm Cancellation"
                    message="Are you sure you want to cancel this booking? This action cannot be undone."
                    isProcessing={isCancelling}
                    onConfirm={handleConfirmCancellation}
                    onCancel={() => setIsConfirmModalOpen(false)}
                />
            )}
        </div>
    );
};

export default BookingStatusPage;