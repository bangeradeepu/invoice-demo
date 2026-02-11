import { useState } from "react";
import "./App.css";
import FakeExtract from "./FakeExtract";

function App() {
  const [form, setForm] = useState({
    email: "",
    phone: "",
    role: "",
    volume: "",
    method: "",
    pain: "",
    price: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    console.log("User Data:", form);
    alert("Thanks! You're on the waitlist 🚀");
  };

  return (
    <div className="container-fluid px-lg-5 py-5 p-4">
      {/* Header */}
      <div className="text-center mb-4">
        <h2 className="fw-semibold">AI Invoice Automation</h2>
        <p className="text-muted mx-auto" style={{ maxWidth: 620 }}>
          Upload invoices and receipts, and instantly convert them into
          structured spreadsheet data. Save hours of manual work.
        </p>
      </div>

      <div className="row">
        {/* LEFT DEMO */}
        <div className="col-lg-6 mb-5 mb-lg-0">
          <div style={{ position: "sticky", top: "40px" }}>
            <h6 className="fw-semibold mb-3">Live Demo</h6>

            <div
              className="p-2"
              style={{
                background: "#f7f7f7",
                borderRadius: "12px",
              }}
            >
              <FakeExtract />
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="col-lg-5 offset-lg-1">
          <h5 className="fw-semibold mb-4">Join the Waitlist</h5>

          {/* Email */}
          <label className="form-label small">Email</label>
          <input
            name="email"
            className="form-control mb-3"
            value={form.email}
            onChange={handleChange}
          />

          {/* Phone */}
          <label className="form-label small">Phone</label>
          <input
            name="phone"
            className="form-control mb-3"
            value={form.phone}
            onChange={handleChange}
          />

          {/* Role */}
          <label className="form-label small">Who are you?</label>
          <select
            name="role"
            className="form-select mb-3"
            value={form.role}
            onChange={handleChange}
          >
            <option value="">Select</option>
            <option>CA / Accountant</option>
            <option>Business Owner</option>
            <option>Freelancer</option>
            <option>Trader / Shop Owner</option>
            <option>Other</option>
          </select>

          {/* Volume */}
          <label className="form-label small">Invoices per month</label>
          <select
            name="volume"
            className="form-select mb-3"
            value={form.volume}
            onChange={handleChange}
          >
            <option value="">Select</option>
            <option>{"<20"}</option>
            <option>20–100</option>
            <option>100–500</option>
            <option>500+</option>
          </select>

          {/* Method */}
          <label className="form-label small">Current method</label>
          <select
            name="method"
            className="form-select mb-3"
            value={form.method}
            onChange={handleChange}
          >
            <option value="">Select</option>
            <option>Excel</option>
            <option>Tally</option>
            <option>Manual Entry</option>
            <option>Accountant handles it</option>
            <option>Not organized</option>
          </select>

          {/* Pain */}
          <label className="form-label small">Pain level</label>
          <select
            name="pain"
            className="form-select mb-3"
            value={form.pain}
            onChange={handleChange}
          >
            <option value="">Select</option>
            <option>Not painful</option>
            <option>Slightly annoying</option>
            <option>Very time consuming</option>
            <option>Extremely frustrating</option>
          </select>

          {/* Price */}
          <label className="form-label small">Monthly budget</label>
          <select
            name="price"
            className="form-select mb-4"
            value={form.price}
            onChange={handleChange}
          >
            <option value="">Select</option>
            <option>₹500</option>
            <option>₹1000</option>
            <option>₹2000+</option>
            <option>Need free version</option>
          </select>

          <button className="btn btn-dark w-100 py-2" onClick={handleSubmit}>
            Get Early Access 🚀
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
