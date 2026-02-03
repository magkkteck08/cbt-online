import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import AdminDashboard from './components/AdminDashboard';
import AddQuestion from './components/AddQuestion'; // 👈 Make sure this is here!
import StudentDashboard from './components/StudentDashboard';
import TakeExam from './components/TakeExam';
import ExamResults from './components/ExamResults';
import AdminLogin from './components/AdminLogin';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        
        {/* 👇 THIS IS THE CRITICAL LINE FOR THE CSV PAGE */}
        <Route path="/add-question/:id" element={<AddQuestion />} />

        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/take-exam/:id" element={<TakeExam />} />
        <Route path="/results" element={<ExamResults />} />
      </Routes>
    </Router>
  );
}

export default App;