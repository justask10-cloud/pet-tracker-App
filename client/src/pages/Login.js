import React, { useState } from 'react';
import api from '../utils/api';
import Layout from '../components/Layout';
import { useNavigate } from 'react-router-dom';

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '' });  // username here
  const [error, setError] = useState('');

  const handleChange = e => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/users/login', {
        username: formData.username,  // send username
        password: formData.password,
      });
      localStorage.setItem('token', res.data.token);
      if (onLogin) onLogin(res.data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials');
    }
  };

  return (
    <Layout>
      <h2>Login</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"  // changed from email to text
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
          className="input"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          className="input"
        />
        <button type="submit" className="btn">Login</button>
      </form>
    </Layout>
  );
};

export default Login;
