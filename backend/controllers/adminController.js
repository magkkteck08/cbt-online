const Exam = require('../models/Exam');
const Question = require('../models/Question');
const Result = require('../models/Result'); 
const fs = require('fs');
const csv = require('csv-parser');

// 1. Create Exam
exports.createExam = async (req, res) => {
  try {
    const { title, description, duration, classLevel } = req.body;
    const newExam = new Exam({ title, description, duration, classLevel, status: 'active' });
    await newExam.save();
    res.status(201).json(newExam);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 2. Get All Exams
exports.getExams = async (req, res) => {
  try {
    const exams = await Exam.find();
    res.json(exams);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3. Create Question (Manual)
exports.createQuestion = async (req, res) => {
  try {
    const { examId, question, options, answer } = req.body;
    const newQuestion = new Question({ examId, question, options, answer });
    await newQuestion.save();
    res.status(201).json(newQuestion);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 4. Upload CSV
exports.uploadQuestions = async (req, res) => {
  if (!req.file) return res.status(400).json({ msg: 'No file uploaded' });
  const results = [];
  const examId = req.body.examId; 

  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on('data', (data) => {
      // Basic check to see if row has data
      if(data.question && data.answer) {
         results.push({
            examId: examId,
            question: data.question,
            options: [data.optionA, data.optionB, data.optionC, data.optionD],
            answer: data.answer
         });
      }
    })
    .on('end', async () => {
      try {
        await Question.insertMany(results);
        fs.unlinkSync(req.file.path);
        res.json({ msg: `Successfully added ${results.length} questions!` });
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    });
};

// 5. Get Questions for an Exam
exports.getExamQuestions = async (req, res) => {
  try {
    const questions = await Question.find({ examId: req.params.id });
    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 6. Save Score (Student submits this)
exports.submitResult = async (req, res) => {
  try {
    const { examId, score, totalQuestions } = req.body;
    const newResult = new Result({
      studentId: req.user.id,
      examId,
      score,
      totalQuestions
    });
    await newResult.save();
    res.status(201).json({ msg: 'Score Saved' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 7. Get All Results (Teacher Dashboard)
exports.getAllResults = async (req, res) => {
  try {
    const results = await Result.find()
      .populate('studentId', 'name email classLevel')
      .populate('examId', 'title');
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 8. Get My Results (Student Dashboard)
exports.getMyResults = async (req, res) => {
  try {
    const results = await Result.find({ studentId: req.user.id });
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 👇 9. DELETE QUESTIONS (This was missing!)
exports.deleteExamQuestions = async (req, res) => {
  try {
    const { id } = req.params; // Exam ID
    await Question.deleteMany({ examId: id });
    res.json({ msg: 'Questions deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};