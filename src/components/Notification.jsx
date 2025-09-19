import React from 'react';

const Notification = ({ message, type }) => {
  const colors = {
    success: "bg-green-600",
    error: "bg-red-600",
    info: "bg-blue-600"
  };

  return (
    <div className={`p-2 mt-4 rounded ${colors[type] || "bg-gray-600"}`}>
      {message}
    </div>
  );
};

export default Notification;
