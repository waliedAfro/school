import { useState } from "react";
import "./create-address-tab.css";

export default function CreateAddressTab() {
  const [formData, setFormData] = useState({
    city: "",
    area: "",
    address: "",
    phone1: "",
    phone2: "",
    email: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Address submitted:", formData);
    // Add your submission logic here
  };

  return (
    <div className="address-form-container">
      <h2 className="form-header">School Address Information</h2>
      <div className="divider"></div>

      <div className="form-wrapper">
        <form onSubmit={handleSubmit} className="address-form">
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="city">City</label>
              <input
                id="city"
                name="city"
                type="text"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="area">Section/Village/Area</label>
              <input
                id="area"
                name="area"
                type="text"
                value={formData.area}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="address">Full Address</label>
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
              <label htmlFor="phone1">Primary Phone</label>
              <input
                id="phone1"
                name="phone1"
                type="tel"
                value={formData.phone1}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone2">Secondary Phone (Optional)</label>
              <input
                id="phone2"
                name="phone2"
                type="tel"
                value={formData.phone2}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="School address should be clearly described..."
                rows="3"
              />
            </div>
          </div>

          <button type="submit" className="submit-button">
            Save Address
          </button>
        </form>
      </div>
    </div>
  );
}
