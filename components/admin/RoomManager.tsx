
import React, { useState } from 'react';
import { Room } from '../../types';
import RoomEditor from './RoomEditor';

interface RoomManagerProps {
  rooms: Room[];
  setRooms: (rooms: Room[]) => void;
}

const RoomManager: React.FC<RoomManagerProps> = ({ rooms, setRooms }) => {
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const handleAdd = () => {
    setEditingRoom(null);
    setIsEditorOpen(true);
  };

  const handleEdit = (room: Room) => {
    setEditingRoom(room);
    setIsEditorOpen(true);
  };

  const handleDelete = (roomId: string) => {
    if (window.confirm('Are you sure you want to delete this room?')) {
      setRooms(rooms.filter(r => r.id !== roomId));
    }
  };

  const handleSave = (room: Room) => {
    if (editingRoom) {
      setRooms(rooms.map(r => (r.id === room.id ? room : r)));
    } else {
      setRooms([...rooms, { ...room, id: Date.now().toString() }]);
    }
    setIsEditorOpen(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-brand-dark">Manage Rooms</h2>
        <button onClick={handleAdd} className="bg-brand-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-brand-accent hover:text-brand-dark transition-colors">
          Add New Room
        </button>
      </div>

      <div className="bg-white shadow-md rounded-lg overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {rooms.map(room => (
              <tr key={room.id}>
                <td className="px-6 py-4 whitespace-nowrap">{room.name}</td>
                <td className="px-6 py-4 whitespace-nowrap">{room.type}</td>
                <td className="px-6 py-4 whitespace-nowrap">₹{room.price.toLocaleString()}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button onClick={() => handleEdit(room)} className="text-indigo-600 hover:text-indigo-900 mr-4">Edit</button>
                  <button onClick={() => handleDelete(room.id)} className="text-red-600 hover:text-red-900">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isEditorOpen && (
        <RoomEditor
          room={editingRoom}
          onSave={handleSave}
          onClose={() => setIsEditorOpen(false)}
        />
      )}
    </div>
  );
};

export default RoomManager;
