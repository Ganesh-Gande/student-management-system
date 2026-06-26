import React from 'react';

const StatsCard = ({ label, value, icon: Icon, colorClass, bgClass }) => (
  <div className="card p-5 flex items-center gap-4 animate-fade-in">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${bgClass}`}>
      <Icon size={22} className={colorClass} />
    </div>
    <div>
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
      <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
    </div>
  </div>
);

export default StatsCard;
