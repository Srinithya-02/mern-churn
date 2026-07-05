import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../App.css";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    role: "user", // default
    full_name: "",
    email: "",
    phone: "",
    company: "",
    password: "",
    confirmPassword: "",

    // User-specific fields
    age: "",
    gender: "Male",
    subscription_plan: "Basic",
    hours_per_week: "",
    sessions_per_week: "",
    tenure_months: "",
    device_type: "Mobile",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    const toIntOrNull = (v) => {
      if (v == null || v === "") return null;
      const n = Number(v);
      return Number.isFinite(n) ? Math.trunc(n) : null;
    };

    setLoading(true);

    try {
      const payload =
        form.role === "admin"
          ? {
              role: "admin",
              full_name: form.full_name,
              email: form.email,
              password: form.password,
              phone: form.phone || null,
              company: form.company || null,
            }
          : {
              role: "user",
              full_name: form.full_name,
              email: form.email,
              password: form.password,
              age: toIntOrNull(form.age),
              gender: form.gender,
              subscription_plan: form.subscription_plan,
              hours_per_week: toIntOrNull(form.hours_per_week),
              sessions_per_week: toIntOrNull(form.sessions_per_week),
              tenure_months: toIntOrNull(form.tenure_months),
              device_type: form.device_type,
            };

      await axios.post("http://127.0.0.1:8000/auth/signup", payload);

      setSuccess("Account created successfully! Redirecting...");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      const detail = err.response?.data?.detail;

      if (Array.isArray(detail)) {
        setError(detail.map((e) => e.msg).join(", "));
      } else {
        setError(detail || "Signup failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <form style={styles.card} onSubmit={handleSignup}>
        <h2 style={styles.title}>🆕 Create Account</h2>

        {error && <div style={styles.error}>{error}</div>}
        {success && <div style={styles.success}>{success}</div>}

        {/* Role Selector */}
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <input
          name="full_name"
          placeholder="Full Name"
          value={form.full_name}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <input
          name="confirmPassword"
          type="password"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange}
          required
          style={styles.input}
        />

        {/* Show extra fields only for USER */}
        {form.role === "user" && (
          <>
            <h4 style={{ color: "#94a3b8" }}>OTT Details</h4>

            <input
              name="age"
              type="number"
              placeholder="Age"
              value={form.age}
              onChange={handleChange}
              required
              style={styles.input}
            />

            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              style={styles.input}
            >
              <option>Male</option>
              <option>Female</option>
            </select>

            <select
              name="subscription_plan"
              value={form.subscription_plan}
              onChange={handleChange}
              style={styles.input}
            >
              <option>Basic</option>
              <option>Standard</option>
              <option>Premium</option>
            </select>

            <input
              name="hours_per_week"
              type="number"
              placeholder="Hours per week"
              value={form.hours_per_week}
              onChange={handleChange}
              required
              style={styles.input}
            />

            <input
              name="sessions_per_week"
              type="number"
              placeholder="Sessions per week"
              value={form.sessions_per_week}
              onChange={handleChange}
              required
              style={styles.input}
            />

            <input
              name="tenure_months"
              type="number"
              placeholder="Months subscribed"
              value={form.tenure_months}
              onChange={handleChange}
              required
              style={styles.input}
            />

            <select
              name="device_type"
              value={form.device_type}
              onChange={handleChange}
              style={styles.input}
            >
              <option>Mobile</option>
              <option>Tablet</option>
              <option>TV</option>
              <option>Desktop</option>
            </select>
          </>
        )}

        <button type="submit" disabled={loading} className="btn btn-primary">
          {loading ? "Creating Account..." : "Sign Up"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/login")}
          className="btn btn-secondary"
        >
          Already have an account? Login
        </button>
      </form>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#0f172a",
  },
  card: {
    background: "#1e293b",
    padding: "32px",
    borderRadius: "12px",
    width: "420px",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  title: {
    color: "#fff",
    textAlign: "center",
  },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #334155",
    background: "#0f172a",
    color: "#fff",
  },
  error: {
    color: "#f87171",
    background: "rgba(239, 68, 68, 0.1)",
    padding: "8px",
    borderRadius: "6px",
    fontSize: "0.9rem",
  },
  success: {
    color: "#34d399",
    background: "rgba(16, 185, 129, 0.1)",
    padding: "8px",
    borderRadius: "6px",
    fontSize: "0.9rem",
  },
};

export default Signup;