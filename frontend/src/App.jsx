import React from 'react';
import { useDarkMode } from './hooks/useDarkMode';
import { TaskProvider } from './context/TaskContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';

function App() {
  // dark mode state is managed inside useDarkMode hook
  useDarkMode();

  return (
    <TaskProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Dashboard />
        </main>
      </div>
    </TaskProvider>
  );
}

export default App;
