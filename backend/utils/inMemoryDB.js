// Simple in-memory database for demonstration purposes
// This is not suitable for production use

class InMemoryDB {
  constructor() {
    this.users = [];
    this.capsules = [];
    this.nextUserId = 1;
    this.nextCapsuleId = 1;
  }

  // User methods
  createUser(userData) {
    const user = {
      _id: `user_${this.nextUserId++}`,
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.users.push(user);
    return user;
  }

  findUserByEmail(email) {
    return this.users.find(user => user.email === email);
  }

  findUserById(id) {
    return this.users.find(user => user._id === id);
  }

  // Capsule methods
  createCapsule(capsuleData) {
    const capsule = {
      _id: `capsule_${this.nextCapsuleId++}`,
      ...capsuleData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.capsules.push(capsule);
    return capsule;
  }

  findCapsulesByUserId(userId) {
    return this.capsules.filter(capsule => capsule.createdBy === userId);
  }

  findCapsuleById(id) {
    return this.capsules.find(capsule => capsule._id === id);
  }

  findCapsuleByIdAndUserId(id, userId) {
    return this.capsules.find(capsule => capsule._id === id && capsule.createdBy === userId);
  }

  updateCapsuleById(id, updateData) {
    const capsuleIndex = this.capsules.findIndex(capsule => capsule._id === id);
    if (capsuleIndex === -1) return null;
    
    this.capsules[capsuleIndex] = {
      ...this.capsules[capsuleIndex],
      ...updateData,
      updatedAt: new Date()
    };
    
    return this.capsules[capsuleIndex];
  }

  deleteCapsuleById(id) {
    const capsuleIndex = this.capsules.findIndex(capsule => capsule._id === id);
    if (capsuleIndex === -1) return false;
    
    this.capsules.splice(capsuleIndex, 1);
    return true;
  }
}

const inMemoryDB = new InMemoryDB();

module.exports = inMemoryDB;