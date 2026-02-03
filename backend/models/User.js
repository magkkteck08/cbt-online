const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'student'], default: 'student' },
  // 👇 NEW FIELD: Stores if student is JSS1, SS2, etc.
  classLevel: { type: String, default: 'General' }, 
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);