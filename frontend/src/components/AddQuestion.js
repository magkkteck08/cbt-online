import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';


const AddQuestion = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();
  
  // Manual Form States
  const [question, setQuestion] = useState('');
  const [optionA, setOptionA] = useState('');
  const [optionB, setOptionB] = useState('');
  const [optionC, setOptionC] = useState('');
  const [optionD, setOptionD] = useState('');
  const [correctOption, setCorrectOption] = useState('');
  
  // CSV Upload State
  const [file, setFile] = useState(null);

  // 1. Handle CSV Upload
  const handleFileUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert('Please select a CSV file first');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('examId', id); // Attach Exam ID

    const token = localStorage.getItem('token');

    try {
      // Send file to Backend
      const res = await axios.post('http://localhost:5000/api/admin/questions/upload', formData, {
        headers: { 
          Authorization: token,
          'Content-Type': 'multipart/form-data' 
        }
      });
      alert(res.data.msg); // "Successfully added X questions!"
      navigate('/admin-dashboard'); 
    } catch (err) {
      alert('Error uploading file');
      console.error(err);
    }
  };

  // 2. Handle Manual Add
  const handleManualAdd = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const options = [optionA, optionB, optionC, optionD];
    try {
      await axios.post('http://localhost:5000/api/admin/questions/create',
        { examId: id, question, options, answer: correctOption },
        { headers: { Authorization: token } }
      );
      alert('Question Added!');
      setQuestion(''); setOptionA(''); setOptionB(''); setOptionC(''); setOptionD(''); setCorrectOption('');
    } catch (err) {
      alert('Error adding question');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto' }}>
      <button onClick={() => navigate('/admin-dashboard')}>← Back</button>
      <h2>Add Questions</h2>

      {/* --- 👇 BLUE BOX FOR CSV UPLOAD 👇 --- */}
      <div style={{ background: '#e3f2fd', padding: '20px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #90caf9' }}>
        <h3>📂 Bulk Upload (CSV)</h3>
        <p style={{ fontSize: '12px', color: '#555' }}>
          <strong>Format:</strong> question, optionA, optionB, optionC, optionD, answer
        </p>
        <form onSubmit={handleFileUpload}>
          <input 
            type="file" 
            accept=".csv" 
            onChange={e => setFile(e.target.files[0])} 
            required 
          />
          <button type="submit" style={{ background: '#007bff', color: 'white', border: 'none', padding: '8px 15px', cursor: 'pointer', marginLeft: '10px', borderRadius: '4px' }}>
            Upload CSV
          </button>
        </form>
      </div>
      {/* ------------------------------------------------ */}

      <hr />

      {/* --- SECTION 2: MANUAL ADD --- */}
      <h3>✍️ Or Add Manually</h3>
      <form onSubmit={handleManualAdd} style={{ background: '#f4f4f4', padding: '20px', borderRadius: '8px' }}>
         <div style={{ marginBottom: '10px' }}>
           <input type="text" placeholder="Question" value={question} onChange={e => setQuestion(e.target.value)} required style={{ width: '100%', padding: '8px' }} />
         </div>
         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px' }}>
           <input type="text" placeholder="Option A" value={optionA} onChange={e => setOptionA(e.target.value)} required style={{ padding: '8px' }}/>
           <input type="text" placeholder="Option B" value={optionB} onChange={e => setOptionB(e.target.value)} required style={{ padding: '8px' }}/>
           <input type="text" placeholder="Option C" value={optionC} onChange={e => setOptionC(e.target.value)} required style={{ padding: '8px' }}/>
           <input type="text" placeholder="Option D" value={optionD} onChange={e => setOptionD(e.target.value)} required style={{ padding: '8px' }}/>
         </div>
         <input type="text" placeholder="Correct Answer" value={correctOption} onChange={e => setCorrectOption(e.target.value)} required style={{ width: '100%', marginBottom: '10px', padding: '8px' }} />
         <button type="submit" style={{ background: '#28a745', color: 'white', padding: '10px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Save Question</button>
      </form>
    </div>
  );
};

export default AddQuestion;