import { useEffect, useState } from "react";
import axios from "axios";
import { Pie, Bar, Line, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { useAuth } from "../context/AuthContext";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function AdminAnalytics() {
  const { admin } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const token = admin?.token || localStorage.getItem("token");

        const res = await axios.get("http://127.0.0.1:8000/analytics/", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setAnalytics(res.data);
      } catch (err) {
        console.error("Analytics error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [admin]);

  if (loading) {
    return (
      <div style={{ color: "white", padding: "40px" }}>
        Loading analytics...
      </div>
    );
  }

  if (!analytics) {
    return (
      <div style={{ color: "white", padding: "40px" }}>
        No analytics data available
      </div>
    );
  }

  /* =========================
     1️⃣ CHURN RISK PIE CHART
  ========================== */

  const churnData = {
    labels: ["Low Risk", "Medium Risk", "High Risk"],
    datasets: [
      {
        data: [
          analytics?.churn_risk?.low ?? 0,
          analytics?.churn_risk?.medium ?? 0,
          analytics?.churn_risk?.high ?? 0,
        ],
        backgroundColor: ["#22c55e", "#f59e0b", "#ef4444"],
      },
    ],
  };

  /* =========================
     2️⃣ RATING DISTRIBUTION BAR
  ========================== */

  const ratingLabels = Object.keys(analytics?.rating_distribution ?? {});
  const ratingCounts = Object.values(analytics?.rating_distribution ?? {});

  const ratingData = {
    labels: ratingLabels,
    datasets: [
      {
        label: "Ratings Count",
        data: ratingCounts,
        backgroundColor: "rgba(54,162,235,0.7)",
        borderRadius: 6,
      },
    ],
  };

  /* =========================
     3️⃣ USER ENGAGEMENT TREND
  ========================== */

  const engagementLabels = Object.keys(analytics?.engagement_trend ?? {});
  const engagementValues = Object.values(analytics?.engagement_trend ?? {});

  const engagementData = {
    labels: engagementLabels,
    datasets: [
      {
        label: "Active Users",
        data: engagementValues,
        borderColor: "#22c55e",
        backgroundColor: "rgba(34,197,94,0.2)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  /* =========================
     4️⃣ OFFER REDEMPTION
  ========================== */

  const redeemed = analytics?.offer_redemption?.redeemed ?? 0;
  const sent = analytics?.offer_redemption?.sent ?? 0;

  const offerData = {
    labels: ["Redeemed", "Not Redeemed"],
    datasets: [
      {
        data: [redeemed, Math.max(sent - redeemed, 0)],
        backgroundColor: ["#3b82f6", "#64748b"],
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: "white",
        },
      },
    },
    scales: {
      x: {
        ticks: { color: "white" },
      },
      y: {
        ticks: { color: "white" },
      },
    },
  };

  const cardStyle = {
    background: "#1e293b",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 0 20px rgba(0,0,0,0.4)",
  };

  return (
    <div style={{ padding: "40px", color: "white" }}>
      <h2 style={{ marginBottom: "40px" }}>
        📊 Admin Analytics Dashboard
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2,1fr)",
          gap: "30px",
        }}
      >

        {/* CHURN RISK */}
        <div style={cardStyle}>
          <h3>⚠️ Churn Risk Distribution</h3>
          <div style={{ height: "300px" }}>
            <Pie data={churnData} options={chartOptions} />
          </div>
        </div>

        {/* RATING DISTRIBUTION */}
        <div style={cardStyle}>
          <h3>⭐ Rating Distribution</h3>
          <div style={{ height: "300px" }}>
            <Bar data={ratingData} options={chartOptions} />
          </div>
        </div>

        {/* USER ENGAGEMENT */}
        <div style={cardStyle}>
          <h3>📈 User Engagement Trend</h3>
          <div style={{ height: "300px" }}>
            <Line data={engagementData} options={chartOptions} />
          </div>
        </div>

        {/* OFFER REDEMPTION */}
        <div style={cardStyle}>
          <h3>🎁 Offer Redemption</h3>
          <div style={{ height: "300px" }}>
            <Doughnut data={offerData} options={chartOptions} />
          </div>
        </div>

      </div>
    </div>
  );
}

export default AdminAnalytics;