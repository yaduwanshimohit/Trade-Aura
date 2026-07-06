import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ auth, onLogout }) {
  const isLoggedIn = auth && auth.token;

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">
        <Link to="/">Trade Aura</Link>
      </div>

      {/* Links */}
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/pricing">Pricing</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>

        {isLoggedIn ? (
          <>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/inquiries">Inquiries</Link></li>
            <li><button className="nav-logout-btn" onClick={onLogout}>Log Out</button></li>
          </>
        ) : (
          <li><Link to="/login" className="nav-btn-highlight">Log In</Link></li>
        )}
      </ul>
    </nav>
  );
}


