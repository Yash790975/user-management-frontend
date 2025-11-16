import React from 'react';

const Alert = ({ type, message }) => {
  if (!message) return null;

  const alertStyles = {
    error: 'bg-red-100 border-red-500 text-red-700',
    success: 'bg-green-100 border-green-500 text-green-700',
    info: 'bg-blue-100 border-blue-500 text-blue-700',
  };

  return (
    <div className={`${alertStyles[type]} border-l-4 p-4 mb-4 rounded`}>
      <p className="font-medium">{type === 'error' ? 'Error:' : 'Success:'}</p>
      <p>{message}</p>
    </div>
  );
};

export default Alert;