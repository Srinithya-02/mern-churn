import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";

function UserProfile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setError("");
        const token = localStorage.getItem("token");
        const res = await axios.get("http://127.0.0.1:8000/auth/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfile(res.data);
      } catch (err) {
        const detail = err.response?.data?.detail;
        setError(detail || "Failed to load profile");
      }
    };

    fetchProfile();
  }, []);

  return (
    <div className="center-page">
      <div className="profile-card">
        <div className="profile-card-header">
          <h2>User Profile</h2>
          <p className="muted">Your account details</p>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        {!profile ? (
          <div className="muted">Loading profile…</div>
        ) : (
          <div className="profile-rows">
            <div className="profile-row">
              <span className="profile-label">Full name</span>
              <span className="profile-value">{profile.full_name || "—"}</span>
            </div>
            <div className="profile-row">
              <span className="profile-label">Email</span>
              <span className="profile-value">{profile.email || "—"}</span>
            </div>
            <div className="profile-row">
              <span className="profile-label">Age</span>
              <span className="profile-value">
                {profile.age ?? profile.age === 0 ? profile.age : "—"}
              </span>
            </div>
            <div className="profile-row">
              <span className="profile-label">Gender</span>
              <span className="profile-value">{profile.gender || "—"}</span>
            </div>
            <div className="profile-row">
              <span className="profile-label">Subscription</span>
              <span className="profile-value">
                {profile.subscription_plan || "—"}
              </span>
            </div>
            <div className="profile-row">
              <span className="profile-label">Device</span>
              <span className="profile-value">{profile.device_type || "—"}</span>
            </div>
          </div>
        )}

        <div className="profile-actions">
          <button
            className="btn btn-secondary"
            onClick={() => navigate("/user/dashboard")}
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;

