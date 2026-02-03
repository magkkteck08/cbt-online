import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  // 👇 SECURITY FIX: Change this back to 'student'
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    password: '', 
    role: 'student', // 🔒 LOCKED: Everyone becomes a Student
    classLevel: 'JSS1' 
  });
  
  const navigate = useNavigate();
  const { name, email, password, classLevel } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/register', formData);
      alert('Registration Successful! Please Login.');
      navigate('/');
    } catch (err) {
      alert('Error registering. Email might be taken.');
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#eef2f3' }}>
      <div className="card" style={{ width: '350px', padding: '40px' }}>
        <h2 style={{ textAlign: 'center', color: '#007bff' }}>🎓 Student Registration</h2>
        <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          
          <input type="text" placeholder="Full Name" name="name" value={name} onChange={onChange} required />
          <input type="email" placeholder="Email Address" name="email" value={email} onChange={onChange} required />
          <input type="password" placeholder="Password" name="password" value={password} onChange={onChange} required />
          
          <label style={{ fontSize: '14px', fontWeight: 'bold', color: '#666' }}>Select Class:</label>
          <select name="classLevel" value={classLevel} onChange={onChange}>
            <option value="JSS1">JSS 1</option>
            <option value="JSS2">JSS 2</option>
            <option value="JSS3">JSS 3</option>
            <option value="SS1">SS 1</option>
            <option value="SS2">SS 2</option>
            <option value="SS3">SS 3</option>
          </select>

          <button type="submit" style={{ padding: '12px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px', fontWeight: 'bold' }}>
            Register
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '15px' }}>
          Already have an account? <Link to="/">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;