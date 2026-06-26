import React, { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useTask } from '../context/TaskContext';

const SearchBar = () => {
  const { filters, setFilters } = useTask();
  const [localSearch, setLocalSearch] = useState(filters.search || '');

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localSearch !== filters.search) {
        setFilters({ search: localSearch });
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [localSearch]);

  return (
    <div className="relative flex-1 min-w-[200px]">
      <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      <input
        type="text"
        value={localSearch}
        onChange={(e) => setLocalSearch(e.target.value)}
        placeholder="Search by title or description..."
        className="input-field pl-9 pr-8"
      />
      {localSearch && (
        <button
          onClick={() => { setLocalSearch(''); setFilters({ search: '' }); }}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
