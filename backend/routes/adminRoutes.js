const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ dest: 'uploads/' }); // Setup for CSV file uploads

// Import all functions from the controller
const { 
  createExam, 
  createQuestion, 
  getExams, 
  uploadQuestions, 
  getExamQuestions,
  submitResult, 
  getAllResults, 
  getMyResults, 
  deleteExamQuestions // 👈 NEW: Function to delete questions
} = require('../controllers/adminController');

const auth = require('../middleware/auth'); // Security Guard

// --- EXAM ROUTES ---
router.get('/exams', auth, getExams);                   // Get list of exams
router.post('/exams/create', auth, createExam);         // Create a new exam

// --- QUESTION ROUTES ---
router.post('/questions/create', auth, createQuestion); // Add single question
router.post('/questions/upload', auth, upload.single('file'), uploadQuestions); // Bulk Upload CSV
router.get('/questions/:id', auth, getExamQuestions);   // Get questions for an exam

// 👇 NEW: RESET ROUTE (Deletes all questions for a specific exam)
router.delete('/questions/reset/:id', auth, deleteExamQuestions);

// --- RESULT ROUTES ---
router.post('/results/submit', auth, submitResult);     // Student submits score
router.get('/results', auth, getAllResults);            // Teacher sees all scores
router.get('/results/mine', auth, getMyResults);        // Student sees own history

module.exports = router;