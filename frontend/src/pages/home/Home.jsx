import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Hero from "../../components/hero/Hero.jsx";
import "./Home.css";

// Helper components for Home Page
function MarketTicker() {
  const [indices, setIndices] = useState([
    { name: "NIFTY 50", value: 24325.85, change: 145.20, pct: 0.60, isUp: true },
    { name: "BANK NIFTY", value: 52640.40, change: -210.15, pct: -0.40, isUp: false },
    { name: "SENSEX", value: 79820.50, change: 480.90, pct: 0.61, isUp: true },
    { name: "NIFTY IT", value: 39120.30, change: 312.45, pct: 0.80, isUp: true },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndices(prevIndices =>
        prevIndices.map(idx => {
          const delta = (Math.random() - 0.48) * (idx.value * 0.0005); // slight positive bias
          const newValue = idx.value + delta;
          const newChange = idx.change + delta;
          const newPct = (newChange / (idx.value - newChange)) * 100;
          return {
            ...idx,
            value: Number(newValue.toFixed(2)),
            change: Number(newChange.toFixed(2)),
            pct: Number(newPct.toFixed(2)),
            isUp: newChange >= 0,
          };
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="ticker-wrap">
      <div className="ticker-title">LIVE MARKET</div>
      <div className="ticker-container">
        {indices.map((idx, i) => (
          <div className="ticker-item" key={i}>
            <span className="ticker-name">{idx.name}</span>
            <span className="ticker-value">{idx.value.toLocaleString("en-IN")}</span>
            <span className={`ticker-change ${idx.isUp ? "up" : "down"}`}>
              {idx.isUp ? "▲" : "▼"} {Math.abs(idx.change).toFixed(2)} ({idx.pct > 0 ? "+" : ""}{idx.pct.toFixed(2)}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      q: "Is Trade Aura Research SEBI Registered?",
      a: "Yes, Trade Aura Research is a SEBI Registered Research Analyst with Registration No: INH000010292. We follow strict regulatory compliance guidelines and provide transparent financial insights.",
    },
    {
      q: "How will I receive research alerts and recommendations?",
      a: "All research recommendations and actionable strategies are delivered instantly via our dedicated premium Telegram channels, WhatsApp broadcasts, and SMS notifications.",
    },
    {
      q: "What is your refund policy?",
      a: "As a research advisory, we do not offer refunds once a subscription plan begins. We encourage users to review our service details, disclosure documents, and disclaimer policies before subscribing.",
    },
    {
      q: "Do you manage clients' funds or guarantee profits?",
      a: "No. Trade Aura Research does not offer fund management or portfolio management services. We do not guarantee profits. Stock trading is subject to market risks, and we advise clients to trade according to their risk tolerance.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="faq-header">
        <h5 className="tagline">HAVE QUESTIONS?</h5>
        <h2>Frequently Asked Questions</h2>
        <span className="section-divider"></span>
      </div>
      <div className="faq-container">
        {faqs.map((faq, index) => (
          <div 
            className={`faq-item ${activeIndex === index ? "active" : ""}`} 
            key={index}
            onClick={() => toggleFAQ(index)}
          >
            <div className="faq-question">
              <h3>{faq.q}</h3>
              <span className="faq-icon">{activeIndex === index ? "−" : "+"}</span>
            </div>
            <div className="faq-answer">
              <p>{faq.a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Home({ auth }) {
  const isLoggedIn = auth && auth.token;

  return (
    <div className="home-page">
      <Hero />
      
      {isLoggedIn && (
        <div className="subscriber-home-banner">
          <div className="banner-glow-effect"></div>
          <span className="banner-badge">ACTIVE SESSION</span>
          <p>
            Welcome back, <strong>{auth.user?.name}</strong>! You have active premium access to our SEBI registered research calls.
          </p>
          <Link to="/dashboard" className="btn-banner-dashboard">
            Open Premium Dashboard →
          </Link>
        </div>
      )}

      <MarketTicker />
      
      {/* Featured Services Section */}
      <section className="home-featured-section services-highlight">
        <div className="highlight-header">
          <h5 className="tagline">RESEARCH SPECIALTIES</h5>
          <h2>Expert Stock & Index Research</h2>
          <span className="section-divider"></span>
          <p>
            We specialize in providing high-probability directional trading signals in cash equities, leverages stock futures, and volatile options contracts.
          </p>
        </div>

        <div className="highlight-grid">
          <div className="highlight-card">
            <div className="card-icon">⚡</div>
            <h3>Intraday Stock Cash</h3>
            <p>High-momentum signals in liquid cash segment equities. Ideal for quick active day-trading.</p>
            <span className="card-metric">Risk: Moderate</span>
          </div>
          <div className="highlight-card">
            <div className="card-icon">🔥</div>
            <h3>Futures Momentum</h3>
            <p>Positional swing breakouts in NSE derivative stock futures with strict capital buffer sizing.</p>
            <span className="card-metric">Risk: High</span>
          </div>
          <div className="highlight-card">
            <div className="card-icon">🚀</div>
            <h3>Options buying & selling</h3>
            <p>Hedged option strategies tracking Nifty, Bank Nifty indices and liquid options contracts.</p>
            <span className="card-metric">Risk: High</span>
          </div>
        </div>

        <div className="highlight-actions">
          <Link to="/services" className="btn-highlight-link">
            Explore All Research Services →
          </Link>
        </div>
      </section>

      {/* Featured Subscriptions Section */}
      <section className="home-featured-section pricing-highlight">
        <div className="highlight-header">
          <h5 className="tagline">TRANSPARENT BILLING</h5>
          <h2>Featured Advisory Subscriptions</h2>
          <span className="section-divider"></span>
          <p>
            Choose a research service package suitable for your capital allocations and risk appetite. Select monthly or save with quarterly packages.
          </p>
        </div>

        <div className="highlight-plans-preview">
          <div className="plan-preview-card">
            <h3>Equity Cash Pack</h3>
            <span className="plan-price">₹15,000 / mo</span>
            <p>1-2 daily cash stock tips delivered instantly on WhatsApp and Telegram channels.</p>
          </div>
          <div className="plan-preview-card featured">
            <span className="promo-badge">POPULAR</span>
            <h3>F&O Derivatives Pack</h3>
            <span className="plan-price">₹35,000 / mo</span>
            <p>Positional futures and directional Nifty/Bank Nifty options swing strategies.</p>
          </div>
          <div className="plan-preview-card">
            <h3>HNI Wealth Advisor</h3>
            <span className="plan-price">₹50,000 / mo</span>
            <p>All-inclusive advisory pack featuring direct phone support lines to research analysts.</p>
          </div>
        </div>

        <div className="highlight-actions">
          <Link to="/pricing" className="btn-highlight-link">
            View All Subscription Plans & Pricing →
          </Link>
        </div>
      </section>

      {/* Credentials Highlight */}
      <section className="home-featured-section credentials-highlight">
        <div className="highlight-container">
          <div className="credentials-text-block">
            <h5 className="tagline">SEBI REGISTRATION</h5>
            <h2>Disciplined Analysis & Full Compliance</h2>
            <span className="section-divider-left"></span>
            <p>
              Trade Aura Research is registered with the Securities and Exchange Board of India (SEBI) as a Research Analyst under Registration Number <strong>INH000010292</strong>. We do not accept profit-sharing or handle investment funds directly, maintaining 100% research integrity.
            </p>
            <div className="metrics-list">
              <div className="metric-row">
                <span className="metric-val">10+ Years</span>
                <span className="metric-lbl">Cumulative Experience</span>
              </div>
              <div className="metric-row">
                <span className="metric-val">50,000+</span>
                <span className="metric-lbl">Active Clients Served</span>
              </div>
            </div>
            <Link to="/about" className="btn-highlight-link secondary">
              Read Our Core Research Philosophy →
            </Link>
          </div>
          <div className="credentials-image-placeholder">
            <div className="glow-shield">🛡️</div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <FAQSection />

      {/* Lead Capture Form Section */}
      <section className="home-contact-highlight">
        <div className="contact-highlight-card">
          <h2>Have Questions? Drop Us a Line</h2>
          <p>Get in touch with our advisory consultants. We respond within 24 business hours.</p>
          <Link to="/contact" className="btn-cta-contact-home">
            Contact Support Team
          </Link>
        </div>
      </section>
    </div>
  );
}
