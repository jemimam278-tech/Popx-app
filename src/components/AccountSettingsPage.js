// components/AccountSettingsPage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './AccountSettingsPage.css';

// Real profile image URL (Unsplash - professional woman portrait)
const PROFILE_IMAGE_URL = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face&auto=format';

const AccountSettingsPage = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="account-container">

      <div className="account-title">
        Account Settings
      </div>

      <div className="account-card">

        <div className="account-header">

          <div className="avatar-wrapper">
            <img 
              src={PROFILE_IMAGE_URL} 
              alt="Marry Doe profile" 
              className="avatar-image"
            />
            <div className="camera-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                <circle cx="12" cy="13" r="4"/>
              </svg>
            </div>
          </div>

          <div>
            <div className="account-name">
              Marry Doe
            </div>
            <div className="account-email">
              Marry@gmail.com
            </div>
          </div>

        </div>

        <div className="account-description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing
          Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut
          Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </div>

      </div>

      <div className="divider"></div>

      <div className="logout-wrapper">
        <button className="btn btn-secondary btn-block logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="bottom-divider"></div>

    </div>
  );
};

export default AccountSettingsPage;