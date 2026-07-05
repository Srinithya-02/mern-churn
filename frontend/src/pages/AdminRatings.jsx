import { useEffect, useState } from "react";
import axios from "axios";

function AdminRatings() {
  const [ratings, setRatings] = useState([]);

  useEffect(() => {
    fetchRatings();
  }, []);

  const fetchRatings = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://127.0.0.1:8000/feedback/all",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setRatings(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>🎬 User Movie Ratings</h2>

      <div style={styles.table}>
        <div style={styles.headerRow}>
          <div>User Email</div>
          <div>Movie</div>
          <div>Rating</div>
          <div>Date</div>
        </div>

        {ratings.map((item, index) => (
          <div key={index} style={styles.row}>
            <div>{item.user_email}</div>
            <div>{item.movie}</div>
            <div style={styles.rating}>{item.rating}</div>
            <div>
              {new Date(item.created_at).toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0f172a",
    padding: "40px",
    color: "white",
  },
  title: {
    marginBottom: "30px",
  },
  table: {
    background: "#1e293b",
    borderRadius: "12px",
    padding: "20px",
  },
  headerRow: {
    display: "grid",
    gridTemplateColumns: "2fr 2fr 1fr 2fr",
    fontWeight: "bold",
    marginBottom: "15px",
    opacity: 0.8,
  },
  row: {
    display: "grid",
    gridTemplateColumns: "2fr 2fr 1fr 2fr",
    padding: "12px 0",
    borderTop: "1px solid #334155",
  },
  rating: {
    background: "#1d4ed8",
    width: "40px",
    textAlign: "center",
    borderRadius: "20px",
    padding: "6px",
  },
};

export default AdminRatings;