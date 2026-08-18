import React, { useState, useEffect } from 'react';
import { Room } from '../../types';

interface RoomEditorProps {
  room: Room | null;
  onSave: (room: Room) => void;
  onClose: () => void;
}

const allBedTypes = ['Single', 'Queen', 'King', 'Twin', 'Queen + Sofa', 'King + Twin', 'King + Twin + Sofa'];

const RoomEditor: React.FC<RoomEditorProps> = ({ room, onSave, onClose }) => {
  const [formData, setFormData] = useState<Omit<Room, 'id'>>({
    name: '',
    type: 'Standard',
    price: 3000,
    description: '',
    amenities: [],
    images: [],
    bedType: 'Queen',
    maxGuests: 1,
    blockedDates: [],
  });

  useEffect(() => {
    if (room) {
      setFormData({ ...formData, ...room });
    }
  }, [room]);
  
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'price' || name === 'maxGuests' ? Number(value) : value }));
  };

  const handleArrayChange = (e: React.ChangeEvent<HTMLTextAreaElement>, field: 'amenities' | 'images' | 'blockedDates') => {
    const { value } = e.target;
    setFormData(prev => ({ ...prev, [field]: value.split('\n').map(item => item.trim()).filter(Boolean) }));
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      id: room ? room.id : '', // The id is handled by the parent
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-2xl max-h-screen overflow-y-auto">
        <h2 className="text-2xl font-bold text-brand-dark mb-4">{room ? 'Edit Room' : 'Add New Room'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Room Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" required />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Room Type</label>
              <input type="text" name="type" value={formData.type} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Price per Night</label>
              <input type="number" name="price" value={formData.price} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" required />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} rows={3} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" required></textarea>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Bed Type</label>
              <select name="bedType" value={formData.bedType} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" required>
                {allBedTypes.map(type => <option key={type} value={type}>{type}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Max Guests</label>
              <input type="number" name="maxGuests" value={formData.maxGuests} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" required min="1" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Amenities (one per line)</label>
            <textarea name="amenities" value={formData.amenities.join('\n')} onChange={e => handleArrayChange(e, 'amenities')} rows={4} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"></textarea>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Image URLs (one per line)</label>
            <textarea name="images" value={formData.images.join('\n')} onChange={e => handleArrayChange(e, 'images')} rows={4} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"></textarea>
          </div>
           <div>
            <label className="block text-sm font-medium text-gray-700">Blocked Dates (YYYY-MM-DD, one per line)</label>
            <textarea 
                name="blockedDates" 
                value={(formData.blockedDates || []).join('\n')} 
                onChange={e => handleArrayChange(e, 'blockedDates')} 
                rows={4} 
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                placeholder="2024-12-25"
            ></textarea>
          </div>
          <div className="flex justify-end space-x-4">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 bg-brand-primary text-white rounded-md hover:bg-brand-dark">
              Save Room
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RoomEditor;