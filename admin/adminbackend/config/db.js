const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/ResellX_DB', {
      serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds if no server is found
    });
    console.log('MongoDB Connected successfully to ResellX_DB at 127.0.0.1:27017');
  } catch (error) {
    console.error('MongoDB connection error (Admin):', error);
    process.exit(1);
  }
};

module.exports = connectDB;