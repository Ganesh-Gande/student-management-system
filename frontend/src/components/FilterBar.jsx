import React from 'react';
import { Filter, ArrowUpDown, RotateCcw } from 'lucide-react';
import { useTask } from '../context/TaskContext';
import SearchBar from './SearchBar';

const FilterBar = () => {
  const { filters, setFilters } = useTask();
  const hasActiveFilters = Boolean(filters.search || filters.status);

  return (
    <div className="card p-4 mb-6">
      <div className="flex flex-wrap gap-3 items-center">
        <SearchBar />

        <div className="flex items-center gap-2">
          <Filter size={15} className="text-gray-400" />
          <select
            value={filters.status}
            onChange={(e) => setFilters({ status: e.target.value })}
            className="input-field w-auto py-2 text-sm"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <ArrowUpDown size={15} className="text-gray-400" />
          <select
            value={filters.sort}
            onChange={(e) => setFilters({ sort: e.target.value })}
            className="input-field w-auto py-2 text-sm"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>

        {hasActiveFilters && (
          <button
            onClick={() => setFilters({ search: '', status: '', sort: 'newest' })}
            className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
          >
            <RotateCcw size={14} />
            Reset
          </button>
        )}
      </div>
    </div>
  );
};

export default FilterBar;
