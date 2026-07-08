import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./InquiriesPage.css";

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Edit Modal State
  const [editingInquiry, setEditingInquiry] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [saveLoading, setSaveLoading] = useState(false);
  const [saveError, setSaveError] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchInquiries = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response = await fetch("http://localhost:5000/api/inquiries", {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        });

        const result = await response.json();

        if (response.ok && result.success) {
          setInquiries(result.data || []);
          setLoading(false);
        } else {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
        }
      } catch (err) {
        console.error("Error fetching inquiries:", err);
        setError("Unable to connect to the backend server. Please verify the API backend is running on port 5000.");
        setLoading(false);
      }
    };

    fetchInquiries();
  }, [navigate]);

  // Delete Action
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to permanently delete this inquiry?")) {
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/inquiries/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });

      const result = await response.json();

      if (response.ok && result.success) {
        // Filter out from UI state
        setInquiries(prev => prev.filter(inq => inq._id !== id));
      } else {
        alert(result.message || "Failed to delete inquiry.");
      }
    } catch (err) {
      console.error("Error deleting inquiry:", err);
      alert("Network error deleting inquiry. Please try again.");
    }
  };

  // Open Edit Modal
  const handleEditClick = (inquiry) => {
    setEditingInquiry(inquiry);
    setEditForm({
      name: inquiry.name,
      email: inquiry.email,
      phone: inquiry.phone || "",
      subject: inquiry.subject || "",
      message: inquiry.message
    });
    setSaveError(null);
  };

  // Close Edit Modal
  const handleCloseEdit = () => {
    setEditingInquiry(null);
    setSaveError(null);
  };

  // Handle Edit Input Change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Submit Edit Changes
  const handleSaveEdit = async (e) => {
    e.preventDefault();

    if (!editForm.name || !editForm.email || !editForm.message) {
      setSaveError("Name, Email, and Message fields are required.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    setSaveLoading(true);
    setSaveError(null);

    try {
      const response = await fetch(`http://localhost:5000/api/inquiries/${editingInquiry._id}`, {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(editForm)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        // Update item in local list state
        setInquiries(prev => prev.map(inq => inq._id === editingInquiry._id ? result.data : inq));
        setEditingInquiry(null);
      } else {
        setSaveError(result.message || "Failed to update inquiry.");
      }
    } catch (err) {
      console.error("Error updating inquiry:", err);
      setSaveError("Network error updating inquiry. Please try again.");
    } finally {
      setSaveLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="inquiries-loading">
        <div className="spinner"></div>
        <p>Loading inquiries inbox...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="inquiries-error">
        <div className="error-card">
          <span className="error-icon">⚠️</span>
          <h3>Server Connection Failed</h3>
          <p>{error}</p>
          <button className="btn-retry" onClick={() => window.location.reload()}>Retry Connection</button>
        </div>
      </div>
    );
  }

  const formatDate = (dateStr) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateStr).toLocaleDateString('en-US', options);
  };

  return (
    <div className="inquiries-page">
      <section className="inquiries-header">
        <div className="welcome-block">
          <span className="inquiries-badge">ADMIN CONTROL</span>
          <h1>User Inquiries</h1>
          <p>Manage and respond to subscriber and prospect communications.</p>
        </div>
        <div className="stats-indicator">
          <span>Total Received: <strong>{inquiries.length}</strong></span>
        </div>
      </section>

      {inquiries.length === 0 ? (
        <section className="no-inquiries-container">
          <div className="empty-state-card">
            <span className="empty-icon">✉️</span>
            <h2>Inbox is Empty</h2>
            <p>No contact submissions have been recorded in the database yet.</p>
          </div>
        </section>
      ) : (
        <section className="inquiries-list-section">
          <h2>Submission Feed</h2>
          <span className="section-line"></span>

          <div className="inquiries-grid">
            {inquiries.map((inq) => (
              <div className="inquiry-card" key={inq._id}>
                <div className="inquiry-card-header">
                  <div className="sender-info">
                    <h3>{inq.name}</h3>
                    <span className="sender-email">{inq.email}</span>
                  </div>
                  <span className="inquiry-date">{formatDate(inq.timestamp)}</span>
                </div>
                
                <div className="inquiry-meta-row">
                  {inq.phone && inq.phone !== "N/A" && (
                    <div className="meta-badge">
                      <span className="meta-icon">📞</span>
                      <span>{inq.phone}</span>
                    </div>
                  )}
                  <div className="meta-badge subject">
                    <span className="meta-icon">📌</span>
                    <span>{inq.subject}</span>
                  </div>
                </div>

                <div className="inquiry-body">
                  <p>{inq.message}</p>
                </div>

                <div className="inquiry-actions">
                  <div className="management-buttons">
                    <button className="btn-action edit" onClick={() => handleEditClick(inq)}>
                      ✏️ Edit
                    </button>
                    <button className="btn-action delete" onClick={() => handleDelete(inq._id)}>
                      🗑️ Delete
                    </button>
                  </div>
                  <a href={`mailto:${inq.email}?subject=Re: ${encodeURIComponent(inq.subject)}`} className="btn-reply">
                    ✉️ Reply via Email
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Edit Modal Overlay */}
      {editingInquiry && (
        <div className="modal-overlay" onClick={handleCloseEdit}>
          <div className="modal-content-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Edit Inquiry Details</h2>
              <button className="btn-close-modal" onClick={handleCloseEdit}>&times;</button>
            </div>
            
            <form onSubmit={handleSaveEdit} className="edit-inquiry-form">
              {saveError && (
                <div className="modal-error-message">
                  <span>⚠️ {saveError}</span>
                </div>
              )}

              <div className="form-group">
                <label htmlFor="edit-name">Sender Name</label>
                <input
                  type="text"
                  id="edit-name"
                  name="name"
                  value={editForm.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-email">Sender Email</label>
                <input
                  type="email"
                  id="edit-email"
                  name="email"
                  value={editForm.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-phone">Sender Phone</label>
                <input
                  type="text"
                  id="edit-phone"
                  name="phone"
                  value={editForm.phone}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-subject">Subject</label>
                <input
                  type="text"
                  id="edit-subject"
                  name="subject"
                  value={editForm.subject}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-message">Message</label>
                <textarea
                  id="edit-message"
                  name="message"
                  rows="5"
                  value={editForm.message}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-modal-secondary" onClick={handleCloseEdit}>
                  Cancel
                </button>
                <button type="submit" className="btn-modal-primary" disabled={saveLoading}>
                  {saveLoading ? "Saving Changes..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
