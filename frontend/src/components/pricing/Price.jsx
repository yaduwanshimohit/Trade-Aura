import React from "react";
import "./Price.css";

export default function Pricing() {
  const plans = [
    { name: "Intraday Equity", price: 35000, duration: "per month" },
    { name: "Nifty Futures", price: 50000, duration: "per month" },
    { name: "Options Strategies", price: 60000, duration: "per month" },
  ];

  const handlePayment = (plan) => {
    const options = {
      key: "rzp_test_REPLACE_WITH_KEY",
      amount: plan.price * 100, // paise
      currency: "INR",
      name: "YourBrand Research",
      description: plan.name,
      handler: function (response) {
        alert("Payment successful. ID: " + response.razorpay_payment_id);
      },
      prefill: {
        name: "Customer Name",
        email: "customer@email.com",
      },
      theme: { color: "#2E86C1" },
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <section className="pricing-section">
      <h2>Our Plans</h2>
      <div className="pricing-container">
        {plans.map((plan, i) => (
          <div className="plan-card" key={i}>
            <h3>{plan.name}</h3>
            <p>₹{plan.price.toLocaleString()} {plan.duration}</p>
            <button onClick={() => handlePayment(plan)}>Subscribe</button>
          </div>
        ))}
      </div>
    </section>
  );
}
