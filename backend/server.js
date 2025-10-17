const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Try to use MongoDB, fallback to in-memory database
let mongoose = null;
let useMongoDB = false;
let dbConnected = false;

try {
  mongoose = require('mongoose');
  useMongoDB = true;
} catch (error) {
  console.log('Mongoose not available, will use in-memory database');
  useMongoDB = false;
}

const authRoutes = require('./routes/auth');
const capsuleRoutes = require('./routes/capsules');
const unlockCapsulesJob = require('./jobs/unlockCapsules');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
if (useMongoDB) {
  mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/timecapsule', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log('Connected to MongoDB');
    dbConnected = true;
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    console.log('Falling back to in-memory database');
    dbConnected = false;
  });
} else {
  console.log('Using in-memory database');
}

// Start the cron job for unlocking capsules (only if MongoDB is available and connected)
setTimeout(() => {
  if (useMongoDB && dbConnected) {
    unlockCapsulesJob.start();
    console.log('Capsule unlock job scheduled');
  } else {
    console.log('Capsule unlock job disabled (requires MongoDB connection)');
  }
}, 1000);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/capsules', capsuleRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something went wrong!');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});