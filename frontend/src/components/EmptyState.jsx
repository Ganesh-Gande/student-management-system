import React from 'react';
import { ClipboardList, Plus, SearchX } from 'lucide-react';

const EmptyState = ({ hasFilters, onAddTask }) => {
  if (hasFilters) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
        <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
          <SearchX size={28} className="text-gray-400 dark:text-gray-500" />
        </div>
        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-1">No tasks found</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 text-center max-w-sm">
          No tasks match your filters. Try adjusting the search or status filter.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
      <div className="w-20 h-20 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center mb-5">
        <ClipboardList size={36} className="text-blue-500" />
      </div>
      <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">No tasks yet</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 text-center max-w-sm mb-6">
        Get started by creating your first project task. Stay organized and track your progress!
      </p>
      <button onClick={onAddTask} className="btn-primary">
        <Plus size={18} />
        Create First Task
      </button>
    </div>
  );
};

export default EmptyState;
