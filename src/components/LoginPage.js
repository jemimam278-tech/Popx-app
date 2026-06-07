// components/LoginPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // For demo purposes, navigate to account page
    if (email && password) {
      navigate('/account');
    }
  };

  return (
    <div className="login-container">
      <div className="login-content">
      <h2 className="login-title">
  Signin to your
  <br />
  PopX account
</h2>      
<p className="login-subtitle">
  Lorem ipsum dolor sit amet,
  consectetur adipiscing elit.
</p>

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label className="input-label">Email Address</label>
            <input
              type="email"
              className="input-field"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label className="input-label">Password</label>
            <input
              type="password"
              className="input-field"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block login-btn">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;