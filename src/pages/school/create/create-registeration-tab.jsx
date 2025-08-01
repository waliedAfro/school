import { useState } from "react";
import "./create-registration-tab.css";

export default function CreateRegistrationTab() {
  const [formData, setFormData] = useState({
    registrationNo: "",
    registrationDate: "",
    registrationRank: "",
    licenseNo: "",
    licenseIssueDate: "",
    status: "",
    description: "",
  });

  const statusOptions = [
    "Active",
    "Pending",
    "Expired",
    "Suspended",
    "Revoked",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Registration submitted:", formData);
    // Add your submission logic here
  };

  return (
    <div className="registration-container">
      <h2 className="form-title">School Registration Information</h2>
      <div className="divider"></div>

      <div className="form-wrapper">
        <form onSubmit={handleSubmit} className="registration-form">
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="registrationNo">Registration Number</label>
              <input
                id="registrationNo"
                name="registrationNo"
                type="text"
                value={formData.registrationNo}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="registrationDate">Registration Date</label>
              <input
                id="registrationDate"
                name="registrationDate"
                type="date"
                value={formData.registrationDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="registrationRank">Registration Rank</label>
              <input
                id="registrationRank"
                name="registrationRank"
                type="text"
                value={formData.registrationRank}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="licenseNo">License Number</label>
              <input
                id="licenseNo"
                name="licenseNo"
                type="text"
                value={formData.licenseNo}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="licenseIssueDate">License Issue Date</label>
              <input
                id="licenseIssueDate"
                name="licenseIssueDate"
                type="date"
                value={formData.licenseIssueDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                required
              >
                <option value="">Select Status</option>
                {statusOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group full-width">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Registration and license details should be clearly described..."
                rows="3"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-button">
              Save Registration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
