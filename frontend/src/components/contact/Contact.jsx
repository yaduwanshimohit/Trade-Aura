import React from "react";
import "./Contact.css";
import { FaBinoculars, FaBriefcase, FaCogs, FaRocket } from "react-icons/fa";
export default function ContactSection() {
    const steps = [
    { id: 1, title: "REQUIREMENT", icon: <FaBinoculars />, color: "blue" },
    { id: 2, title: "SELECTION", icon: <FaBriefcase />, color: "green" },
    { id: 3, title: "PLANNING", icon: <FaCogs />, color: "orange" },
    { id: 4, title: "EXECUTION", icon: <FaRocket />, color: "red" },
  ];
  return (
    <div>
<section className="steps-section">
      <h2 className="steps-title">
        <span className="title-line"></span> Working Steps We Follow
      </h2>

      <div className="steps-container">
        {steps.map((step) => (
          <div key={step.id} className={`step-card ${step.color}`}>
            <div className="circle">
              <span className="step-number">{step.id}</span>
              <div className="icon">{step.icon}</div>
            </div>
            <p className="step-text">{step.title}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="contact-section">
      <div className="contact-overlay">
        <div className="contact-container">
          <p className="subtitle">TRY OUR SERVICE</p>
          <h2 className="title">Drop Us a Line</h2>

          <form className="contact-form">
            <div className="form-row">
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Email address" required />
            </div>
            <div className="form-row">
              <input type="text" placeholder="Phone" />
              <input type="text" placeholder="Subject" />
            </div>
            <textarea placeholder="Message" rows="5" required></textarea>
            <button type="submit" className="submit-btn">
              REQUEST ESTIMATE
            </button>
          </form>
        </div>
      </div>
    </section>
    </div>
  );
}
