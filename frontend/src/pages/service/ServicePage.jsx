import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./ServicePage.css";

const servicesDetails = [
  {
    id: "cash",
    title: "Stock Cash (Equity)",
    subtitle: "Intraday Momentum Trading",
    description: "Designed for traders seeking short-term momentum opportunities in highly liquid NSE shares. Recommendations are generated based on intraday breakouts, volume spikes, and moving average crossovers.",
    capital: "₹50,000 - ₹1,00,000",
    frequency: "1 - 2 recommendations daily",
    risk: "Moderate",
    target: "1% - 2% per trade",
    stoploss: "0.5% - 1% per trade",
    delivery: "Instant WhatsApp & Telegram Alerts",
    suitability: "Suitable for traders who can actively monitor the market during market hours and maintain discipline with stop-loss orders."
  },
  {
    id: "futures",
    title: "Stock Futures (F&O)",
    subtitle: "Leveraged Momentum Plays",
    description: "Tailored for high-risk appetite traders trading leveraged futures contracts of Mid-cap and Large-cap NSE companies. Focuses on strong swing trends and positional breakouts.",
    capital: "₹1,50,000 - ₹2,50,000",
    frequency: "1 recommendation daily",
    risk: "High",
    target: "2% - 4% per trade",
    stoploss: "1% - 1.5% per trade",
    delivery: "Instant SMS & Telegram Alerts",
    suitability: "Suitable for experienced traders with sufficient capital buffer to manage leveraged contract margins and overnight risk."
  },
  {
    id: "options",
    title: "Stock Options (Buying/Selling)",
    subtitle: "Volatility & Breakout Strategies",
    description: "Focuses on option calls in high-momentum stocks. We specialize in option buying for rapid breakouts and option spreads (hedged selling) to leverage time-decay benefits.",
    capital: "₹75,000 - ₹1,50,000",
    frequency: "1 - 2 recommendations daily",
    risk: "High",
    target: "20% - 40% on option premium",
    stoploss: "15% - 20% on option premium",
    delivery: "Dedicated Telegram Channel Alerts",
    suitability: "Best suited for option traders aiming for asymmetric risk-reward payouts and quick directional scalp trades."
  },
  {
    id: "index",
    title: "Index Options (Nifty & Bank Nifty)",
    subtitle: "Directional & Expiry Day Trades",
    description: "High-focus advisory tracking Nifty 50 and Bank Nifty index movements. Ranging from directional momentum buying to range-bound premium eating strategies on expiry days.",
    capital: "₹50,000 - ₹1,00,000",
    frequency: "1 - 2 recommendations daily",
    risk: "High",
    target: "15% - 30% on premium",
    stoploss: "10% - 15% on premium",
    delivery: "Instant WhatsApp & Telegram Broadcasts",
    suitability: "Best for active traders who want to capture liquid index trends and participate in expiry-day premium fluctuations."
  }
];

export default function ServicePage({ auth }) {
  const [activeTab, setActiveTab] = useState("cash");
  const selectedService = servicesDetails.find(s => s.id === activeTab);

  return (
    <div className="services-page">
      {/* Banner */}
      <section className="services-banner">
        <h5 className="banner-tagline">RESEARCH & ANALYTICS</h5>
        <h1>Our Trading Services</h1>
        <span className="banner-line"></span>
        <p>
          SEBI-Registered research-backed stock and index advisory strategies designed to help you navigate market waves with disciplined risk parameters.
        </p>
      </section>

      {/* Interactive Tabs Section */}
      <section className="services-explorer">
        <div className="tab-navigation">
          {servicesDetails.map(service => (
            <button
              key={service.id}
              className={`tab-btn ${activeTab === service.id ? "active" : ""}`}
              onClick={() => setActiveTab(service.id)}
            >
              {service.title}
            </button>
          ))}
        </div>

        <div className="service-details-panel">
          <div className="panel-header">
            <h2>{selectedService.title}</h2>
            <span className="panel-subtitle">{selectedService.subtitle}</span>
          </div>

          <p className="panel-desc">{selectedService.description}</p>

          <div className="features-grid">
            <div className="feature-item">
              <span className="feat-title">Ideal Capital Needed</span>
              <span className="feat-val">{selectedService.capital}</span>
            </div>
            <div className="feature-item">
              <span className="feat-title">Call Frequency</span>
              <span className="feat-val">{selectedService.frequency}</span>
            </div>
            <div className="feature-item">
              <span className="feat-title">Risk Parameter</span>
              <span className="feat-val">{selectedService.risk}</span>
            </div>
            <div className="feature-item">
              <span className="feat-title">Target Expectation</span>
              <span className="feat-val">{selectedService.target}</span>
            </div>
            <div className="feature-item">
              <span className="feat-title">Stop-Loss Rules</span>
              <span className="feat-val">{selectedService.stoploss}</span>
            </div>
            <div className="feature-item">
              <span className="feat-title">Alert Delivery Channel</span>
              <span className="feat-val">{selectedService.delivery}</span>
            </div>
          </div>
          
          <div className="suitability-box">
            <strong>Suitability Matrix:</strong> {selectedService.suitability}
          </div>
        </div>
      </section>

      {/* Comparison Grid Section */}
      <section className="services-matrix">
        <h2>Comparison Matrix</h2>
        <span className="section-divider"></span>
        <div className="matrix-table-wrap">
          <table className="matrix-table">
            <thead>
              <tr>
                <th>Service Segment</th>
                <th>Underlying Asset</th>
                <th>Capital Buffer</th>
                <th>Risk Rating</th>
                <th>Holding Period</th>
                <th>Action Alerts</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Stock Cash</strong></td>
                <td>Equity Cash</td>
                <td>₹50k - ₹100k</td>
                <td><span className="tag moderate">Moderate</span></td>
                <td>Intraday</td>
                <td>Telegram / WhatsApp</td>
              </tr>
              <tr>
                <td><strong>Stock Futures</strong></td>
                <td>Equity Derivatives</td>
                <td>₹1.5L - ₹2.5L</td>
                <td><span className="tag high">High</span></td>
                <td>1 - 3 Days (Swing)</td>
                <td>Telegram / SMS</td>
              </tr>
              <tr>
                <td><strong>Stock Options</strong></td>
                <td>Equity Derivatives</td>
                <td>₹75k - ₹150k</td>
                <td><span className="tag high">High</span></td>
                <td>Intraday / Positional</td>
                <td>Telegram channel</td>
              </tr>
              <tr>
                <td><strong>Index Options</strong></td>
                <td>Index Derivatives</td>
                <td>₹50k - ₹100k</td>
                <td><span className="tag high">High</span></td>
                <td>Intraday (Expiry-Day)</td>
                <td>Telegram / WhatsApp</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Premium Member Services Box */}
      {auth && auth.token && (
        <section className="premium-services-box">
          <div className="premium-benefits-card">
            <span className="premium-star-badge">🌟 PREMIUM BENEFITS ACTIVE</span>
            <h3>Exclusive Advisory Channels Available</h3>
            <p>
              Welcome back, <strong>{auth.user?.name}</strong>! As an active research subscriber, you have full access to:
            </p>
            <ul className="premium-channel-list">
              <li>📞 Direct hotline access to relationship manager</li>
              <li>🚀 Instantly updated expiry sheets on your dashboard</li>
              <li>💬 Telegram and WhatsApp high-frequency alerts</li>
            </ul>
            <Link to="/dashboard" className="btn-services-dashboard">
              Go to Premium Dashboard →
            </Link>
          </div>
        </section>
      )}

      {/* Advisory Risk Warning Box */}
      <section className="services-warning">
        <div className="warning-card">
          <div className="warning-icon">⚠️</div>
          <div className="warning-text">
            <h3>Regulatory Compliance & Risk Disclosure</h3>
            <p>
              Trading in equity, options, and leveraged futures products carries high financial risks. Stop-loss orders are mandatory tools to protect capital. Trade Aura Research acts solely as a SEBI Registered Research Analyst (Reg. No: <strong>INH000010292</strong>) providing independent advice; we do not manage client funds or provide guaranteed return schemes. Read our full <Link to="/compliance">Regulatory Compliance & Risk Disclosures</Link>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
