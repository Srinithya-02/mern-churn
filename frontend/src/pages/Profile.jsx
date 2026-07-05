import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Profile() {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://127.0.0.1:8000/auth/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setAdmin(res.data);
      } catch (err) {
        console.error("Failed to fetch profile");
      }
    };

    fetchProfile();
  }, []);

  if (!admin) {
    return (
      <div style={styles.loading}>
        Loading profile...
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>👤 Admin Profile</h2>

        <div style={styles.row}>
          <span style={styles.label}>Name</span>
          <span style={styles.value}>{admin.full_name || "—"}</span>
        </div>

        <div style={styles.row}>
          <span style={styles.label}>Email</span>
          <span style={styles.value}>{admin.email}</span>
        </div>

        <div style={styles.row}>
          <span style={styles.label}>Phone</span>
          <span style={styles.value}>{admin.phone || "—"}</span>
        </div>

        <div style={styles.row}>
          <span style={styles.label}>Company</span>
          <span style={styles.value}>{admin.company || "—"}</span>
        </div>

        <button
          className="btn btn-secondary"
          onClick={() => navigate("/admin/dashboard")}
        >
          ← Back to Dashboard
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0f172a",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    background: "#1e293b",
    padding: "40px",
    borderRadius: "16px",
    width: "420px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  title: {
    textAlign: "center",
    color: "#fff",
    marginBottom: "10px",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    padding: "12px 0",
    borderBottom: "1px solid #334155",
  },
  label: {
    color: "#94a3b8",
    fontWeight: 500,
  },
  value: {
    color: "#f8fafc",
    fontWeight: 600,
  },
  loading: {
    color: "white",
    minHeight: "100vh",
    background: "#0f172a",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
  },
};

export default Profile;