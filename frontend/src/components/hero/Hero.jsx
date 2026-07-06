import React from "react"; 
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>SEBI-Registered Research for Smarter Trading</h1>
        <p>
          Empowering traders and investors with expert insights, 
          transparent research, and actionable strategies.
        </p>
        <div className="hero-buttons">
          <a href="/pricing" className="btn primary">Get Started</a>
          <a href="/services" className="btn secondary">View Services</a>
        </div>
      </div>
    </section>
  );
}
