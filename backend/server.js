const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectDB, isUsingInMemory, getInMemoryDB } = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
const errorHandler = require('./middleware/errorHandler');

dotenv.config();

const app = express();

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type'],
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB().then(() => {
  // Seed sample tasks into in-memory DB on startup
  if (isUsingInMemory()) {
    const { v4: uuidv4 } = require('uuid');
    const db = getInMemoryDB();
    const now = new Date();
    const day = (n) => new Date(now.getTime() - n * 86400000).toISOString();

    db.tasks = [
      {
        _id: uuidv4(),
        title: 'Design Database Schema',
        description: 'Create ER diagram and define all tables for the student portal project.',
        status: 'completed',
        priority: 'high',
        dueDate: null,
        tags: ['database', 'design'],
        createdAt: day(6),
        updatedAt: day(4),
      },
      {
        _id: uuidv4(),
        title: 'Build REST API with Express',
        description: 'Implement all CRUD endpoints for task management with validation.',
        status: 'completed',
        priority: 'high',
        dueDate: null,
        tags: ['backend', 'nodejs'],
        createdAt: day(5),
        updatedAt: day(2),
      },
      {
        _id: uuidv4(),
        title: 'React Frontend Dashboard',
        description: 'Build the main dashboard with stats cards and task listing.',
        status: 'in-progress',
        priority: 'high',
        dueDate: new Date(now.getTime() + 2 * 86400000).toISOString(),
        tags: ['react', 'frontend'],
        createdAt: day(3),
        updatedAt: day(1),
      },
      {
        _id: uuidv4(),
        title: 'Implement Dark Mode',
        description: 'Add dark/light mode toggle with localStorage persistence using Tailwind CSS.',
        status: 'in-progress',
        priority: 'medium',
        dueDate: new Date(now.getTime() + 3 * 86400000).toISOString(),
        tags: ['ui', 'tailwind'],
        createdAt: day(2),
        updatedAt: day(1),
      },
      {
        _id: uuidv4(),
        title: 'Write Project Documentation',
        description: 'Document all API endpoints, setup instructions, and project structure.',
        status: 'pending',
        priority: 'medium',
        dueDate: new Date(now.getTime() + 5 * 86400000).toISOString(),
        tags: ['docs'],
        createdAt: day(1),
        updatedAt: day(1),
      },
      {
        _id: uuidv4(),
        title: 'Add Search & Filter Feature',
        description: 'Implement search by title/description and filter by status.',
        status: 'pending',
        priority: 'low',
        dueDate: null,
        tags: ['feature', 'frontend'],
        createdAt: day(0),
        updatedAt: day(0),
      },
    ];
    console.log('Seeded 6 sample tasks into in-memory database.');
  }
});

app.use('/api/tasks', taskRoutes);

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Student Portal API is running',
    dbMode: isUsingInMemory() ? 'in-memory' : 'mongodb',
    timestamp: new Date().toISOString(),
  });
});

// Serve frontend dist in production
const path = require('path');
const fs = require('fs');
const distPath = path.join(__dirname, '../frontend/dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    if (!req.path.startsWith('/api')) {
      res.sendFile(path.join(distPath, 'index.html'));
    }
  });
}

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app;
