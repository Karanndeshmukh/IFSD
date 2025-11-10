const mongoose = require('mongoose');

// If no MONGO_URI is provided, spin up an in-memory MongoDB for local testing
const connectDB = async () => {
  try {
    let uri = process.env.MONGO_URI;
    if (!uri) {
      // Lazy-load mongodb-memory-server only when needed to avoid adding it to prod bundles
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongod = await MongoMemoryServer.create();
      uri = mongod.getUri();
      console.log('Started in-memory MongoDB for testing')
      // Keep reference so it isn't GC'd while the process runs
      connectDB._mongod = mongod;
    }

    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err.message || err);
    // For development/testing don't exit immediately; surface error but allow process to continue
    throw err;
  }
};

module.exports = connectDB;
