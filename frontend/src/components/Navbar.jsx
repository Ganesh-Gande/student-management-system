import React from 'react';
import { Moon, Sun, BookOpen, Cpu } from 'lucide-react';
import { useDarkMode } from '../hooks/useDarkMode';
import { useTask } from '../context/TaskContext';

const Navbar = () => {
  const { darkMode, toggleDarkMode } = useDarkMode();
  const { dbMode } = useTask();

  return (
    <nav className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
              <BookOpen size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-none">
                Student Portal
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">Mini Project Management</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {dbMode && (
              <div className={`hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                dbMode === 'mongodb'
                  ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                  : 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'
              }`}>
                <Cpu size={12} />
                {dbMode === 'mongodb' ? 'MongoDB' : 'In-Memory DB'}
              </div>
            )}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
