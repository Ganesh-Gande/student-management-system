const mongoose = require('mongoose');

let usingInMemory = false;

const inMemoryDB = { tasks: [] };

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/student_portal';
    await mongoose.connect(mongoURI, { serverSelectionTimeoutMS: 3000 });
    console.log('MongoDB connected successfully');
    usingInMemory = false;
  } catch (error) {
    console.warn('MongoDB not available. Using in-memory database.');
    usingInMemory = true;
  }
};

const isUsingInMemory = () => usingInMemory;
const getInMemoryDB = () => inMemoryDB;

module.exports = { connectDB, isUsingInMemory, getInMemoryDB };
