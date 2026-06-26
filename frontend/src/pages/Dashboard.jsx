import React, { useEffect, useState } from 'react';
import { LayoutDashboard, Plus, CheckCircle2, Clock, Loader2, ListTodo } from 'lucide-react';
import { useTask } from '../context/TaskContext';
import StatsCard from '../components/StatsCard';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import FilterBar from '../components/FilterBar';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

const Dashboard = () => {
  const { tasks, stats, loading, filters, fetchTasks } = useTask();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    fetchTasks(filters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openCreate = () => { setEditingTask(null); setModalOpen(true); };
  const openEdit = (task) => { setEditingTask(task); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditingTask(null); };

  const hasFilters = Boolean(filters.search || filters.status);

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <LayoutDashboard size={24} className="text-blue-600" />
            Dashboard
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            Manage and track all your mini project tasks
          </p>
        </div>
        <button onClick={openCreate} className="btn-primary shadow-md">
          <Plus size={18} />
          <span className="hidden sm:inline">New Task</span>
          <span className="sm:hidden">Add</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard
          label="Total Tasks" value={stats.total}
          icon={ListTodo}
          colorClass="text-blue-600 dark:text-blue-400"
          bgClass="bg-blue-50 dark:bg-blue-900/20"
        />
        <StatsCard
          label="Pending" value={stats.pending}
          icon={Clock}
          colorClass="text-yellow-600 dark:text-yellow-400"
          bgClass="bg-yellow-50 dark:bg-yellow-900/20"
        />
        <StatsCard
          label="In Progress" value={stats.inProgress}
          icon={Loader2}
          colorClass="text-indigo-600 dark:text-indigo-400"
          bgClass="bg-indigo-50 dark:bg-indigo-900/20"
        />
        <StatsCard
          label="Completed" value={stats.completed}
          icon={CheckCircle2}
          colorClass="text-green-600 dark:text-green-400"
          bgClass="bg-green-50 dark:bg-green-900/20"
        />
      </div>

      {/* Filters */}
      <FilterBar />

      {/* Task list */}
      {loading ? (
        <LoadingSpinner />
      ) : tasks.length === 0 ? (
        <EmptyState hasFilters={hasFilters} onAddTask={openCreate} />
      ) : (
        <>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            Showing{' '}
            <span className="font-medium text-gray-700 dark:text-gray-300">{tasks.length}</span>{' '}
            task{tasks.length !== 1 ? 's' : ''}
            {hasFilters && ' (filtered)'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tasks.map((task) => (
              <TaskCard key={task._id} task={task} onEdit={openEdit} />
            ))}
          </div>
        </>
      )}

      <TaskModal isOpen={modalOpen} task={editingTask} onClose={closeModal} />
    </div>
  );
};

export default Dashboard;
