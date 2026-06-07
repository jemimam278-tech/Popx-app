// components/SignupPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SignupPage.css';

const SignupPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: true
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAgencyChange = (value) => {
    setFormData(prev => ({ ...prev, isAgency: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For demo, navigate to account page
    navigate('/account');
  };

  return (
    <div className="signup-container">
      <div className="signup-content">
<h2 className="signup-title">
  Create your
  <br />
  PopX account
</h2>        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label">
              Full Name <span className="required">*</span>
              </label>
            <input
              type="text"
              name="fullName"
              className="input-field"
              placeholder="Marry Doe"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label className="input-label">
              Phone number <span className="required">*</span>
              </label>
            <input
              type="tel"
              name="phoneNumber"
              className="input-field"
              placeholder="Marry Doe"
              value={formData.phoneNumber}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label className="input-label">Email address
              <span className="required">*</span>
            </label>
            <input
              type="email"
              name="email"
              className="input-field"
              placeholder="Marry Doe"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label className="input-label">Password
              <span className="required">*</span>
            </label>
            <input
              type="password"
              name="password"
              className="input-field"
              placeholder="Marry Doe"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label className="input-label">Company name</label>
            <input
              type="text"
              name="companyName"
              className="input-field"
              placeholder="Marry Doe"
              value={formData.companyName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="agency-group">
<p className="agency-title">
  Are you an Agency?<span className="required">*</span>
</p>            <
  div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name="agency"
                  checked={formData.isAgency === true}
                  onChange={() => handleAgencyChange(true)}
                />
                <span>Yes</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="agency"
                  checked={formData.isAgency === false}
                  onChange={() => handleAgencyChange(false)}
                />
                <span>No</span>
              </label>
            </div>
          </div>

          <button type="submit" className="signup-btn">
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignupPage;