import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const TakeExam = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      try {
        const qRes = await axios.get(`http://localhost:5000/api/admin/questions/${id}`, { headers: { Authorization: token } });
        setQuestions(qRes.data);

        // Fetch exam details for timer
        const eRes = await axios.get('http://localhost:5000/api/admin/exams', { headers: { Authorization: token } });
        const thisExam = eRes.data.find(e => e._id === id);
        if (thisExam) setTimeLeft(thisExam.duration * 60);
      } catch (err) { alert('Error loading exam'); }
    };
    fetchData();
  }, [id]);

  // Timer Logic
  useEffect(() => {
    if (timeLeft === 0) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          submitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleOptionClick = (option) => {
    setAnswers({ ...answers, [currentQ]: option });
  };

  const submitExam = async () => {
    let score = 0;
    questions.forEach((q, index) => {
      if (answers[index] === q.answer) score++;
    });

    const token = localStorage.getItem('token');
    try {
      await axios.post('http://localhost:5000/api/admin/results/submit', 
        { examId: id, score, totalQuestions: questions.length },
        { headers: { Authorization: token } }
      );
      alert(`Exam Submitted! Your Score: ${score}/${questions.length}`);
      navigate('/student-dashboard');
    } catch (err) { alert('Submission Failed'); }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (questions.length === 0) return <div style={{textAlign:'center', marginTop:'50px'}}>Loading Questions...</div>;

  return (
    <div style={{ display: 'flex', height: '100vh', background: '#f4f6f9' }}>
      
      {/* 🟢 MAIN EXAM AREA (Left) */}
      <div style={{ flex: 3, padding: '40px' }}>
        <div className="card" style={{ height: '80%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>
            <h2>Question {currentQ + 1} of {questions.length}</h2>
            <h2 style={{ color: timeLeft < 60 ? 'red' : '#007bff' }}>⏱ {formatTime(timeLeft)}</h2>
          </div>

          <p style={{ fontSize: '22px', fontWeight: 'bold', marginBottom: '30px' }}>
            {questions[currentQ].question}
          </p>

          <div style={{ display: 'grid', gap: '15px' }}>
            {questions[currentQ].options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleOptionClick(opt)}
                style={{
                  padding: '15px',
                  textAlign: 'left',
                  background: answers[currentQ] === opt ? '#d1e7dd' : 'white',
                  border: answers[currentQ] === opt ? '2px solid #198754' : '1px solid #ccc',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '16px'
                }}
              >
                {opt}
              </button>
            ))}
          </div>

          <div style={{ marginTop: 'auto', paddingTop: '30px', display: 'flex', justifyContent: 'space-between' }}>
            <button 
              disabled={currentQ === 0} 
              onClick={() => setCurrentQ(currentQ - 1)}
              style={{ padding: '10px 20px', cursor: currentQ === 0 ? 'not-allowed' : 'pointer' }}
            >
              ⬅ Previous
            </button>
            
            {currentQ === questions.length - 1 ? (
              <button onClick={submitExam} style={{ background: '#dc3545', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '5px' }}>
                Finish & Submit 🏁
              </button>
            ) : (
              <button onClick={() => setCurrentQ(currentQ + 1)} style={{ background: '#007bff', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '5px' }}>
                Next ➡
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 🔵 QUESTION NAVIGATOR (Right Sidebar) */}
      <div style={{ flex: 1, background: 'white', borderLeft: '1px solid #ddd', padding: '20px', overflowY: 'auto' }}>
        <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>Exam Map</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
          {questions.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentQ(index)}
              style={{
                padding: '10px',
                background: currentQ === index ? '#007bff' : (answers[index] ? '#28a745' : '#e9ecef'), // Blue if active, Green if answered
                color: (currentQ === index || answers[index]) ? 'white' : 'black',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              {index + 1}
            </button>
          ))}
        </div>
        <div style={{ marginTop: '30px', fontSize: '12px', color: '#666' }}>
          <p><span style={{display:'inline-block', width:'10px', height:'10px', background:'#28a745', marginRight:'5px'}}></span> Answered</p>
          <p><span style={{display:'inline-block', width:'10px', height:'10px', background:'#007bff', marginRight:'5px'}}></span> Current</p>
          <p><span style={{display:'inline-block', width:'10px', height:'10px', background:'#e9ecef', marginRight:'5px'}}></span> Not Visited</p>
        </div>
      </div>

    </div>
  );
};

export default TakeExam;