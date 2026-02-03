import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      
      // Security Check: Is this person actually an Admin?
      if (res.data.user.role !== 'admin') {
        alert('⛔ Access Denied: Students cannot login here.');
        return;
      }

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', 'admin');
      alert('Welcome, Teacher!');
      navigate('/admin-dashboard');

    } catch (err) {
      alert('Invalid Credentials');
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'linear-gradient(135deg, #007bff 0%, #00d2ff 100%)' }}>
      <div className="card" style={{ width: '350px', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '20px' }}>👨‍🏫 Staff Login</h2>
        <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input type="email" placeholder="Staff Email" value={email} onChange={e => setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
          <button type="submit" style={{ padding: '12px', background: '#2c3e50', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
            Login to Portal
          </button>
        </form>
        <p style={{ marginTop: '15px', fontSize: '12px', color: '#666' }}>Authorized Personnel Only</p>
      </div>
    </div>
  );
};

export default AdminLogin;