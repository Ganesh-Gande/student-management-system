import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { taskApi } from '../api/taskApi';
import toast from 'react-hot-toast';

const initialState = {
  tasks: [],
  stats: { total: 0, pending: 0, inProgress: 0, completed: 0 },
  loading: false,
  submitting: false,
  dbMode: null,
  filters: { search: '', status: '', sort: 'newest' },
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING': return { ...state, loading: action.payload };
    case 'SET_SUBMITTING': return { ...state, submitting: action.payload };
    case 'SET_TASKS':
      return {
        ...state,
        tasks: action.payload.tasks,
        stats: action.payload.stats,
        dbMode: action.payload.dbMode,
        loading: false,
      };
    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    default:
      return state;
  }
};

const TaskContext = createContext(null);

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const fetchTasks = useCallback(async (filters = {}) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.status) params.status = filters.status;
      if (filters.sort) params.sort = filters.sort;

      const res = await taskApi.getAll(params);
      dispatch({
        type: 'SET_TASKS',
        payload: { tasks: res.data, stats: res.stats, dbMode: res.dbMode },
      });
    } catch (error) {
      toast.error(error.message);
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const createTask = async (data) => {
    dispatch({ type: 'SET_SUBMITTING', payload: true });
    try {
      await taskApi.create(data);
      toast.success('Task created successfully!');
      await fetchTasks(state.filters);
      return true;
    } catch (error) {
      toast.error(error.message);
      return false;
    } finally {
      dispatch({ type: 'SET_SUBMITTING', payload: false });
    }
  };

  const updateTask = async (id, data) => {
    dispatch({ type: 'SET_SUBMITTING', payload: true });
    try {
      await taskApi.update(id, data);
      toast.success('Task updated successfully!');
      await fetchTasks(state.filters);
      return true;
    } catch (error) {
      toast.error(error.message);
      return false;
    } finally {
      dispatch({ type: 'SET_SUBMITTING', payload: false });
    }
  };

  const updateTaskStatus = async (id, status) => {
    try {
      await taskApi.updateStatus(id, status);
      toast.success('Status updated!');
      await fetchTasks(state.filters);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const deleteTask = async (id) => {
    try {
      await taskApi.delete(id);
      toast.success('Task deleted!');
      await fetchTasks(state.filters);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const setFilters = (newFilters) => {
    const updated = { ...state.filters, ...newFilters };
    dispatch({ type: 'SET_FILTERS', payload: newFilters });
    fetchTasks(updated);
  };

  return (
    <TaskContext.Provider value={{
      ...state,
      fetchTasks,
      createTask,
      updateTask,
      updateTaskStatus,
      deleteTask,
      setFilters,
    }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTask = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTask must be used within TaskProvider');
  return ctx;
};
