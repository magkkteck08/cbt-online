import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const [exams, setExams] = useState([]);
  const [activeTab, setActiveTab] = useState('exams'); // Controls what we see
  
  // Form States
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [time, setTime] = useState(30);
  const [classLvl, setClassLvl] = useState('JSS1');
  const [newTeacherName, setNewTeacherName] = useState('');
  const [newTeacherEmail, setNewTeacherEmail] = useState('');
  const [newTeacherPass, setNewTeacherPass] = useState('');

  const navigate = useNavigate();
  const adminName = localStorage.getItem('userName') || 'Admin';

  useEffect(() => { fetchExams(); }, []);

  const fetchExams = async () => {
    const token = localStorage.getItem('token');
    try {
      const res = await axios.get('http://localhost:5000/api/admin/exams', { headers: { Authorization: token } });
      setExams(res.data);
    } catch (err) { console.error(err); }
  };

  const createExam = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      await axios.post('http://localhost:5000/api/admin/exams/create', 
        { title, description: desc, duration: time, classLevel: classLvl },
        { headers: { Authorization: token } }
      );
      alert('Exam Created Successfully! ✅');
      setTitle(''); setDesc(''); fetchExams();
    } catch (err) { alert('Failed to create exam'); }
  };

  const createTeacher = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/register', {
        name: newTeacherName, email: newTeacherEmail, password: newTeacherPass, role: 'admin', classLevel: 'General'
      });
      alert('Staff Account Created! 👤');
      setNewTeacherName(''); setNewTeacherEmail(''); setNewTeacherPass('');
    } catch (err) { alert('Error creating staff'); }
  };

  const resetQuestions = async (examId) => {
    if(!window.confirm("⚠️ Clear all questions for this exam?")) return;
    const token = localStorage.getItem('token');
    try {
      await axios.delete(`http://localhost:5000/api/admin/questions/reset/${examId}`, { headers: { Authorization: token } });
      alert("Questions reset.");
    } catch(err) { alert("Error"); }
  };

  const handleLogout = () => { localStorage.clear(); navigate('/'); };

  // --- STYLES ---
  const sidebarStyle = { width: '250px', background: '#1a1a2d', color: 'white', height: '100vh', padding: '20px', position: 'fixed' };
  const mainStyle = { marginLeft: '250px', padding: '40px', background: '#f4f6f9', minHeight: '100vh' };
  const navBtnStyle = (tab) => ({
    display: 'block', width: '100%', padding: '15px', textAlign: 'left', background: activeTab === tab ? '#007bff' : 'transparent',
    color: 'white', border: 'none', cursor: 'pointer', borderRadius: '8px', marginBottom: '10px', fontSize: '16px'
  });

  return (
    <div>
      {/* 🌑 SIDEBAR */}
      <div style={sidebarStyle}>
        <h2 style={{ color: '#fff', textAlign: 'center', marginBottom: '40px' }}>🏫 Admin Portal</h2>
        
        <button onClick={() => setActiveTab('exams')} style={navBtnStyle('exams')}>📝 Manage Exams</button>
        <button onClick={() => setActiveTab('staff')} style={navBtnStyle('staff')}>👤 Manage Staff</button>
        <button onClick={() => navigate('/results')} style={navBtnStyle('results')}>📊 View Results</button>
        
        <div style={{ marginTop: 'auto', paddingTop: '50px' }}>
          <button onClick={handleLogout} style={{ ...navBtnStyle('logout'), background: '#dc3545' }}>🚪 Logout</button>
        </div>
      </div>

      {/* ☀️ MAIN CONTENT */}
      <div style={mainStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h1 style={{ margin: 0 }}>Welcome, {adminName}</h1>
          <span style={{ background: '#fff', padding: '10px 20px', borderRadius: '20px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
            📅 {new Date().toLocaleDateString()}
          </span>
        </div>

        {/* STATS ROW */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '40px' }}>
          <div className="card" style={{ borderLeft: '5px solid #007bff' }}>
            <h3>{exams.length}</h3>
            <p>Total Exams</p>
          </div>
          <div className="card" style={{ borderLeft: '5px solid #28a745' }}>
            <h3>Active</h3>
            <p>System Status</p>
          </div>
          <div className="card" style={{ borderLeft: '5px solid #ffc107' }}>
            <h3>Admin</h3>
            <p>Your Role</p>
          </div>
        </div>

        {/* 📝 TAB: EXAMS */}
        {activeTab === 'exams' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '30px' }}>
            {/* Create Form */}
            <div className="card">
              <h3>➕ New Exam</h3>
              <form onSubmit={createExam} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <input type="text" placeholder="Subject Title" value={title} onChange={e => setTitle(e.target.value)} required />
                <input type="text" placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} />
                <select value={classLvl} onChange={e => setClassLvl(e.target.value)}>
                  {['JSS1','JSS2','JSS3','SS1','SS2','SS3'].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <input type="number" placeholder="Duration (Minutes)" value={time} onChange={e => setTime(e.target.value)} required />
                <button type="submit" style={{ background: '#007bff', color: 'white', padding: '10px', border: 'none', borderRadius: '5px' }}>Create</button>
              </form>
            </div>

            {/* Exam List */}
            <div className="card">
              <h3>📂 Existing Exams</h3>
              {exams.map(exam => (
                <div key={exam._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '15px', borderBottom: '1px solid #eee', alignItems: 'center' }}>
                  <div>
                    <strong>{exam.title}</strong> <span style={{ fontSize: '12px', background: '#e3f2fd', padding: '2px 8px', borderRadius: '10px' }}>{exam.classLevel}</span>
                  </div>
                  <div>
                    <button onClick={() => resetQuestions(exam._id)} title="Reset Questions" style={{ marginRight: '10px', background: 'none', border: 'none', cursor: 'pointer' }}>🗑️</button>
                    <button onClick={() => navigate(`/add-question/${exam._id}`)} style={{ background: '#28a745', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', fontSize:'12px' }}>+ Questions</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 👤 TAB: STAFF */}
        {activeTab === 'staff' && (
          <div className="card" style={{ maxWidth: '500px' }}>
            <h3>👤 Register New Teacher</h3>
            <p style={{ color: '#666', marginBottom: '20px' }}>Create an account for a colleague. They will have full admin access.</p>
            <form onSubmit={createTeacher} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <input type="text" placeholder="Full Name" value={newTeacherName} onChange={e => setNewTeacherName(e.target.value)} required />
              <input type="email" placeholder="Email Address" value={newTeacherEmail} onChange={e => setNewTeacherEmail(e.target.value)} required />
              <input type="password" placeholder="Set Password" value={newTeacherPass} onChange={e => setNewTeacherPass(e.target.value)} required />
              <button type="submit" style={{ background: '#6610f2', color: 'white', padding: '12px', border: 'none', borderRadius: '5px' }}>Create Account</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;