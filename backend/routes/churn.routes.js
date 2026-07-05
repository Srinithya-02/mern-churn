import express from "express";
import axios from "axios";

const router = express.Router();

router.post("/predict", async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    const headers = authHeader ? { Authorization: authHeader } : {};
    const mlResponse = await axios.post(
      "http://localhost:8000/predict",
      req.body,
      { headers }
    );

    const { churn_probability, risk } = mlResponse.data;

    // 🔐 Only high-risk users get offers
    if (risk !== "high") {
      return res.json({
        churn_probability,
        risk,
        offers: []
      });
    }

    res.json({
      churn_probability,
      risk,
      offers: [
        "50% off for 2 months",
        "Upgrade to Premium at 20% off"
      ]
    });

  } catch (error) {
    res.status(500).json({ error: "ML service unavailable" });
  }
});

export default router;
