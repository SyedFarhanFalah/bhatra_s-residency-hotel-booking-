import React, { useState, useRef, useEffect } from 'react';
import { Room, Booking, FoodPreferences, HotelSettings, IdVerificationType, CabPickup } from '../types';
import AvailabilityCalendar from './AvailabilityCalendar';

interface BookingFormProps {
  room: Room;
  bookings: Booking[];
  onBook: (bookingDetails: Omit<Booking, 'id' | 'bookingNumber'>) => Booking;
  onShowQr: (booking: Booking) => void;
  settings: HotelSettings;
}

const allBedTypes = ['Single', 'Queen', 'King', 'Twin', 'Queen + Sofa', 'King + Twin', 'King + Twin + Sofa'];
const mealOptions = ['None', 'Veg', 'Non-Veg'];
const idVerificationOptions: IdVerificationType[] = ['Aadhar-Card', 'Passport', 'Driving License', 'Voter-Id'];
const cabOptions = ['Sedan (4-seater)', 'SUV (6-seater)', 'Luxury Sedan'];


const BookingForm: React.FC<BookingFormProps> = ({ room, bookings, onBook, onShowQr, settings }) => {
  const [formData, setFormData] = useState({
    guestName: '',
    guestAge: 18,
    guestEmail: '',
    whatsAppNumber: '',
    idVerificationType: 'Aadhar-Card' as IdVerificationType,
    checkInDate: '',
    checkOutDate: '',
    numRooms: 1,
    numGuests: 1,
    bedPreference: room.bedType,
  });
  
  const [foodPreferences, setFoodPreferences] = useState<FoodPreferences>({
      breakfast: 'None',
      lunch: 'None',
      dinner: 'None',
  });
  
  const [addCabPickup, setAddCabPickup] = useState(false);
  const [cabDetails, setCabDetails] = useState<CabPickup>({
      carType: cabOptions[0],
      pickupLocation: '',
      pickupTime: '',
  });

  const [error, setError] = useState('');
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) {
        setIsCalendarOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'guestAge' || name === 'numRooms' || name === 'numGuests') {
        const numValue = parseInt(value, 10);
        // Prevent NaN from being set in state if input is cleared
        setFormData(prev => ({ ...prev, [name]: isNaN(numValue) ? prev[name as keyof typeof prev] : numValue }));
    } else {
        setFormData(prev => ({ ...prev, [name]: value }));
    }
  };
  
  const handleFoodChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFoodPreferences(prev => ({ ...prev, [name]: value as 'None' | 'Veg' | 'Non-Veg' }));
  };

  const handleCabChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setCabDetails(prev => ({ ...prev, [name]: value }));
  };
  
  const handleDateChange = (checkIn: string, checkOut: string) => {
    setFormData(prev => ({ ...prev, checkInDate: checkIn, checkOutDate: checkOut }));
    // Close calendar once a date range is selected
    if (checkIn && checkOut) {
      setIsCalendarOpen(false);
    }
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.checkInDate || !formData.checkOutDate) {
        setError('Please select a check-in and check-out date from the calendar.');
        return;
    }
    if (new Date(formData.checkInDate) >= new Date(formData.checkOutDate)) {
        setError('Check-out date must be after check-in date.');
        return;
    }
     if (formData.guestAge < 18) {
        setError('Primary guest must be at least 18 years old.');
        return;
    }
    setError('');

    const bookingDetails: Omit<Booking, 'id' | 'bookingNumber'> = {
      ...formData,
      roomId: room.id,
      roomName: room.name,
      foodPreferences,
    };
    
    if (addCabPickup) {
        if (!cabDetails.pickupLocation || !cabDetails.pickupTime) {
            setError('Please provide all cab pickup details if the option is selected.');
            return;
        }
        bookingDetails.cabPickup = cabDetails;
    }
    
    const newBooking = onBook(bookingDetails);
    onShowQr(newBooking);
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg border border-gray-200">
      <h3 className="text-2xl font-bold font-serif text-brand-dark mb-4">Book Your Stay</h3>
      <p className="text-3xl font-bold text-brand-primary mb-6">
        ₹{room.price.toLocaleString()}<span className="text-lg font-normal text-gray-500">/night</span>
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <p className="text-red-500 bg-red-100 p-3 rounded-md text-sm" aria-live="polite">{error}</p>}
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="guestName" className="block text-sm font-medium text-gray-700">Full Name</label>
            <input type="text" id="guestName" name="guestName" value={formData.guestName} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3"/>
          </div>
          <div>
            <label htmlFor="guestAge" className="block text-sm font-medium text-gray-700">Age of Primary Guest</label>
            <input type="number" id="guestAge" name="guestAge" value={formData.guestAge} onChange={handleChange} required min="18" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3"/>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                 <label htmlFor="idVerificationType" className="block text-sm font-medium text-gray-700">ID for Check-in</label>
                 <select id="idVerificationType" name="idVerificationType" value={formData.idVerificationType} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-white">
                    {idVerificationOptions.map(type => (
                        <option key={type} value={type}>{type}</option>
                    ))}
                </select>
            </div>
            <div>
                <label htmlFor="guestEmail" className="block text-sm font-medium text-gray-700">Email Address</label>
                <input type="email" id="guestEmail" name="guestEmail" value={formData.guestEmail} onChange={handleChange} required placeholder="For booking confirmation" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3"/>
            </div>
        </div>

        <div>
            <label htmlFor="whatsAppNumber" className="block text-sm font-medium text-gray-700">WhatsApp Number</label>
            <input type="tel" id="whatsAppNumber" name="whatsAppNumber" value={formData.whatsAppNumber} onChange={handleChange} required placeholder="e.g. 919876543210" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3"/>
        </div>

        {/* Date Picker */}
        <div ref={calendarRef} className="relative">
            <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label htmlFor="checkInDate" className="block text-sm font-medium text-gray-700">Check-in Date</label>
                    <input
                        type="text"
                        id="checkInDate"
                        name="checkInDate"
                        value={formData.checkInDate || 'mm/dd/yyyy'}
                        onFocus={() => setIsCalendarOpen(true)}
                        readOnly
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 cursor-pointer bg-white"
                    />
                </div>
                <div>
                    <label htmlFor="checkOutDate" className="block text-sm font-medium text-gray-700">Check-out Date</label>
                    <input
                        type="text"
                        id="checkOutDate"
                        name="checkOutDate"
                        value={formData.checkOutDate || 'mm/dd/yyyy'}
                        onFocus={() => setIsCalendarOpen(true)}
                        readOnly
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 cursor-pointer bg-white"
                    />
                </div>
            </div>
             {isCalendarOpen && (
                <div className="absolute top-full left-0 z-30 mt-2 w-full bg-white shadow-lg border rounded-lg">
                    <AvailabilityCalendar
                        roomId={room.id}
                        bookings={bookings}
                        blockedDates={room.blockedDates}
                        onDateChange={handleDateChange}
                        checkInDate={formData.checkInDate}
                        checkOutDate={formData.checkOutDate}
                    />
                </div>
            )}
        </div>
        <p className="text-xs text-center text-gray-500">Check-in from {settings.checkInTime}, Check-out by {settings.checkOutTime}.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label htmlFor="numGuests" className="block text-sm font-medium text-gray-700">Guests</label>
                <input type="number" id="numGuests" name="numGuests" value={formData.numGuests} onChange={handleChange} required min="1" max={room.maxGuests} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3"/>
            </div>
            <div>
                <label htmlFor="numRooms" className="block text-sm font-medium text-gray-700">Rooms</label>
                <input type="number" id="numRooms" name="numRooms" value={formData.numRooms} onChange={handleChange} required min="1" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3"/>
            </div>
        </div>
         <div>
            <label htmlFor="bedPreference" className="block text-sm font-medium text-gray-700">Bed Preference</label>
            <select id="bedPreference" name="bedPreference" value={formData.bedPreference} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-white">
                {allBedTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                ))}
            </select>
        </div>

        {/* Meal Preferences */}
        <div className="pt-4 border-t">
             <h4 className="text-md font-semibold text-gray-800 mb-2">Meal Preferences (Optional)</h4>
             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                    <label htmlFor="breakfast" className="block text-xs font-medium text-gray-600">Breakfast</label>
                    <select id="breakfast" name="breakfast" value={foodPreferences.breakfast} onChange={handleFoodChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-white text-sm">
                        {mealOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="lunch" className="block text-xs font-medium text-gray-600">Lunch</label>
                    <select id="lunch" name="lunch" value={foodPreferences.lunch} onChange={handleFoodChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-white text-sm">
                        {mealOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                </div>
                 <div>
                    <label htmlFor="dinner" className="block text-xs font-medium text-gray-600">Dinner</label>
                    <select id="dinner" name="dinner" value={foodPreferences.dinner} onChange={handleFoodChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-white text-sm">
                        {mealOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                </div>
             </div>
        </div>
        
        {/* Cab Pickup */}
        <div className="pt-4 border-t">
            <div className="flex items-center">
                <input
                    type="checkbox"
                    id="addCabPickup"
                    checked={addCabPickup}
                    onChange={(e) => setAddCabPickup(e.target.checked)}
                    className="h-4 w-4 text-brand-primary border-gray-300 rounded focus:ring-brand-primary"
                />
                <label htmlFor="addCabPickup" className="ml-2 block text-sm font-medium text-gray-800">
                    Add Hotel Cab Pickup?
                    <span className="text-xs text-gray-500 block">Flat ₹2500 for pickups within 100km.</span>
                </label>
            </div>
            {addCabPickup && (
                <div className="mt-4 p-4 border border-brand-accent/50 rounded-lg space-y-4 bg-brand-secondary/30 animate-fadeIn">
                    <h4 className="text-md font-semibold text-gray-800">Pickup Details</h4>
                     <div>
                        <label htmlFor="carType" className="block text-xs font-medium text-gray-600">Car Type</label>
                        <select id="carType" name="carType" value={cabDetails.carType} onChange={handleCabChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-white text-sm">
                            {cabOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                        </select>
                    </div>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                         <div>
                            <label htmlFor="pickupLocation" className="block text-xs font-medium text-gray-600">Pickup Location</label>
                            <input type="text" id="pickupLocation" name="pickupLocation" value={cabDetails.pickupLocation} onChange={handleCabChange} placeholder="e.g., Ooty Bus Stand" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 text-sm"/>
                        </div>
                        <div>
                            <label htmlFor="pickupTime" className="block text-xs font-medium text-gray-600">Pickup Time</label>
                            <input type="time" id="pickupTime" name="pickupTime" value={cabDetails.pickupTime} onChange={handleCabChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 text-sm"/>
                        </div>
                    </div>
                </div>
            )}
        </div>


        <button type="submit" className="w-full bg-brand-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-brand-accent hover:text-brand-dark transition-colors duration-300">
          Initiate Booking via Discord
        </button>
      </form>
    </div>
  );
};

export default BookingForm;