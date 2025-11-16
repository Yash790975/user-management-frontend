import React from 'react';

const UserModal = ({ user, onClose, onEdit }) => {
  if (!user) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-2xl p-6 max-w-md w-full">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-2xl font-bold text-gray-800">User Details</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
          >
            ×
          </button>
        </div>

        <div className="space-y-3">
          <div className="border-b pb-2">
            <p className="text-sm text-gray-500">Name</p>
            <p className="text-lg font-semibold text-gray-800">{user.name}</p>
          </div>

          <div className="border-b pb-2">
            <p className="text-sm text-gray-500">Email</p>
            <p className="text-lg font-semibold text-gray-800">{user.email}</p>
          </div>

          <div className="border-b pb-2">
            <p className="text-sm text-gray-500">Age</p>
            <p className="text-lg font-semibold text-gray-800">{user.age} years</p>
          </div>

          <div className="border-b pb-2">
            <p className="text-sm text-gray-500">Phone</p>
            <p className="text-lg font-semibold text-gray-800">{user.phone}</p>
          </div>

          {user.address && (
            <div className="border-b pb-2">
              <p className="text-sm text-gray-500">Address</p>
              <p className="text-lg font-semibold text-gray-800">{user.address}</p>
            </div>
          )}

          <div className="border-b pb-2">
            <p className="text-sm text-gray-500">Created At</p>
            <p className="text-lg font-semibold text-gray-800">
              {new Date(user.createdAt).toLocaleDateString()}
            </p>
          </div>

          <div className="border-b pb-2">
            <p className="text-sm text-gray-500">Last Updated</p>
            <p className="text-lg font-semibold text-gray-800">
              {new Date(user.updatedAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="mt-6 flex gap-2">
          <button
            onClick={() => {
              onEdit(user);
              onClose();
            }}
            className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-2 px-4 rounded font-semibold transition duration-200"
          >
            Edit User
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 px-4 rounded font-semibold transition duration-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserModal;