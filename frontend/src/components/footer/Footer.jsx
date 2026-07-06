import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Company Info */}
        <div className="footer-col company">
          <div className="footer-logo-text">Trade Aura</div>
          <p><strong>SEBI REGISTRATION - INH000010292</strong></p>
          <p><strong>GST Number - 23CHSPR2409F1Z9</strong></p>
          <p className="footer-desc">
            Trade Aura Research is a SEBI registered Research Analyst. We comprise a team of highly
            skilled professionals with vast experience in stock market research, technical analysis, and risk management.
          </p>
          <p className="contact-info">
            <span className="info-item">📍 201, Plot no 345-346, Scheme No 54 PU4, AB Road, Indore, MP</span>
            <span className="info-item">✉️ support@tradeaura.in</span>
            <span className="info-item">📞 +91 8878887102</span>
          </p>
        </div>

        {/* Useful Links */}
        <div className="footer-col">
          <h3>Useful Links</h3>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/pricing">Pricing Plans</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/compliance">Compliance & Disclosures</Link></li>
          </ul>
        </div>

        {/* What We Do */}
        <div className="footer-col">
          <h3>Segments</h3>
          <ul>
            <li>Stock Cash Tips</li>
            <li>Stock Futures</li>
            <li>Stock Options</li>
            <li>Nifty Future & Options</li>
            <li>BankNifty F&O</li>
            <li>Commodity Trading</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer-col newsletter">
          <h3>Newsletter</h3>
          <p>Subscribe to receive our latest insights and market analyses.</p>
          <form onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Email address" required />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Trade Aura Research. All rights reserved.</p>
        <p className="disclaimer-text">
          Investment in securities market are subject to market risks. Read all the related documents carefully before investing.
        </p>
      </div>
    </footer>
  );
}

