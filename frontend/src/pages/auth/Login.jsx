import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login({ onLoginSuccess }) {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  
  const [status, setStatus] = useState({
    submitting: false,
    success: null,
    error: null
  });

  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, success: null, error: null });

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus({
          submitting: false,
          success: "Login successful! Redirecting...",
          error: null
        });
        
        // Save session details
        localStorage.setItem("token", result.token);
        localStorage.setItem("user", JSON.stringify(result.user));
        
        // Sync parent React state
        if (onLoginSuccess) {
          onLoginSuccess(result.token, result.user);
        }

        // Delay redirect slightly to show success feedback
        setTimeout(() => {
          navigate("/dashboard");
        }, 800);
      } else {
        setStatus({
          submitting: false,
          success: null,
          error: result.message || "Failed to log in. Please check your credentials."
        });
      }
    } catch (error) {
      console.error("Login submission error:", error);
      setStatus({
        submitting: false,
        success: null,
        error: "Failed to connect to authentication server. Please check your internet connection or verify the server is running."
      });
    }
  };

  return (
    <div className="auth-page login">
      <div className="auth-card">
        <div className="auth-header">
          <h5 className="tagline">SUBSCRIBER LOG IN</h5>
          <h2>Trade Aura Portal</h2>
          <span className="auth-line"></span>
          <p>Log in to access your premium SEBI registered research calls, technical analysis briefings, and expiry sheets.</p>
        </div>

        {status.success && (
          <div className="alert-box success">
            <span className="alert-icon">✓</span>
            <p>{status.success}</p>
          </div>
        )}

        {status.error && (
          <div className="alert-box error">
            <span className="alert-icon">⚠️</span>
            <p>{status.error}</p>
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="email">Email Address</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              required 
              placeholder="Enter registered email" 
              value={formData.email}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              name="password" 
              required 
              placeholder="Enter account password" 
              value={formData.password}
              onChange={handleInputChange}
            />
          </div>

          <button 
            type="submit" 
            className="btn-auth-submit"
            disabled={status.submitting}
          >
            {status.submitting ? "Verifying Credentials..." : "Log In"}
          </button>
        </form>

        <div className="auth-footer">
          <p>Don't have an active research subscription? <Link to="/register">Create an Account</Link></p>
          <div className="auth-compliance-note">
            SEBI Registration Analyst: <strong>INH000010292</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
