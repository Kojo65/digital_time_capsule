const express = require('express');
const jwt = require('jsonwebtoken');
let User = null;
let inMemoryDB = null;

// Check if we can use MongoDB
const canUseMongoDB = () => {
  try {
    // Try to require mongoose to see if it's available
    require('mongoose');
    // Check if we're actually connected by trying to access the connection
    const mongoose = require('mongoose');
    return mongoose.connection.readyState === 1; // 1 means connected
  } catch (error) {
    return false;
  }
};

// Try to use MongoDB models, fallback to in-memory database
if (canUseMongoDB()) {
  console.log('Using MongoDB for data storage');
  User = require('../models/User');
} else {
  console.log('Using in-memory database for data storage');
  inMemoryDB = require('../utils/inMemoryDB');
}

const router = express.Router();

// Utility function to hash passwords (simplified for demo)
const hashPassword = (password) => {
  // In a real app, use bcrypt
  return `hashed_${password}`;
};

// Utility function to compare passwords (simplified for demo)
const comparePassword = (password, hashedPassword) => {
  // In a real app, use bcrypt
  return hashedPassword === `hashed_${password}`;
};

// Register
router.post('/register', async (req, res) => {
  try {
    console.log('Register request received:', req.body);
    const { name, email, password } = req.body;
    
    // Check if user already exists
    let existingUser;
    if (canUseMongoDB() && User) {
      console.log('Using MongoDB for user lookup');
      existingUser = await User.findOne({ email });
    } else {
      console.log('Using in-memory database for user lookup');
      existingUser = inMemoryDB.findUserByEmail(email);
    }
    
    console.log('Existing user check result:', existingUser);
    
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }
    
    // Create new user
    let user;
    if (canUseMongoDB() && User) {
      console.log('Creating user in MongoDB');
      user = new User({ name, email, password });
      await user.save();
    } else {
      console.log('Creating user in in-memory database');
      user = inMemoryDB.createUser({ 
        name, 
        email, 
        password: hashPassword(password) 
      });
    }
    
    console.log('Created user:', user);
    
    // Generate JWT token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || 'fallback_secret', {
      expiresIn: '7d'
    });
    
    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Error during registration:', error);
    res.status(500).json({ message: 'Error registering user', error: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    console.log('Login request received:', req.body);
    const { email, password } = req.body;
    
    // Find user
    let user;
    if (canUseMongoDB() && User) {
      console.log('Using MongoDB for user lookup');
      user = await User.findOne({ email });
    } else {
      console.log('Using in-memory database for user lookup');
      user = inMemoryDB.findUserByEmail(email);
    }
    
    console.log('User lookup result:', user);
    
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    
    // Check password
    let isMatch;
    if (canUseMongoDB() && User) {
      isMatch = await user.comparePassword(password);
    } else {
      isMatch = comparePassword(password, user.password);
    }
    
    console.log('Password match result:', isMatch);
    
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    
    // Generate JWT token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || 'fallback_secret', {
      expiresIn: '7d'
    });
    
    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ message: 'Error logging in', error: error.message });
  }
});

// Logout
router.post('/logout', (req, res) => {
  res.json({ message: 'Logged out successfully' });
});

// Get user status
router.get('/status', (req, res) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
    res.json({ user: { id: decoded.userId } });
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
});

module.exports = router;