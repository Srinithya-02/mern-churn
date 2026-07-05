import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const navigate = useNavigate();
  const { logout, admin } = useAuth();

  const [form, setForm] = useState({
    age: 35,
    gender: "Male",
    subscription_plan: "Basic",
    hours_per_week: 3,
    sessions_per_week: 1,
    tenure_months: 3,
    device_type: "Mobile",
    monthly_fee: 199,
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [encodedOpen, setEncodedOpen] = useState(false);

  /* ====================== */
  /* Form Handler           */
  /* ====================== */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: isNaN(value) ? value : Number(value),
    });
  };

  /* ====================== */
  /* Predict API Call       */
  /* ====================== */
  const predictChurn = async () => {
    setLoading(true);
    try {
      const token = admin?.token || localStorage.getItem("token");

      const res = await axios.post(
        "http://127.0.0.1:8000/predict",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setResult(res.data);
    } catch (err) {
      const msg =
        err.response?.data?.detail ||
        err.message ||
        "Backend not reachable";
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  /* ====================== */
  /* Helper Functions       */
  /* ====================== */
  const getRiskLabel = (risk) => {
    if (!risk) return "—";
    const r = String(risk).toLowerCase();
    if (r === "low") return "Low risk – Likely to stay";
    if (r === "medium") return "Medium risk";
    if (r === "high") return "High risk – Likely to churn";
    return risk;
  };

  const getRiskClass = (risk) => {
    if (!risk) return "risk-neutral";
    return `risk-${String(risk).toLowerCase()}`;
  };

  const formatProbability = (p) => {
    if (p == null) return "—";
    return `${(Number(p) * 100).toFixed(1)}%`;
  };

  return (
    <div className="app-layout">

      {/* ===== LEFT SIDEBAR ===== */}
      <aside className="sidebar">
        <div className="sidebar-content">

          <label>
            Age
            <input type="range" name="age" min="18" max="80"
              value={form.age} onChange={handleChange} />
            <span className="slider-value">{form.age}</span>
          </label>

          <label>
            Gender
            <select name="gender"
              value={form.gender}
              onChange={handleChange}>
              <option>Male</option>
              <option>Female</option>
            </select>
          </label>

          <label>
            Subscription Plan
            <select name="subscription_plan"
              value={form.subscription_plan}
              onChange={handleChange}>
              <option>Basic</option>
              <option>Standard</option>
              <option>Premium</option>
            </select>
          </label>

          <label>
            Hours Watching Per Week
            <input type="range" name="hours_per_week"
              min="0" max="40"
              value={form.hours_per_week}
              onChange={handleChange} />
            <span className="slider-value">{form.hours_per_week}</span>
          </label>

          <label>
            Sessions Per Week
            <input type="range" name="sessions_per_week"
              min="0" max="20"
              value={form.sessions_per_week}
              onChange={handleChange} />
            <span className="slider-value">{form.sessions_per_week}</span>
          </label>

          <label>
            Months Subscribed
            <input type="range" name="tenure_months"
              min="0" max="60"
              value={form.tenure_months}
              onChange={handleChange} />
            <span className="slider-value">{form.tenure_months}</span>
          </label>

          <label>
            Primary Device
            <select name="device_type"
              value={form.device_type}
              onChange={handleChange}>
              <option>Mobile</option>
              <option>Tablet</option>
              <option>TV</option>
              <option>Desktop</option>
            </select>
          </label>

          <label>
            Monthly Fee
            <input type="number"
              name="monthly_fee"
              value={form.monthly_fee}
              onChange={handleChange} />
          </label>

        </div>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main className="main-content">

        <header className="main-header">
          <span className="header-deploy">
            Admin Dashboard
          </span>

          <div style={{ display: "flex", gap: "10px" }}>

            <button
              className="btn btn-secondary"
              onClick={() => navigate("/admin/profile")}
            >
              Profile
            </button>

            <button
              className="btn btn-primary"
              onClick={() => navigate("/admin/feedback")}
            >
              View User Ratings
            </button>

            {/* ✅ NEW ANALYTICS BUTTON */}
            <button
              className="btn btn-success"
              onClick={() => navigate("/admin/analytics")}
            >
              View Analytics
            </button>

            <button
              className="btn btn-danger"
              onClick={() => {
                logout();
                navigate("/login");
              }}
            >
              Logout
            </button>

          </div>
        </header>

        {/* ===== SUMMARY CARDS ===== */}
        <div className="summary-cards">

          <div className="summary-card">
            <span className="summary-label">PLAN</span>
            <span className="summary-value">{form.subscription_plan}</span>
          </div>

          <div className="summary-card">
            <span className="summary-label">HOURS/WEEK</span>
            <span className="summary-value">{form.hours_per_week} h</span>
          </div>

          <div className="summary-card">
            <span className="summary-label">TENURE</span>
            <span className="summary-value">{form.tenure_months} mo</span>
          </div>

          <div className="summary-card">
            <span className="summary-label">AGE</span>
            <span className="summary-value">{form.age}</span>
          </div>

        </div>

        {/* ===== PREDICT BUTTON ===== */}
        <button
          className="predict-btn"
          onClick={predictChurn}
          disabled={loading}
        >
          {loading ? "Predicting..." : "Predict Churn Risk"}
        </button>

        {/* ===== RESULT SECTION ===== */}
        {result && (
          <section className="prediction-result">

            <h3 className="result-title">Prediction Result</h3>

            <div className={`result-bar ${getRiskClass(result.risk)}`}>
              ✓ {getRiskLabel(result.risk)}
            </div>

            <div className={`result-prob ${getRiskClass(result.risk)}`}>
              Churn probability: {formatProbability(result.churn_probability)}
            </div>

            {result.risk === "high" && (
              <button
                className="btn btn-secondary"
                onClick={() => navigate("/admin/offers")}
              >
                🎁 Add / Manage Retention Offers
              </button>
            )}

          </section>
        )}

      </main>
    </div>
  );
}

export default Dashboard;
