import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";
import { useAuth } from "../context/AuthContext";

function Feedback() {
  const navigate = useNavigate();
  const { admin } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        setError("");
        setLoading(true);
        const token = admin?.token || localStorage.getItem("token");
        const headers = token ? { Authorization: `Bearer ${token}` } : {};
        const res = await axios.get("http://127.0.0.1:8000/feedback", {
          headers,
        });
        setRows(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        const detail = err.response?.data?.detail;
        setError(detail || "Error fetching ratings");
      } finally {
        setLoading(false);
      }
    };

    fetchFeedback();
  }, [admin]);

  return (
    <div className="user-page">
      <header className="page-header">
        <div className="page-title">
          <div className="page-kicker">Admin</div>
          <h2>User Ratings</h2>
        </div>

        <div className="header-actions">
          <button
            className="btn btn-secondary"
            onClick={() => navigate("/admin/dashboard")}
          >
            Back to Dashboard
          </button>
        </div>
      </header>

      {loading ? (
        <div className="muted">Loading…</div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : rows.length === 0 ? (
        <div className="muted">No ratings yet</div>
      ) : (
        <div className="table-wrap">
          <table className="dark-table">
            <thead>
              <tr>
                <th>User Email</th>
                <th>Movie</th>
                <th>Rating</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, idx) => (
                <tr key={`${r.user_email || "u"}-${r.movie_title || "m"}-${idx}`}>
                  <td>{r.user_email || "—"}</td>
                  <td>{r.movie_title || "—"}</td>
                  <td>
                    <span className="rating-pill">{r.rating ?? "—"}</span>
                  </td>
                  <td>
                    {r.created_at
                      ? new Date(r.created_at).toLocaleString()
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Feedback;