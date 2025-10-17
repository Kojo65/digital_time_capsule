const express = require('express');
const jwt = require('jsonwebtoken');
let Capsule = null;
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
  console.log('Using MongoDB for capsule storage');
  Capsule = require('../models/Capsule');
} else {
  console.log('Using in-memory database for capsule storage');
  inMemoryDB = require('../utils/inMemoryDB');
}

const router = express.Router();

// Middleware to authenticate user
const authenticate = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Create a new capsule
router.post('/', authenticate, async (req, res) => {
  try {
    const { title, content, unlockDate, visibility } = req.body;
    
    let capsule;
    if (canUseMongoDB() && Capsule) {
      capsule = new Capsule({
        title,
        content,
        unlockDate: new Date(unlockDate),
        visibility,
        createdBy: req.userId
      });
      await capsule.save();
    } else {
      capsule = inMemoryDB.createCapsule({
        title,
        content,
        unlockDate: new Date(unlockDate),
        visibility,
        createdBy: req.userId,
        status: 'locked'
      });
    }
    
    res.status(201).json(capsule);
  } catch (error) {
    res.status(500).json({ message: 'Error creating capsule', error: error.message });
  }
});

// Get all capsules for the authenticated user
router.get('/', authenticate, async (req, res) => {
  try {
    let capsules;
    if (canUseMongoDB() && Capsule) {
      capsules = await Capsule.find({ createdBy: req.userId })
        .sort({ createdAt: -1 });
    } else {
      capsules = inMemoryDB.findCapsulesByUserId(req.userId);
      // Sort by createdAt descending (newest first)
      capsules.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    
    res.json(capsules);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching capsules', error: error.message });
  }
});

// Get a specific capsule
router.get('/:id', authenticate, async (req, res) => {
  try {
    let capsule;
    if (canUseMongoDB() && Capsule) {
      capsule = await Capsule.findOne({
        _id: req.params.id,
        createdBy: req.userId
      });
    } else {
      capsule = inMemoryDB.findCapsuleByIdAndUserId(req.params.id, req.userId);
    }
    
    if (!capsule) {
      return res.status(404).json({ message: 'Capsule not found' });
    }
    
    res.json(capsule);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching capsule', error: error.message });
  }
});

// Update a capsule
router.put('/:id', authenticate, async (req, res) => {
  try {
    const { title, content, unlockDate, visibility } = req.body;
    
    let capsule;
    if (canUseMongoDB() && Capsule) {
      capsule = await Capsule.findOneAndUpdate(
        { _id: req.params.id, createdBy: req.userId },
        { title, content, unlockDate: new Date(unlockDate), visibility },
        { new: true }
      );
    } else {
      capsule = inMemoryDB.updateCapsuleById(req.params.id, {
        title, 
        content, 
        unlockDate: new Date(unlockDate), 
        visibility
      });
    }
    
    if (!capsule) {
      return res.status(404).json({ message: 'Capsule not found' });
    }
    
    res.json(capsule);
  } catch (error) {
    res.status(500).json({ message: 'Error updating capsule', error: error.message });
  }
});

// Delete a capsule
router.delete('/:id', authenticate, async (req, res) => {
  try {
    let result;
    if (canUseMongoDB() && Capsule) {
      const capsule = await Capsule.findOneAndDelete({
        _id: req.params.id,
        createdBy: req.userId
      });
      result = !!capsule;
    } else {
      result = inMemoryDB.deleteCapsuleById(req.params.id);
    }
    
    if (!result) {
      return res.status(404).json({ message: 'Capsule not found' });
    }
    
    res.json({ message: 'Capsule deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting capsule', error: error.message });
  }
});

module.exports = router;