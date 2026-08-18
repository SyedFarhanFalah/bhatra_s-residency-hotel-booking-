
import React from 'react';
import { Link } from 'react-router-dom';
import { Room } from '../types';
import { BedIcon, UserGroupIcon } from './IconComponents';

interface RoomCardProps {
  room: Room;
}

const RoomCard: React.FC<RoomCardProps> = ({ room }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out flex flex-col">
      <img src={room.images[0]} alt={room.name} className="w-full h-48 object-cover" loading="lazy"/>
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold font-serif text-brand-primary">{room.name}</h3>
        <p className="text-sm text-gray-500 mb-4">{room.type}</p>
        <div className="flex items-center text-gray-600 mb-4 space-x-4">
            <div className="flex items-center">
                <UserGroupIcon className="h-5 w-5 mr-2 text-brand-primary" />
                <span>{room.maxGuests} Guests</span>
            </div>
            <div className="flex items-center">
                <BedIcon className="h-5 w-5 mr-2 text-brand-primary" />
                <span>{room.bedType}</span>
            </div>
        </div>
        <p className="text-gray-700 flex-grow mb-4">{room.description.substring(0, 100)}...</p>
        <div className="flex justify-between items-center mt-auto">
          <p className="text-2xl font-bold text-brand-dark">₹{room.price.toLocaleString()}<span className="text-sm font-normal text-gray-500">/night</span></p>
          <Link to={`/room/${room.id}`} className="bg-brand-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-brand-accent hover:text-brand-dark transition-colors duration-300">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;