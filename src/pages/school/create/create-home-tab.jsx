import "./create-school.css";
import { useState } from "react";

export default function CreateSchoolTab() {
  const [formData, setFormData] = useState({
    state: "",
    locality: "",
    district: "",
    schoolName: "",
    schoolNameEng: "",
    schoolCode: "",
    schoolType: "",
    category: "",
    model: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted School Info:", formData);
  };

  return (
    <div className="create-school modern-form">
      <form onSubmit={handleSubmit} className="school-form">
        <h2 className="form-title">Create New School</h2>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="state">State</label>
            <select
              id="state"
              name="state"
              value={formData.state}
              onChange={handleChange}
              required
            >
              <option value="">Select State</option>
              <option value="state1">State 1</option>
              <option value="state2">State 2</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="locality">Locality</label>
            <select
              id="locality"
              name="locality"
              value={formData.locality}
              onChange={handleChange}
              required
            >
              <option value="">Select Locality</option>
              <option value="local1">Locality 1</option>
              <option value="local2">Locality 2</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="district">District</label>
            <select
              id="district"
              name="district"
              value={formData.district}
              onChange={handleChange}
              required
            >
              <option value="">Select District</option>
              <option value="dist1">District 1</option>
              <option value="dist2">District 2</option>
            </select>
          </div>
        </div>

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="schoolName">School Name (Arabic)</label>
            <input
              id="schoolName"
              type="text"
              name="schoolName"
              value={formData.schoolName}
              onChange={handleChange}
              placeholder="مثال: مدرسة النجاح"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="schoolNameEng">School Name (English)</label>
            <input
              id="schoolNameEng"
              type="text"
              name="schoolNameEng"
              value={formData.schoolNameEng}
              onChange={handleChange}
              placeholder="e.g. Al Najah School"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="schoolCode">School Code</label>
            <input
              id="schoolCode"
              type="text"
              name="schoolCode"
              value={formData.schoolCode}
              onChange={handleChange}
              placeholder="e.g. 12345"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="schoolType">School Type</label>
            <select
              id="schoolType"
              name="schoolType"
              value={formData.schoolType}
              onChange={handleChange}
              required
            >
              <option value="">Select Type</option>
              <option value="public">Public</option>
              <option value="private">Private</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              <option value="primary">Primary</option>
              <option value="secondary">Secondary</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="model">Model</label>
            <select
              id="model"
              name="model"
              value={formData.model}
              onChange={handleChange}
              required
            >
              <option value="">Select Model</option>
              <option value="day">Day School</option>
              <option value="boarding">Boarding School</option>
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn">
            Save
          </button>

          <button type="submit" className="submit-btn">
            Submin
          </button>

          <button type="submit" className="submit-btn">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
