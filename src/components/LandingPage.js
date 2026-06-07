// components/LandingPage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <div className="landing-content">
        <h1 className="brand-title">Welcome to PopX</h1>
        <p className="brand-description">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
        
        <div className="button-group">
          <button 
            className="btn btn-primary btn-block"
            onClick={() => navigate('/signup')}
          >
            Create Account
          </button>
          <button 
            className="btn btn-secondary btn-block"
            onClick={() => navigate('/login')}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;