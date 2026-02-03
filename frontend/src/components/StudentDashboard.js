import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const StudentDashboard = () => {
  const [exams, setExams] = useState([]);
  const navigate = useNavigate();
  
  const studentName = localStorage.getItem('userName');
  const studentClass = localStorage.getItem('studentClass');

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      try {
        // 1. Get All Exams
        const examRes = await axios.get('http://localhost:5000/api/admin/exams', {
          headers: { Authorization: token }
        });

        // 2. Get My Results
        const resultRes = await axios.get('http://localhost:5000/api/admin/results/mine', {
          headers: { Authorization: token }
        });

        const takenIds = resultRes.data.map(r => r.examId);

        // 3. Filter: Match Class AND Remove Taken Exams
        const availableExams = examRes.data.filter(exam => 
          (exam.classLevel === studentClass || exam.classLevel === 'General') && 
          !takenIds.includes(exam._id) // 👈 This hides completed exams
        );

        setExams(availableExams);

      } catch (err) {
        console.error('Error fetching data');
      }
    };
    fetchData();
  }, [studentClass]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: 'auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <div>
          <h1 style={{ margin: 0 }}>👋 Hi, {studentName}</h1>
          <p style={{ color: '#666', marginTop: '5px' }}>Class: <strong>{studentClass}</strong></p>
        </div>
        <button onClick={handleLogout} style={{ background: '#fff0f0', color: '#dc3545', border: '1px solid #dc3545', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}>
          Logout
        </button>
      </div>

      <h3>📝 Exams To Do</h3>
      
      {exams.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '50px', background: 'white', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
          <h2>🎉 You're all caught up!</h2>
          <p style={{ color: '#666' }}>No pending exams for {studentClass}.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '20px' }}>
          {exams.map((exam) => (
            <div key={exam._id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ margin: '0 0 5px' }}>{exam.title}</h3>
                <p style={{ color: '#666', margin: 0 }}>⏱ {exam.duration} Minutes • {exam.description}</p>
              </div>
              
              <button 
                onClick={() => navigate(`/take-exam/${exam._id}`)}
                style={{ background: '#007bff', color: 'white', border: 'none', padding: '12px 25px', fontSize: '16px', cursor: 'pointer', borderRadius: '30px', fontWeight:'bold' }}
              >
                Start Exam ➤
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;