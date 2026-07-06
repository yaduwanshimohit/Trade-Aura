import React, { useState, useEffect } from "react";
import "./PricePage.css";


const plansData = [
  {
    id: "cash",
    name: "Intraday Equity (Cash)",
    target: "Best for retail momentum traders",
    monthlyPrice: 15000,
    quarterlyPrice: 38000,
    features: [
      "1 - 2 recommendations daily",
      "Average Stop-loss of 0.5% - 1.0%",
      "Holding: Strictly Intraday",
      "Delivery: Telegram & WhatsApp",
      "Weekly market analysis reports",
      "Email support response in 24h"
    ],
    popular: false
  },
  {
    id: "fo",
    name: "Futures & Options (F&O)",
    target: "Best for active derivative traders",
    monthlyPrice: 35000,
    quarterlyPrice: 85000,
    features: [
      "Nifty & Bank Nifty index calls",
      "High momentum stock futures",
      "Hedged option selling setups",
      "Holding: Intraday to 3 days",
      "Delivery: SMS & Telegram Alerts",
      "Priority analyst support"
    ],
    popular: true
  },
  {
    id: "hni",
    name: "HNI Wealth Combo",
    target: "Best for high net worth investors",
    monthlyPrice: 50000,
    quarterlyPrice: 120000,
    features: [
      "All Cash, Futures & Options calls",
      "Dedicated relationship manager",
      "Hedged positional setups",
      "Personalized risk assessment",
      "Weekly 1-on-1 advisor briefings",
      "Direct phone call line to analysts"
    ],
    popular: false
  }
];

export default function PricePage({ auth }) {
  const [billingPeriod, setBillingPeriod] = useState("monthly"); // monthly or quarterly
  const [checkoutPlan, setCheckoutPlan] = useState(null); // plan object if modal open, null otherwise
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });

  // Pre-fill subscriber data if logged in
  useEffect(() => {
    if (auth && auth.user) {
      setFormData(prev => ({
        ...prev,
        name: auth.user.name || "",
        email: auth.user.email || "",
      }));
    }
  }, [auth]);

  const getPlanPrice = (plan) => {
    return billingPeriod === "monthly" ? plan.monthlyPrice : plan.quarterlyPrice;
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const initiatePayment = (e) => {
    e.preventDefault();
    if (!checkoutPlan) return;

    const basePrice = getPlanPrice(checkoutPlan);
    const gstAmount = Math.round(basePrice * 0.18);
    const totalAmount = basePrice + gstAmount;

    const options = {
      key: "rzp_test_REPLACE_WITH_KEY", // simulated placeholder
      amount: totalAmount * 100, // paise
      currency: "INR",
      name: "Trade Aura Research",
      description: `${checkoutPlan.name} (${billingPeriod})`,
      image: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
      handler: function (response) {
        alert(`Payment Successful!\nTransaction ID: ${response.razorpay_payment_id}\nThank you for subscribing to Trade Aura Research.`);
        setCheckoutPlan(null);
        setFormData({
          name: auth?.user?.name || "",
          email: auth?.user?.email || "",
          phone: ""
        });
      },
      prefill: {
        name: formData.name,
        email: formData.email,
        contact: formData.phone,
      },
      theme: { color: "#F0B90B" }, // gold accent color
    };

    if (window.Razorpay) {
      const rzp = new window.Razorpay(options);
      rzp.open();
    } else {
      alert(`Razorpay SDK not loaded. Simulated checkout completed successfully for testing.\n\nSubscribed: ${checkoutPlan.name}\nDuration: ${billingPeriod}\nTotal Paid: ₹${totalAmount.toLocaleString("en-IN")} (incl. 18% GST).`);
      setCheckoutPlan(null);
      setFormData({
        name: auth?.user?.name || "",
        email: auth?.user?.email || "",
        phone: ""
      });
    }
  };

  const isLoggedIn = auth && auth.token;

  return (
    <div className="pricing-page">
      {/* Banner */}
      <section className="pricing-banner">
        <h5 className="banner-tagline">TRANSPARENT ADVISORY PLANS</h5>
        <h1>Subscription Packages</h1>
        <span className="banner-line"></span>
        <p>
          Choose a research plan aligned with your trading capital, risk tolerance, and frequency preferences. No hidden charges.
        </p>

        {isLoggedIn && (
          <div className="premium-pricing-alert">
            <span className="alert-star-icon">⭐</span>
            <div>
              <h3>Active Research Access Enabled</h3>
              <p>
                Welcome back, <strong>{auth.user?.name}</strong>! You are currently logged in as a subscriber. If you would like to upgrade your active advisory tier or alter billing terms, please contact your relationship manager at <strong>+91 8878887102</strong>.
              </p>
            </div>
          </div>
        )}

        {/* Toggle Switch */}
        <div className="billing-selector">
          <button 
            className={`select-btn ${billingPeriod === "monthly" ? "active" : ""}`}
            onClick={() => setBillingPeriod("monthly")}
          >
            Monthly Billing
          </button>
          <button 
            className={`select-btn ${billingPeriod === "quarterly" ? "active" : ""}`}
            onClick={() => setBillingPeriod("quarterly")}
          >
            Quarterly Billing <span className="discount-tag">Save ~15%</span>
          </button>
        </div>
      </section>


      {/* Pricing Cards Container */}
      <section className="pricing-plans-grid">
        {plansData.map((plan) => {
          const basePrice = getPlanPrice(plan);
          const gst = Math.round(basePrice * 0.18);
          
          return (
            <div className={`pricing-card ${plan.popular ? "popular" : ""}`} key={plan.id}>
              {plan.popular && <span className="badge">MOST POPULAR</span>}
              <div className="card-header">
                <h3>{plan.name}</h3>
                <p className="plan-target">{plan.target}</p>
                <div className="price-tag">
                  <span className="currency">₹</span>
                  <span className="amount">{basePrice.toLocaleString("en-IN")}</span>
                  <span className="period">/{billingPeriod === "monthly" ? "mo" : "3mo"}</span>
                </div>
                <p className="gst-inclusive-text">+18% GST (₹{gst.toLocaleString("en-IN")})</p>
              </div>

              <ul className="plan-features-list">
                {plan.features.map((feature, i) => (
                  <li key={i}><span className="bullet">✓</span> {feature}</li>
                ))}
              </ul>

              <div className="card-footer">
                <button 
                  className="btn-subscribe-now"
                  onClick={() => setCheckoutPlan(plan)}
                >
                  Subscribe Now
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Compliance Note */}
      <section className="refund-disclaimer">
        <div className="disclaimer-content">
          <h4>Compliance & Non-Refundability Policy</h4>
          <p>
            Trade Aura Research is a SEBI Registered Research Analyst (Reg. No: <strong>INH000010292</strong>). According to regulatory guidelines, advisory fee payments must be made directly to the analyst's official accounts. Payments are subject to 18% GST which is paid directly to the government. Subscriptions are strictly non-refundable. Please read the disclaimer, disclosure policies, and risk documents before subscribing.
          </p>
        </div>
      </section>

      {/* Interactive Checkout Modal */}
      {checkoutPlan && (
        <div className="checkout-modal-overlay">
          <div className="checkout-modal">
            <div className="modal-header">
              <h2>Confirm Subscription Details</h2>
              <button className="close-btn" onClick={() => setCheckoutPlan(null)}>×</button>
            </div>
            
            <form className="checkout-form" onSubmit={initiatePayment}>
              <div className="order-summary">
                <div className="summary-row">
                  <span>Plan Name</span>
                  <strong>{checkoutPlan.name} ({billingPeriod})</strong>
                </div>
                <div className="summary-row">
                  <span>Base Advisory Fee</span>
                  <span>₹{getPlanPrice(checkoutPlan).toLocaleString("en-IN")}</span>
                </div>
                <div className="summary-row">
                  <span>Integrated GST (18%)</span>
                  <span>₹{Math.round(getPlanPrice(checkoutPlan) * 0.18).toLocaleString("en-IN")}</span>
                </div>
                <div className="summary-row total-row">
                  <span>Grand Total</span>
                  <span className="gold-total">₹{(getPlanPrice(checkoutPlan) + Math.round(getPlanPrice(checkoutPlan) * 0.18)).toLocaleString("en-IN")}</span>
                </div>
              </div>

              <h3>Subscriber Information</h3>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  placeholder="Enter your name" 
                  required 
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  placeholder="Enter email address" 
                  required 
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Mobile Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone" 
                  placeholder="Enter 10-digit mobile" 
                  pattern="[0-9]{10}"
                  required 
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </div>

              <button type="submit" className="btn-pay-proceed">
                Proceed to Payment (Razorpay)
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
