import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', formData);
      
      // 1. Save Token & Info
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.user.role);
      localStorage.setItem('userName', res.data.user.name);
      localStorage.setItem('studentClass', res.data.user.classLevel);

      // 2. SMART REDIRECT 🔀
      if (res.data.user.role === 'admin') {
        navigate('/admin-dashboard'); // Teachers go here
      } else {
        navigate('/student-dashboard'); // Students go here
      }

    } catch (err) {
      alert('Invalid Credentials');
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#eef2f3' }}>
      <div className="card" style={{ width: '350px', padding: '40px' }}>
        <h2 style={{ textAlign: 'center', color: '#333' }}>🔐 Login</h2>
        <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input type="email" placeholder="Email" onChange={e => setFormData({...formData, email: e.target.value})} required />
          <input type="password" placeholder="Password" onChange={e => setFormData({...formData, password: e.target.value})} required />
          <button type="submit" style={{ padding: '12px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px' }}>Login</button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '15px' }}>
          Student? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;