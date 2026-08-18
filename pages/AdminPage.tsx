
import React, { useState } from 'react';
import AdminLogin from '../components/AdminLogin';
import AdminDashboard from '../components/AdminDashboard';
import { Room, Booking, HotelSettings } from '../types';
import { ADMIN_CREDENTIALS } from '../constants';

interface AdminPageProps {
  rooms: Room[];
  setRooms: (updatedRooms: Room[]) => void;
  bookings: Booking[];
  onDeleteBooking: (bookingId: string) => void;
  settings: HotelSettings;
  setSettings: (updatedSettings: HotelSettings) => void;
}

const AdminPage: React.FC<AdminPageProps> = ({ rooms, setRooms, bookings, onDeleteBooking, settings, setSettings }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(!!sessionStorage.getItem('admin_logged_in'));

  const handleLogin = (username: string, password: string): boolean => {
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      sessionStorage.setItem('admin_logged_in', 'true');
      setIsLoggedIn(true);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin_logged_in');
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  return <AdminDashboard 
            rooms={rooms} 
            setRooms={setRooms} 
            bookings={bookings} 
            onDeleteBooking={onDeleteBooking}
            settings={settings}
            setSettings={setSettings}
            onLogout={handleLogout} 
         />;
};

export default AdminPage;