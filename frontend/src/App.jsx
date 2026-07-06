import React, { useState, useEffect } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import Navbar from "./components/navbar/Navbar.jsx";
import Footer from "./components/footer/Footer.jsx";
import Home from "./pages/home/Home.jsx";
import ServicePage from "./pages/service/ServicePage.jsx";
import Compliance from "./pages/legal/Compliance.jsx";
import PricePage from "./pages/price/PricePage.jsx";
import AboutPage from "./pages/about/AboutPage.jsx";
import ContactPage from "./pages/contact/ContactPage.jsx";
import Login from "./pages/auth/Login.jsx";
import Register from "./pages/auth/Register.jsx";
import DataPage from "./pages/data/DataPage.jsx";
import InquiriesPage from "./pages/inquiries/InquiriesPage.jsx";
import "./App.css";

// Helper component to handle smooth scrolling to section hashes
function ScrollToHash() {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace("#", ""));
      if (element) {
        // Slight timeout to ensure layout rendering finishes
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [hash, pathname]);

  return null;
}

function App() {
  const [authState, setAuthState] = useState({
    token: null,
    user: null
  });

  const navigate = useNavigate();

  // Load auth state from local storage on mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("user");
    if (token && userStr) {
      setAuthState({
        token,
        user: JSON.parse(userStr)
      });
    }
  }, []);

  const handleLoginSuccess = (token, user) => {
    setAuthState({ token, user });
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setAuthState({ token: null, user: null });
    navigate("/login");
  };

  return (
    <div className="app-wrapper">
      <ScrollToHash />
      <Navbar auth={authState} onLogout={handleLogout} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home auth={authState} />} />
          <Route path="/services" element={<ServicePage auth={authState} />} />
          <Route path="/compliance" element={<Compliance />} />
          <Route path="/pricing" element={<PricePage auth={authState} />} />
          <Route path="/about" element={<AboutPage auth={authState} />} />
          <Route path="/contact" element={<ContactPage auth={authState} />} />
          <Route path="/login" element={<Login onLoginSuccess={handleLoginSuccess} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<DataPage />} />
          <Route path="/inquiries" element={<InquiriesPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}







export default App;

