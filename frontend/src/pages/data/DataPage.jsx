import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./DataPage.css";

export default function DataPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        // No token present, redirect to login
        navigate("/login");
        return;
      }

      try {
        const response = await fetch("http://localhost:5000/api/data", {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        });

        const result = await response.json();

        if (response.ok && result.success) {
          setData(result.data);
          setLoading(false);
        } else {
          // Token expired or invalid
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
        }
      } catch (err) {
        console.error("Error fetching premium data:", err);
        setError("Unable to connect to the research server. Please ensure the API backend is running on port 5000.");
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Loading premium research panel...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <div className="error-card">
          <span className="error-icon">⚠️</span>
          <h3>Server Connection Failed</h3>
          <p>{error}</p>
          <button className="btn-retry" onClick={() => window.location.reload()}>Retry Connection</button>
        </div>
      </div>
    );
  }

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div className="dashboard-page">
      {/* Header */}
      <section className="dashboard-header">
        <div className="welcome-block">
          <span className="user-badge">PREMIUM SUBSCRIBER</span>
          <h1>Welcome Back, {user.name || "Trader"}</h1>
          <p>Real-time SEBI Registered advisory calls & market outlook.</p>
        </div>
        <div className="compliance-tag">
          <span>SEBI Reg No: <strong>{data.sebiReg}</strong></span>
        </div>
      </section>

      {/* Index Views */}
      <section className="indices-outlook">
        <h2>Market Index Outlook</h2>
        <span className="section-line"></span>
        <div className="outlook-cards">
          <div className="outlook-card nifty">
            <h3>NIFTY 50 View</h3>
            <p>{data.indicesBriefing.niftyView}</p>
          </div>
          <div className="outlook-card banknifty">
            <h3>BANK NIFTY View</h3>
            <p>{data.indicesBriefing.bankNiftyView}</p>
          </div>
        </div>
      </section>

      {/* Active Calls Table */}
      <section className="active-recommendations">
        <h2>Active Research Recommendations</h2>
        <span className="section-line"></span>
        
        <div className="calls-table-wrap">
          <table className="calls-table">
            <thead>
              <tr>
                <th>Segment</th>
                <th>Trading Symbol</th>
                <th>Action</th>
                <th>Entry Range</th>
                <th>Target Goals</th>
                <th>Stop Loss</th>
                <th>Status</th>
                <th>Technical Basis / Trigger</th>
              </tr>
            </thead>
            <tbody>
              {data.activeRecommendations.map((rec) => (
                <tr key={rec.id}>
                  <td><strong>{rec.segment}</strong></td>
                  <td className="symbol-cell">{rec.symbol}</td>
                  <td>
                    <span className={`action-badge ${rec.action.toLowerCase()}`}>
                      {rec.action}
                    </span>
                  </td>
                  <td>{rec.entryRange}</td>
                  <td className="green-text font-bold">{rec.target}</td>
                  <td className="red-text font-bold">{rec.stopLoss}</td>
                  <td><span className="pulse-dot"></span> {rec.status}</td>
                  <td className="note-cell">{rec.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Performance History (Closed recommendations) */}
      <section className="performance-history">
        <h2>Recent Performance Book</h2>
        <span className="section-line"></span>
        
        <div className="history-table-wrap">
          <table className="history-table">
            <thead>
              <tr>
                <th>Segment</th>
                <th>Trading Symbol</th>
                <th>Action</th>
                <th>Avg. Entry</th>
                <th>Avg. Exit</th>
                <th>Gain/Loss %</th>
                <th>Net Result</th>
                <th>Closed On</th>
              </tr>
            </thead>
            <tbody>
              {data.closedRecommendations.map((closed) => (
                <tr key={closed.id}>
                  <td>{closed.segment}</td>
                  <td>{closed.symbol}</td>
                  <td><span className="action-badge buy sm">{closed.action}</span></td>
                  <td>{closed.entry}</td>
                  <td>{closed.exit}</td>
                  <td className="green-text font-bold">{closed.profitPct}</td>
                  <td className="result-cell font-bold">{closed.netResult}</td>
                  <td>{closed.closedOn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Mandatory Risk disclosure and rules */}
      <section className="dashboard-guidelines">
        <div className="guidelines-card">
          <h3>⚠️ Mandatory Subscriber Guidelines</h3>
          <p>
            Trading derivatives or cash equity carries risk. All recommendations listed here are designed strictly with a <strong>Mandatory Stop-Loss</strong> level. We recommend keeping capital exposure per trade limited to a maximum of 5% - 10% of your total trading capital. Never carry unhedged positions overnight.
          </p>
        </div>
      </section>
    </div>
  );
}
