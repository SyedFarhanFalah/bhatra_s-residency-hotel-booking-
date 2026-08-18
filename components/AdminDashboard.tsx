import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Room, Booking, HotelSettings } from '../types';
import RoomManager from './admin/RoomManager';
import BookingList from './admin/BookingList';
import SettingsEditor from './admin/SettingsEditor';
import DashboardOverview from './admin/DashboardOverview';
import BBManager from './admin/BBManager';
import { RoomIcon, BookingIcon, SettingsIcon, LogoutIcon, DashboardIcon, BriefcaseIcon, HomeIcon } from './IconComponents';

interface AdminDashboardProps {
  rooms: Room[];
  setRooms: (updatedRooms: Room[]) => void;
  bookings: Booking[];
  onDeleteBooking: (bookingId: string) => void;
  settings: HotelSettings;
  setSettings: (updatedSettings: HotelSettings) => void;
  onLogout: () => void;
}

type AdminTab = 'dashboard' | 'rooms' | 'bookings' | 'settings' | 'bb-management';

const AdminDashboard: React.FC<AdminDashboardProps> = ({ rooms, setRooms, bookings, onDeleteBooking, settings, setSettings, onLogout }) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview rooms={rooms} bookings={bookings} settings={settings} />;
      case 'rooms':
        return <RoomManager rooms={rooms} setRooms={setRooms} />;
      case 'bookings':
        return <BookingList bookings={bookings} onDeleteBooking={onDeleteBooking} />;
      case 'settings':
        return <SettingsEditor settings={settings} setSettings={setSettings} />;
      case 'bb-management':
        return <BBManager settings={settings} setSettings={setSettings} />;
      default:
        return null;
    }
  };

  const TabButton = ({ tab, label, icon }: { tab: AdminTab; label: string; icon: React.ReactElement<any> }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`flex items-center w-full text-left px-4 py-3 rounded-lg transition-colors duration-200 ${
        activeTab === tab ? 'bg-brand-accent text-brand-dark font-bold' : 'text-brand-secondary hover:bg-brand-primary/50'
      }`}
    >
      {React.cloneElement(icon, { className: 'w-6 h-6' })}
      <span className="ml-3">{label}</span>
    </button>
  );

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-brand-dark text-white p-4 flex flex-col fixed h-full">
        <h1 className="text-2xl font-bold font-serif text-brand-accent mb-8">Admin Panel</h1>
        <nav className="flex-grow space-y-2">
            <Link to="/" className="flex items-center w-full text-left px-4 py-3 rounded-lg text-brand-secondary hover:bg-brand-primary/50 transition-colors duration-200 mb-4 border-b border-brand-primary/50">
                <HomeIcon className="w-6 h-6"/>
                <span className="ml-3 font-semibold">Back to Site</span>
            </Link>
            <TabButton tab="dashboard" label="Dashboard" icon={<DashboardIcon />} />
            <TabButton tab="rooms" label="Manage Rooms" icon={<RoomIcon />} />
            <TabButton tab="bookings" label="View Bookings" icon={<BookingIcon />} />
            <TabButton tab="settings" label="Site Settings" icon={<SettingsIcon />} />
            <TabButton tab="bb-management" label="BB Management" icon={<BriefcaseIcon />} />
        </nav>
        <button onClick={onLogout} className="flex items-center w-full text-left px-4 py-3 rounded-lg text-brand-secondary hover:bg-red-500/80 transition-colors duration-200">
            <LogoutIcon className="w-6 h-6"/>
            <span className="ml-3">Logout</span>
        </button>
      </aside>
      <main className="flex-1 p-6 md:p-10 ml-64">
        {renderContent()}
      </main>
    </div>
  );
};

export default AdminDashboard;