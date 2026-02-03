const mongoose = require('mongoose');

const ExamSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  // 👇 NEW FIELD: Stores which class this exam is for
  classLevel: { type: String, required: true }, 
  duration: { type: Number, required: true }, // in minutes
  status: { type: String, default: 'active' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Exam', ExamSchema);