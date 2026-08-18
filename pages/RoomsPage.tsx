import React, { useState, useMemo } from 'react';
import { Room } from '../types';
import RoomCard from '../components/RoomCard';

interface RoomsPageProps {
  rooms: Room[];
}

const RoomsPage: React.FC<RoomsPageProps> = ({ rooms }) => {
  const [typeFilter, setTypeFilter] = useState('all');

  const roomTypes = useMemo(() => ['all', ...Array.from(new Set(rooms.map(r => r.type)))], [rooms]);

  const filteredRooms = useMemo(() => {
    return rooms.filter(room => {
      const typeMatch = typeFilter === 'all' || room.type === typeFilter;
      return typeMatch;
    });
  }, [rooms, typeFilter]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 animate-fadeIn">
      <h1 className="text-4xl md:text-5xl font-bold font-serif text-center text-brand-dark mb-10">Our Rooms</h1>

      {/* Filters */}
      <div className="mb-10 p-6 bg-white rounded-lg shadow-md">
        <div className="max-w-xs mx-auto">
          <label htmlFor="room-type" className="block text-center text-sm font-medium text-brand-dark mb-2">Room Type</label>
          <select id="room-type" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm rounded-md">
            {roomTypes.map(type => <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredRooms.length > 0 ? (
          filteredRooms.map(room => (
            <RoomCard key={room.id} room={room} />
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500 text-lg">No rooms match the current filters.</p>
        )}
      </div>
    </div>
  );
};

export default RoomsPage;