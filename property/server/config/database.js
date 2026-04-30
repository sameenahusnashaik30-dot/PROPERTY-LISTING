const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || process.env.MONGO_URI;
    if (!mongoURI) {
      throw new Error('MongoDB connection string is missing. Set MONGODB_URI or MONGO_URI in your .env file.');
    }
    await mongoose.connect(mongoURI);
    console.log('MongoDB connected');
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
};

module.exports = connectDB;