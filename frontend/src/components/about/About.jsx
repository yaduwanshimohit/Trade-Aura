import React from "react";
import "./About.css";

export default function About() {
  return (
    <section className="about">
      <div className="about-container">
        {/* Left Section */}
        <div className="about-text">
          <h2>About Us</h2>
          <p>
            We are a SEBI-registered research and trading advisory firm, providing 
            reliable stock market insights, intraday tips, and long-term strategies 
            tailored for both beginners and experienced traders.
          </p>

          <div className="credentials">
            <h3>Credentials</h3>
            <ul>
              <li><strong>SEBI Reg. No:</strong> INH000012345</li>
              <li><strong>GST No:</strong> 23ABCDE1234F1Z5</li>
              <li><strong>Experience:</strong> 10+ Years in Stock Market Research</li>
            </ul>
          </div>

          <div className="team">
            <h3>Our Team</h3>
            <p>
              Our core team consists of seasoned analysts, financial experts, 
              and market strategists with a strong track record of guiding 
              clients toward informed and profitable decisions.
            </p>
          </div>
        </div>

        {/* Right Section - Image/Illustration */}
        <div className="about-image">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" 
            alt="Team Illustration" 
          />
        </div>
      </div>
    </section>
  );
}
