import React, { useState, useMemo, useEffect } from 'react';
import { Booking, Room, HotelSettings, IdVerificationType, CabPickup, FoodPreferences } from '../types';
import AvailabilityCalendar from './AvailabilityCalendar';

interface ModifyBookingModalProps {
    booking: Booking;
    rooms: Room[];
    allBookings: Booking[];
    onSave: (updatedBooking: Booking) => void;
    onClose: () => void;
    settings: HotelSettings;
}

const mealOptions = ['None', 'Veg', 'Non-Veg'];
const idVerificationOptions: IdVerificationType[] = ['Aadhar-Card', 'Passport', 'Driving License', 'Voter-Id'];
const cabOptions = ['Sedan (4-seater)', 'SUV (6-seater)', 'Luxury Sedan'];

const calculatePrice = (checkIn: string, checkOut: string, pricePerNight: number, cabPickup?: CabPickup): number => {
    if (!checkIn || !checkOut) return 0;
    const oneDay = 24 * 60 * 60 * 1000;
    const startDate = new Date(checkIn);
    const endDate = new Date(checkOut);
    const diffDays = Math.round(Math.abs((startDate.getTime() - endDate.getTime()) / oneDay));
    const cabCost = cabPickup ? 2500 : 0;
    return (diffDays * pricePerNight) + cabCost;
}

const ModifyBookingModal: React.FC<ModifyBookingModalProps> = ({ booking, rooms, allBookings, onSave, onClose, settings }) => {
    const [editedBooking, setEditedBooking] = useState<Booking>(booking);
    const [error, setError] = useState('');

    const selectedRoom = useMemo(() => rooms.find(r => r.id === editedBooking.roomId) || rooms[0], [editedBooking.roomId, rooms]);
    
    const originalPrice = useMemo(() => calculatePrice(booking.checkInDate, booking.checkOutDate, rooms.find(r => r.id === booking.roomId)?.price || 0, booking.cabPickup), [booking, rooms]);
    const newPrice = useMemo(() => calculatePrice(editedBooking.checkInDate, editedBooking.checkOutDate, selectedRoom.price, editedBooking.cabPickup), [editedBooking, selectedRoom]);

    // Add Escape key listener to close modal
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        setEditedBooking(prev => ({
            ...prev,
            [name]: (type === 'number') ? parseInt(value, 10) : value
        }));
    };
    
    const handleRoomChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newRoomId = e.target.value;
        const newRoom = rooms.find(r => r.id === newRoomId);
        if (newRoom) {
            setEditedBooking(prev => ({
                ...prev,
                roomId: newRoom.id,
                roomName: newRoom.name,
                // Reset guests if new room's max capacity is lower
                numGuests: Math.min(prev.numGuests, newRoom.maxGuests),
            }));
        }
    };

    const handleDateChange = (checkIn: string, checkOut: string) => {
        setEditedBooking(prev => ({ ...prev, checkInDate: checkIn, checkOutDate: checkOut }));
    };

    const handleCabPickupChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type, checked } = e.target as HTMLInputElement;
        if (name === 'addCabPickup') {
            if (checked) {
                setEditedBooking(prev => ({ ...prev, cabPickup: { carType: cabOptions[0], pickupLocation: '', pickupTime: '' } }));
            } else {
                 setEditedBooking(prev => {
                    const { cabPickup, ...rest } = prev;
                    return rest;
                 });
            }
        } else {
             setEditedBooking(prev => ({
                ...prev,
                cabPickup: { ...prev.cabPickup!, [name]: value }
            }));
        }
    };
    
     const handleFoodChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setEditedBooking(prev => ({ ...prev, foodPreferences: {...prev.foodPreferences, [name]: value as 'None' | 'Veg' | 'Non-Veg' }}));
    };


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        
        if (!editedBooking.checkInDate || !editedBooking.checkOutDate) {
            setError('Please select both a check-in and check-out date.');
            return;
        }
        if (new Date(editedBooking.checkInDate) >= new Date(editedBooking.checkOutDate)) {
            setError('Check-out date must be after check-in date.');
            return;
        }
        if (editedBooking.guestAge < 18) {
            setError('Primary guest must be at least 18 years old.');
            return;
        }
        if (editedBooking.cabPickup && (!editedBooking.cabPickup.pickupLocation || !editedBooking.cabPickup.pickupTime)) {
            setError('Please provide all cab pickup details if the option is selected.');
            return;
        }

        onSave(editedBooking);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-md flex flex-col max-h-[90vh]">
                {/* Modal Header */}
                <div className="p-6 border-b relative shrink-0">
                    <h2 className="text-xl font-bold font-serif text-brand-primary">Modify Your Booking</h2>
                    <p className="text-sm text-gray-600 mt-1">Booking Number: <span className="font-mono font-bold">{booking.bookingNumber}</span></p>
                    <button 
                        onClick={onClose} 
                        className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 bg-gray-100 hover:bg-gray-200 rounded-full w-9 h-9 flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 z-10" 
                        aria-label="Close modal"
                    >
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Modal Body (Scrollable) */}
                <div className="p-6 overflow-y-auto">
                    <form id="modify-booking-form" onSubmit={handleSubmit} className="space-y-4">
                        {error && <p className="text-red-500 bg-red-100 p-3 rounded-md text-sm">{error}</p>}
                        
                        <div>
                            <label htmlFor="roomId" className="block text-sm font-medium text-gray-700">Room Type</label>
                            <select id="roomId" name="roomId" value={editedBooking.roomId} onChange={handleRoomChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-white">
                                {rooms.map(room => (
                                    <option key={room.id} value={room.id}>{room.name} - ₹{room.price}/night</option>
                                ))}
                            </select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="checkInDate" className="block text-sm font-medium text-gray-700">Check-in</label>
                                <input type="text" value={editedBooking.checkInDate} readOnly className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-gray-100"/>
                            </div>
                            <div>
                                <label htmlFor="checkOutDate" className="block text-sm font-medium text-gray-700">Check-out</label>
                                <input type="text" value={editedBooking.checkOutDate} readOnly className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-gray-100"/>
                            </div>
                        </div>
                        
                        <AvailabilityCalendar
                            roomId={selectedRoom.id}
                            bookings={allBookings}
                            blockedDates={selectedRoom.blockedDates}
                            onDateChange={handleDateChange}
                            checkInDate={editedBooking.checkInDate}
                            checkOutDate={editedBooking.checkOutDate}
                            currentBookingId={booking.id}
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="guestName" className="block text-sm font-medium text-gray-700">Full Name</label>
                                <input type="text" id="guestName" name="guestName" value={editedBooking.guestName} onChange={handleInputChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3"/>
                            </div>
                            <div>
                                <label htmlFor="numGuests" className="block text-sm font-medium text-gray-700">Guests</label>
                                <input type="number" id="numGuests" name="numGuests" value={editedBooking.numGuests} onChange={handleInputChange} required min="1" max={selectedRoom.maxGuests} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3"/>
                            </div>
                        </div>

                        {/* Meal Preferences */}
                        <div className="pt-4 border-t">
                            <h4 className="text-md font-semibold text-gray-800 mb-2">Meal Preferences</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div>
                                    <label htmlFor="breakfast" className="block text-xs font-medium text-gray-600">Breakfast</label>
                                    <select id="breakfast" name="breakfast" value={editedBooking.foodPreferences.breakfast} onChange={handleFoodChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-white text-sm">
                                        {mealOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="lunch" className="block text-xs font-medium text-gray-600">Lunch</label>
                                    <select id="lunch" name="lunch" value={editedBooking.foodPreferences.lunch} onChange={handleFoodChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-white text-sm">
                                        {mealOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="dinner" className="block text-xs font-medium text-gray-600">Dinner</label>
                                    <select id="dinner" name="dinner" value={editedBooking.foodPreferences.dinner} onChange={handleFoodChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-white text-sm">
                                        {mealOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                    </select>
                                </div>
                            </div>
                        </div>
                        
                        {/* Cab Pickup */}
                        <div className="pt-4 border-t">
                            <div className="flex items-center">
                                <input type="checkbox" id="addCabPickup" name="addCabPickup" checked={!!editedBooking.cabPickup} onChange={handleCabPickupChange} className="h-4 w-4 text-brand-primary border-gray-300 rounded"/>
                                <label htmlFor="addCabPickup" className="ml-2 block text-sm font-medium text-gray-800">Need Hotel Cab Pickup?</label>
                            </div>
                            {editedBooking.cabPickup && (
                                <div className="mt-4 p-4 border rounded-lg space-y-4 bg-brand-secondary/30">
                                    <div>
                                        <label htmlFor="carType" className="block text-xs font-medium text-gray-600">Car Type</label>
                                        <select id="carType" name="carType" value={editedBooking.cabPickup.carType} onChange={handleCabPickupChange} className="mt-1 block w-full border border-gray-300 rounded-md text-sm">
                                            {cabOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                        </select>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label htmlFor="pickupLocation" className="block text-xs font-medium text-gray-600">Pickup Location</label>
                                            <input type="text" id="pickupLocation" name="pickupLocation" value={editedBooking.cabPickup.pickupLocation} onChange={handleCabPickupChange} required className="mt-1 block w-full border border-gray-300 rounded-md text-sm"/>
                                        </div>
                                        <div>
                                            <label htmlFor="pickupTime" className="block text-xs font-medium text-gray-600">Pickup Time</label>
                                            <input type="time" id="pickupTime" name="pickupTime" value={editedBooking.cabPickup.pickupTime} onChange={handleCabPickupChange} required className="mt-1 block w-full border border-gray-300 rounded-md text-sm"/>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                        
                        {/* Price Summary */}
                        <div className="pt-4 border-t">
                            <h4 className="text-md font-semibold text-gray-800 mb-2">Price Summary</h4>
                            <div className="bg-gray-50 p-4 rounded-lg space-y-2 text-sm">
                                <div className="flex justify-between"><span>Original Price:</span> <span>₹{originalPrice.toLocaleString()}</span></div>
                                <div className="flex justify-between font-bold text-brand-primary"><span>New Price:</span> <span>₹{newPrice.toLocaleString()}</span></div>
                                <div className={`flex justify-between font-bold ${newPrice > originalPrice ? 'text-red-600' : 'text-green-600'}`}>
                                    <span>Difference:</span> 
                                    <span>{newPrice >= originalPrice ? '+' : '-'}₹{Math.abs(newPrice - originalPrice).toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>

                {/* Modal Footer */}
                <div className="p-6 border-t bg-gray-50 shrink-0">
                    <div className="flex justify-end space-x-4">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel</button>
                        <button type="submit" form="modify-booking-form" className="px-6 py-2 bg-brand-primary text-white rounded-md hover:bg-brand-dark font-bold">Save Changes</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModifyBookingModal;