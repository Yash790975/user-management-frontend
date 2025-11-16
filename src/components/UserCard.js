import React from 'react';

const UserCard = ({ user, onView, onEdit, onDelete }) => {
  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition duration-200">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-lg font-bold text-gray-800">{user.name}</h3>
          <p className="text-sm text-gray-500">Age: {user.age}</p>
        </div>
        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded">
          Active
        </span>
      </div>

      <div className="space-y-1 mb-4 text-sm">
        <p className="text-gray-600">📧 {user.email}</p>
        <p className="text-gray-600">📱 {user.phone}</p>
        {user.address && (
          <p className="text-gray-600 truncate">📍 {user.address}</p>
        )}
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onView(user._id)}
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-3 rounded text-sm font-semibold transition duration-200"
        >
          View
        </button>
        <button
          onClick={() => onEdit(user)}
          className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-2 px-3 rounded text-sm font-semibold transition duration-200"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(user._id)}
          className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 px-3 rounded text-sm font-semibold transition duration-200"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default UserCard;        