import { useState } from "react";
import axios from "axios";
import "./App.css";
import FakeExtract from "./FakeExtract";
import { useNavigate } from "react-router-dom";

function DemoForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    phone: "",
    role: "",
    volume: "",
    method: "",
    pain: "",
    price: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });

    // Clear error when user types
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // ✅ Validation Function
  const validate = () => {
    let newErrors = {};

    if (!form.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Enter valid email";

    if (!form.phone) newErrors.phone = "Phone is required";

    if (!form.role) newErrors.role = "Select role";
    if (!form.volume) newErrors.volume = "Select volume";
    if (!form.method) newErrors.method = "Select method";
    if (!form.pain) newErrors.pain = "Select pain level";
    if (!form.price) newErrors.price = "Select budget";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      setLoading(true);
      await axios.post(
        "https://698d7171b79d1c928ed55343.mockapi.io/list",
        form
      );
      navigate("/thankyou");
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid px-lg-5 py-5 p-4">

      {/* Header */}
      <div className="text-center mb-4">
        <h2 className="fw-semibold">AI Invoice Automation</h2>
        <p className="text-muted mx-auto" style={{ maxWidth: 620 }}>
          Upload invoices and receipts, and instantly convert them into
          structured spreadsheet data.
        </p>
      </div>

      <div className="row">

        {/* LEFT DEMO */}
        <div className="col-lg-6 mb-5 mb-lg-0">
          <div style={{ position: "sticky", top: "40px" }}>
            <h6 className="fw-semibold mb-3">Live Demo</h6>
            <div className="p-2" style={{ background: "#f7f7f7", borderRadius: "12px" }}>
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
            className={`form-control mb-1 ${errors.email && "is-invalid"}`}
            value={form.email}
            onChange={handleChange}
          />
          <div className="text-danger small mb-2">{errors.email}</div>

          {/* Phone */}
          <label className="form-label small">Phone</label>
          <input
            name="phone"
            className={`form-control mb-1 ${errors.phone && "is-invalid"}`}
            value={form.phone}
            onChange={handleChange}
          />
          <div className="text-danger small mb-2">{errors.phone}</div>

          {/* Role */}
          <label className="form-label small">Who are you?</label>
          <select
            name="role"
            className={`form-select mb-1 ${errors.role && "is-invalid"}`}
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
          <div className="text-danger small mb-2">{errors.role}</div>

          {/* Volume */}
          <label className="form-label small">Invoices per month</label>
          <select
            name="volume"
            className={`form-select mb-1 ${errors.volume && "is-invalid"}`}
            value={form.volume}
            onChange={handleChange}
          >
            <option value="">Select</option>
            <option>{"<20"}</option>
            <option>20–100</option>
            <option>100–500</option>
            <option>500+</option>
          </select>
          <div className="text-danger small mb-2">{errors.volume}</div>

          {/* Method */}
          <label className="form-label small">Current method</label>
          <select
            name="method"
            className={`form-select mb-1 ${errors.method && "is-invalid"}`}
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
          <div className="text-danger small mb-2">{errors.method}</div>

          {/* Pain */}
          <label className="form-label small">Pain level</label>
          <select
            name="pain"
            className={`form-select mb-1 ${errors.pain && "is-invalid"}`}
            value={form.pain}
            onChange={handleChange}
          >
            <option value="">Select</option>
            <option>Not painful</option>
            <option>Slightly annoying</option>
            <option>Very time consuming</option>
            <option>Extremely frustrating</option>
          </select>
          <div className="text-danger small mb-2">{errors.pain}</div>

          {/* Price */}
          <label className="form-label small">Monthly budget</label>
          <select
            name="price"
            className={`form-select mb-1 ${errors.price && "is-invalid"}`}
            value={form.price}
            onChange={handleChange}
          >
            <option value="">Select</option>
            <option>₹500</option>
            <option>₹1000</option>
            <option>₹2000+</option>
            <option>Need free version</option>
          </select>
          <div className="text-danger small mb-3">{errors.price}</div>

          <button
            disabled={loading}
            className="btn btn-dark w-100 py-2"
            onClick={handleSubmit}
          >
            {loading ? "Submitting..." : "Get Early Access 🚀"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DemoForm;