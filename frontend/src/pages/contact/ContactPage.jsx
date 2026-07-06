import React, { useState, useEffect } from "react";
import "./ContactPage.css";

export default function ContactPage({ auth }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  // Pre-fill subscriber data if logged in
  useEffect(() => {
    if (auth && auth.user) {
      setFormData(prev => ({
        ...prev,
        name: auth.user.name || "",
        email: auth.user.email || ""
      }));
    }
  }, [auth]);
  
  const [status, setStatus] = useState({
    submitting: false,
    success: null,
    error: null
  });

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
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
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
          phone: "",
          subject: "",
          message: ""
        });
      } else {
        setStatus({
          submitting: false,
          success: null,
          error: result.message || "Something went wrong. Please try again later."
        });
      }
    } catch (error) {
      console.error("Error submitting contact form:", error);
      setStatus({
        submitting: false,
        success: null,
        error: "Failed to connect to the backend server. Please verify the API server is running on port 5000."
      });
    }
  };

  return (
    <div className="contact-page">
      {/* Banner */}
      <section className="contact-banner">
        <h5 className="banner-tagline">GET IN TOUCH</h5>
        <h1>Contact Our Support</h1>
        <span className="banner-line"></span>
        <p>
          Have questions about our SEBI research recommendations, pricing plans, or need support? Drop us a line and our analysts will respond.
        </p>
      </section>

      {/* Main Container */}
      <div className="contact-container">
        
        {/* Left Side: Contact Information */}
        <div className="contact-info-panel">
          <h2>Contact Information</h2>
          <span className="panel-line"></span>
          <p className="info-desc">
            We are here to assist you with any market advisory queries or regulatory redressal questions.
          </p>

          <div className="info-details-list">
            {auth && auth.token && (
              <div className="premium-support-card">
                <span className="premium-support-star">⭐ PRIORITY ADVISORY SUPPORT</span>
                <h4>VIP Escalation Active</h4>
                <p>Welcome back, <strong>{auth.user?.name}</strong>! Your ticket receives immediate attention.</p>
                <p className="vip-support-info">RM Line: <strong>+91 8878887102 (Ext: 99)</strong></p>
                <p className="vip-support-info">Priority Support: <strong>priority@tradeaura.in</strong></p>
              </div>
            )}

            <div className="info-card">
              <span className="info-icon">📍</span>
              <div>
                <h4>Registered Office</h4>
                <p>201, Plot no 345-346, Scheme No 54 PU4, AB Road, Indore, MP - 452010</p>
              </div>
            </div>

            <div className="info-card">
              <span className="info-icon">✉️</span>
              <div>
                <h4>Email Support</h4>
                <p>support@tradeaura.in</p>
              </div>
            </div>

            <div className="info-card">
              <span className="info-icon">📞</span>
              <div>
                <h4>Call Support</h4>
                <p>+91 8878887102</p>
              </div>
            </div>

            <div className="info-card">
              <span className="info-icon">⏰</span>
              <div>
                <h4>Working Hours</h4>
                <p>Monday - Friday: 9:00 AM - 6:00 PM IST</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form Submission */}
        <div className="contact-form-panel">
          <h2>Send Us a Message</h2>
          <span className="panel-line"></span>

          {status.success && (
            <div className="alert-message success">
              <span className="alert-icon">✓</span>
              <p>{status.success}</p>
            </div>
          )}

          {status.error && (
            <div className="alert-message error">
              <span className="alert-icon">⚠️</span>
              <p>{status.error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="premium-contact-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  required 
                  placeholder="Your Name" 
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  required 
                  placeholder="Your Email" 
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone" 
                  placeholder="Your Phone Number" 
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject" 
                  placeholder="Inquiry Subject" 
                  value={formData.subject}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-group msg-group">
              <label htmlFor="message">Your Message *</label>
              <textarea 
                id="message" 
                name="message" 
                rows="5" 
                required 
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleInputChange}
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="btn-submit-contact"
              disabled={status.submitting}
            >
              {status.submitting ? "Sending Request..." : "Submit Inquiry"}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
