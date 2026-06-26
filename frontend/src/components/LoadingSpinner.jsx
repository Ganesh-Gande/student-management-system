import React from 'react';

const LoadingSpinner = ({ message = 'Loading tasks...' }) => (
  <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
    <div className="relative w-14 h-14 mb-4">
      <div className="absolute inset-0 border-4 border-gray-200 dark:border-gray-700 rounded-full" />
      <div className="absolute inset-0 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
    </div>
    <p className="text-gray-500 dark:text-gray-400 text-sm">{message}</p>
  </div>
);

export default LoadingSpinner;
