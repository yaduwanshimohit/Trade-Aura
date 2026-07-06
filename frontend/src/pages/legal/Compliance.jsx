import React from "react";
import { Link } from "react-router-dom";
import "./Compliance.css";

export default function Compliance() {
  return (
    <div className="compliance-page">
      {/* Banner */}
      <section className="compliance-banner">
        <h5 className="banner-tagline">REGULATORY COMPLIANCE</h5>
        <h1>Risk Disclosure & Disclosures</h1>
        <span className="banner-line"></span>
        <p>
          Official disclosures and compliance records for Trade Aura Research in accordance with SEBI (Research Analysts) Regulations, 2014.
        </p>
      </section>

      <div className="compliance-content">
        {/* Left Side: Navigation Links */}
        <aside className="compliance-sidebar">
          <div className="sidebar-card">
            <h3>Compliance Navigation</h3>
            <ul>
              <li><a href="#sebi-reg">SEBI Registration Details</a></li>
              <li><a href="#analyst-cert">Analyst Certification</a></li>
              <li><a href="#holdings">Declaration of Interests</a></li>
              <li><a href="#risk-warning">Risk Disclosures</a></li>
              <li><a href="#grievance">Grievance Escalation</a></li>
            </ul>
            <div className="sidebar-action">
              <Link to="/" className="btn-home-back">← Back to Home</Link>
            </div>
          </div>
        </aside>

        {/* Right Side: Compliance Sections */}
        <main className="compliance-sections">
          
          {/* Section 1: SEBI Registration */}
          <section className="compliance-card" id="sebi-reg">
            <h2>1. Registration & Identification</h2>
            <span className="card-divider"></span>
            <p>
              Trade Aura Research is registered with the Securities and Exchange Board of India (SEBI) as a Research Analyst.
            </p>
            <div className="detail-table-wrap">
              <table className="detail-table">
                <tbody>
                  <tr>
                    <td><strong>Registered Name</strong></td>
                    <td>Trade Aura Research</td>
                  </tr>
                  <tr>
                    <td><strong>SEBI Registration No.</strong></td>
                    <td className="gold-text"><strong>INH000010292</strong></td>
                  </tr>
                  <tr>
                    <td><strong>GST Registration No.</strong></td>
                    <td>23CHSPR2409F1Z9</td>
                  </tr>
                  <tr>
                    <td><strong>Registered Address</strong></td>
                    <td>201, Plot no 345-346, Scheme No 54 PU4, AB Road, Indore, Madhya Pradesh - 452010</td>
                  </tr>
                  <tr>
                    <td><strong>Principal Contact Email</strong></td>
                    <td>support@tradeaura.in</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 2: Analyst Certification */}
          <section className="compliance-card" id="analyst-cert">
            <h2>2. Analyst Certification</h2>
            <span className="card-divider"></span>
            <p>
              The research analysts responsible for compiling research reports or recommendations hereby certify that:
            </p>
            <ol className="compliance-list">
              <li>All views expressed in our recommendations and reports accurately reflect the analyst's personal views about the subject securities or issuers.</li>
              <li>No part of the analyst's compensation was, is, or will be directly or indirectly related to the specific recommendations or views expressed in our research services.</li>
              <li>Recommendations are based on objective analysis of market structures, volumes, momentum, technical indicators, and chart patterns.</li>
            </ol>
          </section>

          {/* Section 3: Declaration of Interests */}
          <section className="compliance-card" id="holdings">
            <h2>3. Holdings & Conflicts of Interest Matrix</h2>
            <span className="card-divider"></span>
            <p>
              As per SEBI guidelines, we declare the following conflict-of-interest indicators regarding ourselves and our associates:
            </p>
            
            <div className="matrix-table-wrap">
              <table className="matrix-table">
                <thead>
                  <tr>
                    <th>Disclosure Parameter</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Financial Interest in the subject company</td>
                    <td className="status-no">NO</td>
                  </tr>
                  <tr>
                    <td>Actual or beneficial ownership of 1% or more of securities of the subject company</td>
                    <td className="status-no">NO</td>
                  </tr>
                  <tr>
                    <td>Any other material conflict of interest at the time of recommendation publication</td>
                    <td className="status-no">NO</td>
                  </tr>
                  <tr>
                    <td>Receipt of compensation for investment banking, brokerage, or underwriting services from subject company in past 12 months</td>
                    <td className="status-no">NO</td>
                  </tr>
                  <tr>
                    <td>Served as an officer, director, or employee of the subject company</td>
                    <td className="status-no">NO</td>
                  </tr>
                  <tr>
                    <td>Managed or co-managed public offering of securities for the subject company in past 12 months</td>
                    <td className="status-no">NO</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 4: Risk Disclosures */}
          <section className="compliance-card" id="risk-warning">
            <h2>4. Risk Warnings on Securities & Derivatives</h2>
            <span className="card-divider"></span>
            <p>
              Investments in the securities market are subject to market risks. Please read all related documents carefully before investing.
            </p>
            <div className="risk-alerts">
              <div className="risk-alert-item">
                <h4>Leveraged Derivatives Trading (Futures & Options)</h4>
                <p>
                  Futures and options trading involves leverage, which means a small initial capital can control a large position. This can lead to losses that exceed your initial margin deposit. Option buying involves time-decay (Theta risk), where options can expire worthless if the stock does not move quickly enough.
                </p>
              </div>
              <div className="risk-alert-item">
                <h4>Mandatory Stop-Loss Orders</h4>
                <p>
                  We strongly advise implementing strict stop-loss levels for all trading recommendations to preserve capital. Trading without a stop-loss is highly discouraged and can lead to complete capital erosion.
                </p>
              </div>
            </div>
          </section>

          {/* Section 5: Grievance Escalation */}
          <section className="compliance-card" id="grievance">
            <h2>5. Investor Grievance Escalation Matrix</h2>
            <span className="card-divider"></span>
            <p>
              If you have any queries, complaints, or grievances regarding our advisory and research services, please follow the escalation hierarchy:
            </p>
            <div className="escalation-steps">
              <div className="esc-step">
                <span className="esc-num">Level 1</span>
                <div>
                  <h4>Contact Support Team</h4>
                  <p>Write an email to <strong>support@tradeaura.in</strong> detailing your query. Response Turnaround: 24 - 48 Hours.</p>
                </div>
              </div>
              <div className="esc-step">
                <span className="esc-num">Level 2</span>
                <div>
                  <h4>Contact Compliance Officer</h4>
                  <p>If not resolved within 7 business days, write to <strong>compliance@tradeaura.in</strong>. Response Turnaround: 3 Business Days.</p>
                </div>
              </div>
              <div className="esc-step">
                <span className="esc-num">Level 3</span>
                <div>
                  <h4>Lodge a Complaint on SEBI SCORES Portal</h4>
                  <p>If not satisfied with our resolution, you can file an official complaint on the SEBI SCORES portal at <a href="https://scores.sebi.gov.in" target="_blank" rel="noreferrer">scores.sebi.gov.in</a>.</p>
                </div>
              </div>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}
