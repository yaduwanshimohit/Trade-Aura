import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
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

    // Client-side validations
    if (formData.password !== formData.confirmPassword) {
      return setStatus({
        submitting: false,
        success: null,
        error: "Passwords do not match. Please verify your entries."
      });
    }

    if (formData.password.length < 6) {
      return setStatus({
        submitting: false,
        success: null,
        error: "Password must be at least 6 characters long."
      });
    }

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password
        })
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus({
          submitting: false,
          success: result.message,
          error: null
        });
        
        // Clear form
        setFormData({
          name: "",
          email: "",
          password: "",
          confirmPassword: ""
        });

        // Redirect to Login Page
        setTimeout(() => {
          navigate("/login");
        }, 1500);
      } else {
        setStatus({
          submitting: false,
          success: null,
          error: result.message || "Failed to register user. Please try again."
        });
      }
    } catch (error) {
      console.error("Register submission error:", error);
      setStatus({
        submitting: false,
        success: null,
        error: "Failed to connect to authentication server. Please check your internet connection or verify the server is running."
      });
    }
  };

  return (
    <div className="auth-page register">
      <div className="auth-card">
        <div className="auth-header">
          <h5 className="tagline">SUBSCRIBER SIGN UP</h5>
          <h2>Create Account</h2>
          <span className="auth-line"></span>
          <p>Register to unlock premium research indices analysis, momentum breakouts, and HNI trading calls.</p>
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
            <label htmlFor="name">Full Name</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              required 
              placeholder="Enter your name" 
              value={formData.name}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="email">Email Address</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              required 
              placeholder="Enter email address" 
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
              placeholder="Create account password" 
              value={formData.password}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input 
              type="password" 
              id="confirmPassword" 
              name="confirmPassword" 
              required 
              placeholder="Confirm account password" 
              value={formData.confirmPassword}
              onChange={handleInputChange}
            />
          </div>

          <button 
            type="submit" 
            className="btn-auth-submit"
            disabled={status.submitting}
          >
            {status.submitting ? "Creating Account..." : "Register"}
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have an active subscription? <Link to="/login">Log In</Link></p>
          <div className="auth-compliance-note">
            SEBI Registration Analyst: <strong>INH000010292</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
