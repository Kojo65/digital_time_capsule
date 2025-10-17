const mongoose = require('mongoose');

const capsuleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  content: {
    type: String,
    required: true
  },
  unlockDate: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['locked', 'unlocked'],
    default: 'locked'
  },
  visibility: {
    type: String,
    enum: ['private', 'shared'],
    default: 'private'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Index for efficient querying
capsuleSchema.index({ unlockDate: 1, status: 1 });

module.exports = mongoose.model('Capsule', capsuleSchema);