import React from "react";
import { Link } from "react-router-dom";
import "./AboutPage.css";

export default function AboutPage({ auth }) {
  const isLoggedIn = auth && auth.token;

  return (
    <div className="about-page">
      {/* Banner */}
      <section className="about-banner">
        <h5 className="banner-tagline">WHO WE ARE</h5>
        <h1>Trade Aura Research</h1>
        <span className="banner-line"></span>
        <p>
          A SEBI-registered research analyst firm committed to providing objective, data-driven technical analysis and derivative strategies for active market participants.
        </p>
      </section>

      {isLoggedIn && (
        <section className="premium-about-section">
          <div className="premium-about-bulletin">
            <span className="bulletin-badge">📝 SUBSCRIBER BULLETIN</span>
            <h3>Personalized Research Analyst Briefing</h3>
            <p>
              Welcome back, <strong>{auth.user?.name}</strong>! Weekly options volume profiles indicate strong accumulation zones for index contracts near key technical supports. Ensure your stop-loss targets are synced automatically with terminal orders.
            </p>
            <Link to="/dashboard" className="btn-bulletin-dashboard">
              Check Active Market Recommendations →
            </Link>
          </div>
        </section>
      )}

      {/* Corporate Story & Mission */}
      <section className="about-profile">
        <div className="profile-container">
          <div className="profile-text">
            <h2>Empowering Traders with Analytical Discipline</h2>
            <p>
              Trade Aura Research was founded with a single mission: to demystify market movements and deliver actionable research recommendations that help retail and institutional traders manage risk effectively. 
            </p>
            <p>
              We believe that trading is not about predicting the future, but about identifying high-probability setups, understanding volume structures, and executing with strict risk-to-reward ratios. We focus on transparency, objectivity, and regulatory compliance in every research call we publish.
            </p>
          </div>
          <div className="profile-stats-grid">
            <div className="stat-card">
              <span className="stat-num">10+</span>
              <span className="stat-label">Years Analyst Experience</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">50K+</span>
              <span className="stat-label">Clients Guided</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">100%</span>
              <span className="stat-label">SEBI Registered</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">250+</span>
              <span className="stat-label">Weekly Research Reports</span>
            </div>
          </div>
        </div>
      </section>

      {/* Research Methodology */}
      <section className="about-methodology">
        <div className="methodology-title">
          <h2>Our Core Research Methodology</h2>
          <span className="banner-line"></span>
          <p>We combine multiple technical dimensions to generate trading signals with defined stop-losses and clear target expectations.</p>
        </div>

        <div className="methodology-grid">
          <div className="method-card">
            <div className="method-icon">📊</div>
            <h3>Price Action & Volume Profiles</h3>
            <p>
              We study structural market breakouts, candlestick formations, support/resistance zones, and institutional volume clusters to confirm valid breakout trends.
            </p>
          </div>
          <div className="method-card">
            <div className="method-icon">📈</div>
            <h3>Derivative Data Analytics</h3>
            <p>
              We track real-time Options Open Interest (OI) build-up, Put-Call Ratios (PCR), and Options Max Pain levels to locate key support/resistance boundaries in Nifty & Bank Nifty.
            </p>
          </div>
          <div className="method-card">
            <div className="method-icon">🛡️</div>
            <h3>Strict Capital Protection</h3>
            <p>
              Every recommendation features a predefined entry range, clear profit targets, and a mandatory stop-loss. We advocate strict capital allocation limits per trade.
            </p>
          </div>
        </div>
      </section>

      {/* Legal Credentials Registry */}
      <section className="about-credentials">
        <div className="credentials-card">
          <h2>Official SEBI Registry Profile</h2>
          <span className="card-line"></span>
          <p>
            In compliance with SEBI (Research Analysts) Regulations, 2014, our legal credentials and registration parameters are listed below:
          </p>

          <div className="cred-details">
            <div className="cred-row">
              <span>Registered Entity Name</span>
              <strong>Trade Aura Research</strong>
            </div>
            <div className="cred-row">
              <span>Registration Status</span>
              <strong className="gold-text">SEBI Registered Research Analyst</strong>
            </div>
            <div className="cred-row">
              <span>SEBI Registration Number</span>
              <strong className="gold-text">INH000010292</strong>
            </div>
            <div className="cred-row">
              <span>GST Registration Number</span>
              <strong>23CHSPR2409F1Z9</strong>
            </div>
            <div className="cred-row">
              <span>Registered Office Address</span>
              <strong>201, Plot no 345-346, Scheme No 54 PU4, AB Road, Indore, MP - 452010</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="about-cta">
        <h2>Start Trading with Backed Research</h2>
        <p>Explore our active stock cash, derivatives futures, and options advisory subscriptions.</p>
        <div className="cta-buttons">
          <Link to="/services" className="btn-cta primary">Our Services</Link>
          <Link to="/pricing" className="btn-cta secondary">Advisory Pricing</Link>
        </div>
      </section>
    </div>
  );
}
