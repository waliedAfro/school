import { useState } from "react";
import "./create-owner-tab.css";
import {
  Person,
  Email,
  Phone,
  Home,
  DateRange,
  Description,
} from "@mui/icons-material";

export default function CreateOwnerTab() {
  const [formData, setFormData] = useState({
    fullNameArabic: "",
    fullNameEnglish: "",
    nationality: "",
    idType: "",
    idNumber: "",
    idIssueDate: "",
    idExpireDate: "",
    address: "",
    officePhone: "",
    mobile: "",
    email: "",
    description: "",
  });

  const nationalities = ["Qatari", "Egyptian", "Indian", "Pakistani", "Other"];
  const idTypes = ["National ID", "Passport", "Residence Permit"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Owner data submitted:", formData);
  };

  return (
    <div className="owner-form-container">
      <h2 className="form-title">Owner Information</h2>
      <div className="divider"></div>

      <form onSubmit={handleSubmit} className="owner-form">
        <div className="form-section">
          <h3 className="section-title">
            <Person className="section-icon" />
            Personal Details
          </h3>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="fullNameArabic">Full Name (Arabic)</label>
              <input
                id="fullNameArabic"
                name="fullNameArabic"
                type="text"
                value={formData.fullNameArabic}
                onChange={handleChange}
                required
                dir="rtl"
              />
            </div>

            <div className="form-group">
              <label htmlFor="fullNameEnglish">Full Name (English)</label>
              <input
                id="fullNameEnglish"
                name="fullNameEnglish"
                type="text"
                value={formData.fullNameEnglish}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="nationality">Nationality</label>
              <select
                id="nationality"
                name="nationality"
                value={formData.nationality}
                onChange={handleChange}
                required
              >
                <option value="">Select Nationality</option>
                {nationalities.map((nationality, index) => (
                  <option key={index} value={nationality}>
                    {nationality}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3 className="section-title">
            <DateRange className="section-icon" />
            Identification Details
          </h3>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="idType">Identification Type</label>
              <select
                id="idType"
                name="idType"
                value={formData.idType}
                onChange={handleChange}
                required
              >
                <option value="">Select ID Type</option>
                {idTypes.map((type, index) => (
                  <option key={index} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="idNumber">Identification Number</label>
              <input
                id="idNumber"
                name="idNumber"
                type="text"
                value={formData.idNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="idIssueDate">Issue Date</label>
              <input
                id="idIssueDate"
                name="idIssueDate"
                type="date"
                value={formData.idIssueDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="idExpireDate">Expiry Date</label>
              <input
                id="idExpireDate"
                name="idExpireDate"
                type="date"
                value={formData.idExpireDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3 className="section-title">
            <Home className="section-icon" />
            Contact Information
          </h3>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="address">Address</label>
              <input
                id="address"
                name="address"
                type="text"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="officePhone">Office Phone</label>
              <input
                id="officePhone"
                name="officePhone"
                type="tel"
                value={formData.officePhone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="mobile">Mobile</label>
              <input
                id="mobile"
                name="mobile"
                type="tel"
                value={formData.mobile}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3 className="section-title">
            <Description className="section-icon" />
            Additional Information
          </h3>
          <div className="form-group full-width">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Additional details about the owner..."
              rows="3"
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-button">
            Save Owner Information
          </button>
        </div>
      </form>
    </div>
  );
}
