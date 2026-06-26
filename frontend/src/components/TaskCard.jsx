import React, { useState } from 'react';
import { Edit2, Trash2, Clock, Flag, Calendar, ChevronDown } from 'lucide-react';
import { useTask } from '../context/TaskContext';
import ConfirmModal from './ConfirmModal';

const statusOptions = [
  { value: 'pending', label: 'Pending' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
];

const STATUS_BADGE = {
  pending: 'badge-pending',
  'in-progress': 'badge-in-progress',
  completed: 'badge-completed',
};

const PRIORITY_BADGE = {
  low: 'badge-low',
  medium: 'badge-medium',
  high: 'badge-high',
};

const STATUS_DOT = {
  pending: 'bg-yellow-400',
  'in-progress': 'bg-blue-500',
  completed: 'bg-green-500',
};

const TaskCard = ({ task, onEdit }) => {
  const { updateTaskStatus, deleteTask } = useTask();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showStatusMenu, setShowStatusMenu] = useState(false);

  const handleStatusChange = async (newStatus) => {
    setShowStatusMenu(false);
    await updateTaskStatus(task._id, newStatus);
  };

  const handleDelete = async () => {
    setShowDeleteModal(false);
    await deleteTask(task._id);
  };

  const formattedDate = new Date(task.createdAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });

  const formattedDue = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    : null;

  const isOverdue = task.dueDate && task.status !== 'completed' && new Date(task.dueDate) < new Date();

  const statusLabel = task.status === 'in-progress' ? 'In Progress'
    : task.status.charAt(0).toUpperCase() + task.status.slice(1);

  return (
    <>
      <div className="card p-5 hover:shadow-md transition-shadow duration-200 animate-slide-up group">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="font-semibold text-gray-900 dark:text-white text-base leading-snug flex-1">
            {task.title}
          </h3>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onEdit(task)}
              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
              title="Edit task"
            >
              <Edit2 size={15} />
            </button>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-500 dark:text-gray-400 hover:text-red-500"
              title="Delete task"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>

        {/* Description */}
        {task.description && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
            {task.description}
          </p>
        )}

        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {/* Status dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowStatusMenu((p) => !p)}
              className={`${STATUS_BADGE[task.status]} cursor-pointer hover:opacity-80`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[task.status]}`} />
              {statusLabel}
              <ChevronDown size={10} />
            </button>
            {showStatusMenu && (
              <div className="absolute top-full left-0 mt-1 z-10 card shadow-lg py-1 min-w-[130px]">
                {statusOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => handleStatusChange(opt.value)}
                    className={`w-full text-left px-3 py-1.5 text-xs hover:bg-gray-100 dark:hover:bg-gray-800 ${
                      task.status === opt.value
                        ? 'font-semibold text-blue-600 dark:text-blue-400'
                        : 'text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Priority */}
          <span className={PRIORITY_BADGE[task.priority]}>
            <Flag size={10} />
            {task.priority}
          </span>

          {/* Tags */}
          {task.tags?.slice(0, 2).map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded text-xs bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">
              #{tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-500 pt-3 border-t border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-1">
            <Clock size={11} />
            {formattedDate}
          </div>
          {formattedDue && (
            <div className={`flex items-center gap-1 ${isOverdue ? 'text-red-500 dark:text-red-400 font-medium' : ''}`}>
              <Calendar size={11} />
              Due: {formattedDue}{isOverdue && ' (Overdue)'}
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        isOpen={showDeleteModal}
        title="Delete Task"
        message={`Are you sure you want to delete "${task.title}"? This cannot be undone.`}
        confirmLabel="Delete"
        confirmClass="btn-danger"
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteModal(false)}
      />
    </>
  );
};

export default TaskCard;
