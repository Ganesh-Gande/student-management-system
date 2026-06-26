const Task = require('../models/Task');
const { isUsingInMemory, getInMemoryDB } = require('../config/db');
const { v4: uuidv4 } = require('uuid');

// ─── In-Memory Helpers ────────────────────────────────────────────────────────

const memFind = (filters = {}, options = {}) => {
  let tasks = [...getInMemoryDB().tasks];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    tasks = tasks.filter(
      (t) => t.title.toLowerCase().includes(q) || (t.description && t.description.toLowerCase().includes(q))
    );
  }

  if (filters.status) {
    tasks = tasks.filter((t) => t.status === filters.status);
  }

  if (options.sort === 'oldest') {
    tasks.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  } else {
    tasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  return tasks;
};

const memFindById = (id) => getInMemoryDB().tasks.find((t) => t._id === id);

const memCreate = (data) => {
  const now = new Date().toISOString();
  const task = {
    _id: uuidv4(),
    title: data.title,
    description: data.description || '',
    status: data.status || 'pending',
    priority: data.priority || 'medium',
    dueDate: data.dueDate || null,
    tags: data.tags || [],
    createdAt: now,
    updatedAt: now,
  };
  getInMemoryDB().tasks.push(task);
  return task;
};

const memUpdate = (id, data) => {
  const db = getInMemoryDB();
  const idx = db.tasks.findIndex((t) => t._id === id);
  if (idx === -1) return null;
  const updated = { ...db.tasks[idx], ...data, updatedAt: new Date().toISOString() };
  db.tasks[idx] = updated;
  return updated;
};

const memDelete = (id) => {
  const db = getInMemoryDB();
  const idx = db.tasks.findIndex((t) => t._id === id);
  if (idx === -1) return false;
  db.tasks.splice(idx, 1);
  return true;
};

const computeStats = (tasks) => ({
  total: tasks.length,
  pending: tasks.filter((t) => t.status === 'pending').length,
  inProgress: tasks.filter((t) => t.status === 'in-progress').length,
  completed: tasks.filter((t) => t.status === 'completed').length,
});

// ─── Controllers ─────────────────────────────────────────────────────────────

const getAllTasks = async (req, res, next) => {
  try {
    const { search, status, sort } = req.query;

    if (isUsingInMemory()) {
      const tasks = memFind({ search, status }, { sort });
      const allTasks = getInMemoryDB().tasks;
      return res.json({
        success: true, dbMode: 'in-memory',
        stats: computeStats(allTasks), count: tasks.length, data: tasks,
      });
    }

    const query = {};
    if (status) query.status = status;
    if (search) query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];

    const sortOrder = sort === 'oldest' ? { createdAt: 1 } : { createdAt: -1 };
    const [tasks, allTasks] = await Promise.all([Task.find(query).sort(sortOrder), Task.find()]);

    return res.json({
      success: true, dbMode: 'mongodb',
      stats: computeStats(allTasks), count: tasks.length, data: tasks,
    });
  } catch (error) { next(error); }
};

const getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (isUsingInMemory()) {
      const task = memFindById(id);
      if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
      return res.json({ success: true, data: task });
    }
    const task = await Task.findById(id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, data: task });
  } catch (error) { next(error); }
};

const createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate, tags } = req.body;
    if (isUsingInMemory()) {
      const task = memCreate({ title, description, status, priority, dueDate, tags });
      return res.status(201).json({ success: true, message: 'Task created', data: task });
    }
    const task = await Task.create({ title, description, status, priority, dueDate, tags });
    res.status(201).json({ success: true, message: 'Task created', data: task });
  } catch (error) { next(error); }
};

const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, status, priority, dueDate, tags } = req.body;
    if (isUsingInMemory()) {
      const task = memUpdate(id, { title, description, status, priority, dueDate, tags });
      if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
      return res.json({ success: true, message: 'Task updated', data: task });
    }
    const task = await Task.findByIdAndUpdate(id, { title, description, status, priority, dueDate, tags }, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, message: 'Task updated', data: task });
  } catch (error) { next(error); }
};

const updateTaskStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (isUsingInMemory()) {
      const task = memUpdate(id, { status });
      if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
      return res.json({ success: true, message: 'Status updated', data: task });
    }
    const task = await Task.findByIdAndUpdate(id, { status }, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, message: 'Status updated', data: task });
  } catch (error) { next(error); }
};

const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (isUsingInMemory()) {
      const deleted = memDelete(id);
      if (!deleted) return res.status(404).json({ success: false, message: 'Task not found' });
      return res.json({ success: true, message: 'Task deleted' });
    }
    const task = await Task.findByIdAndDelete(id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, message: 'Task deleted' });
  } catch (error) { next(error); }
};

module.exports = { getAllTasks, getTaskById, createTask, updateTask, updateTaskStatus, deleteTask };
