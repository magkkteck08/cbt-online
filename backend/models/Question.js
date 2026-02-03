const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  examId: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam', required: true },
  question: { type: String, required: true },
  options: [{ type: String, required: true }], // Array of strings e.g. ["A", "B", "C", "D"]
  answer: { type: String, required: true } // Correct answer string
});

module.exports = mongoose.model('Question', QuestionSchema);