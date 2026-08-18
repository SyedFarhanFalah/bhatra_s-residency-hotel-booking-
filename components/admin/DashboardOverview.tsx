import React from 'react';
import { Room, Booking, HotelSettings } from '../../types';
import { RoomIcon, BookingIcon, UserGroupIcon, TagIcon } from '../IconComponents';

interface DashboardOverviewProps {
  rooms: Room[];
  bookings: Booking[];
  settings: HotelSettings;
}

const StatCard: React.FC<{ title: string, value: string | number, icon: React.ReactElement<any> }> = ({ title, value, icon }) => (
    <div className="bg-white p-4 rounded-lg shadow-md flex items-center transition-all duration-300 hover:shadow-lg hover:scale-105">
        <div className="bg-brand-secondary p-3 rounded-lg">
            {React.cloneElement(icon, { className: "h-6 w-6 text-brand-primary" })}
        </div>
        <div className="ml-4">
            <p className="text-3xl font-bold text-brand-dark">{value}</p>
            <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">{title}</p>
        </div>
    </div>
);


const DashboardOverview: React.FC<DashboardOverviewProps> = ({ rooms, bookings, settings }) => {
    const recentBookings = [...bookings].sort((a, b) => b.bookingNumber.localeCompare(a.bookingNumber)).slice(0, 5);
    
    const today = new Date().toISOString().split('T')[0];
    const todaysCheckIns = bookings.filter(b => b.checkInDate === today).length;
    const roomTypesCount = new Set(rooms.map(r => r.type)).size;


    return (
        <div>
            <h2 className="text-3xl font-bold text-brand-dark mb-6">Dashboard Overview</h2>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
                <StatCard title="Total Bookings" value={bookings.length} icon={<BookingIcon />} />
                <StatCard title="Total Rooms" value={rooms.length} icon={<RoomIcon />} />
                <StatCard title="Today's Check-ins" value={todaysCheckIns} icon={<BookingIcon />} />
                <StatCard title="Room Types" value={roomTypesCount} icon={<TagIcon />} />
                <StatCard title="Staff Members" value={settings.staff.length} icon={<UserGroupIcon />} />
            </div>

            {/* Recent Bookings & Site Info */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <h3 className="text-2xl font-bold text-brand-dark mb-4">Recent Bookings</h3>
                    <div className="bg-white shadow-md rounded-lg overflow-x-auto">
                        {recentBookings.length > 0 ? (
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Booking #</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guest</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Check-In</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cab Service</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {recentBookings.map(booking => (
                                        <tr key={booking.id}>
                                            <td className="px-4 py-4 whitespace-nowrap font-mono text-sm">{booking.bookingNumber}</td>
                                            <td className="px-4 py-4 whitespace-nowrap text-sm">{booking.guestName}</td>
                                            <td className="px-4 py-4 whitespace-nowrap text-sm">{booking.roomName}</td>
                                            <td className="px-4 py-4 whitespace-nowrap text-sm">{booking.checkInDate}</td>
                                            <td className="px-4 py-4 whitespace-nowrap text-sm">
                                                {booking.cabPickup ? (
                                                    <span className="font-semibold text-green-700">Yes</span>
                                                ) : (
                                                    <span className="text-gray-400">No</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <p className="p-6 text-gray-500">No recent bookings.</p>
                        )}
                    </div>
                </div>

                <div>
                    <h3 className="text-2xl font-bold text-brand-dark mb-4">Site Information</h3>
                    <div className="bg-white shadow-md rounded-lg p-6 space-y-4">
                        {settings.hotelLogo && (
                             <div className="text-center">
                                <img src={settings.hotelLogo} alt="Hotel Logo" className="h-16 mx-auto mb-2" />
                            </div>
                        )}
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Hotel Name</p>
                            <p className="font-semibold text-brand-dark">{settings.hotelName}</p>
                        </div>
                         <div>
                            <p className="text-sm text-gray-500 font-medium">WhatsApp Number</p>
                            <p className="font-semibold text-brand-dark">{settings.whatsAppNumber}</p>
                        </div>
                         <div>
                            <p className="text-sm text-gray-500 font-medium">Landmark</p>
                            <p className="font-semibold text-brand-dark text-sm">{settings.landmark}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Check-in Time</p>
                            <p className="font-semibold text-brand-dark">{settings.checkInTime}</p>
                        </div>
                         <div>
                            <p className="text-sm text-gray-500 font-medium">Check-out Time</p>
                            <p className="font-semibold text-brand-dark">{settings.checkOutTime}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardOverview;
