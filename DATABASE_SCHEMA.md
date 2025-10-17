# Digital Time Capsule - Database Schema

## Overview
This document describes the database schema for the Digital Time Capsule application. The application uses MongoDB with Mongoose ODM for data modeling.

## Collections

### 1. Users

The Users collection stores information about registered users of the application.

#### Schema
```javascript
{
  _id: ObjectId,
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  createdAt: Date,
  updatedAt: Date
}
```

#### Indexes
- `email`: Unique index to ensure no duplicate email addresses
- `createdAt`: Index for sorting by creation date

### 2. Capsules

The Capsules collection stores information about time capsules created by users.

#### Schema
```javascript
{
  _id: ObjectId,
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
    type: ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: Date,
  updatedAt: Date
}
```

#### Indexes
- `createdBy`: Index to efficiently query capsules by user
- `unlockDate`: Index to efficiently query capsules by unlock date
- Compound index on `unlockDate` and `status` for the unlock job

## Relationships

### User - Capsules (One-to-Many)
- Each user can create multiple capsules
- Each capsule is associated with exactly one user through the `createdBy` field
- This relationship is implemented using MongoDB references

## Data Validation

### Users
- Email must be unique and properly formatted
- Password must be at least 6 characters long
- Name is required and trimmed of whitespace

### Capsules
- Title is required and trimmed of whitespace
- Content is required
- Unlock date is required and must be a valid date
- Status must be either 'locked' or 'unlocked'
- Visibility must be either 'private' or 'shared'

## Security Considerations

1. Passwords are hashed using bcrypt before storage
2. User emails are stored in lowercase to prevent case-sensitive duplicates
3. The `createdBy` field in capsules ensures data isolation between users
4. Sensitive information is not stored in plain text

## Future Extensions

### Media Files
For storing photos and videos, we could extend the schema to include:
```javascript
media: [{
  url: String,
  type: {
    type: String,
    enum: ['image', 'video', 'audio']
  },
  filename: String,
  size: Number
}]
```

### Sharing
For implementing capsule sharing:
```javascript
sharedWith: [{
  userId: ObjectId,
  permissions: {
    type: String,
    enum: ['view', 'edit'],
    default: 'view'
  }
}]
```