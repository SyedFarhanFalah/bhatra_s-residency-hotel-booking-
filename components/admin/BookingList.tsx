

import React from 'react';
import { Booking } from '../../types';

interface BookingListProps {
  bookings: Booking[];
  onDeleteBooking: (bookingId: string) => void;
}

const BookingList: React.FC<BookingListProps> = ({ bookings, onDeleteBooking }) => {

  const handleDelete = (bookingId: string) => {
    if (window.confirm('Are you sure you want to delete this booking permanently?')) {
      onDeleteBooking(bookingId);
    }
  };
  
  const sortedBookings = [...bookings].sort((a, b) => b.bookingNumber.localeCompare(a.bookingNumber));

  return (
    <div>
      <h2 className="text-3xl font-bold text-brand-dark mb-6">Booking Submissions</h2>
      <div className="bg-white shadow-md rounded-lg overflow-x-auto">
        {sortedBookings.length > 0 ? (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Booking #</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guest Info</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dates</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cab Pickup</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Details</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Food Prefs</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {sortedBookings.map(booking => (
                <tr key={booking.id}>
                  <td className="px-6 py-4 whitespace-nowrap font-mono">{booking.bookingNumber}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {booking.guestName} (Age: {booking.guestAge})
                    <br />
                    <span className="text-xs text-gray-500">{booking.idVerificationType}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {booking.guestEmail && (
                        <div>
                            <a href={`mailto:${booking.guestEmail}`} className="text-blue-600 hover:underline">{booking.guestEmail}</a>
                        </div>
                    )}
                    <div>{booking.whatsAppNumber} (WA)</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">{booking.roomName}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{booking.checkInDate} to {booking.checkOutDate}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {booking.cabPickup ? (
                        <div>
                            <div><strong>Car:</strong> {booking.cabPickup.carType}</div>
                            <div><strong>From:</strong> {booking.cabPickup.pickupLocation}</div>
                            <div><strong>At:</strong> {booking.cabPickup.pickupTime}</div>
                        </div>
                    ) : (
                        <span className="text-gray-400">No</span>
                    )}
                  </td>
                   <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {booking.numRooms} Room(s), {booking.numGuests} Guest(s)
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {booking.foodPreferences ? (
                            <>
                                {booking.foodPreferences.breakfast !== 'None' && <div>B: {booking.foodPreferences.breakfast}</div>}
                                {booking.foodPreferences.lunch !== 'None' && <div>L: {booking.foodPreferences.lunch}</div>}
                                {booking.foodPreferences.dinner !== 'None' && <div>D: {booking.foodPreferences.dinner}</div>}
                            </>
                        ) : 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                        <button onClick={() => handleDelete(booking.id)} className="text-red-600 hover:text-red-800 font-medium">Delete</button>
                    </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="p-6 text-gray-500">No bookings have been made yet.</p>
        )}
      </div>
    </div>
  );
};

export default BookingList;