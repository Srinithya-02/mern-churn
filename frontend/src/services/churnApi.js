import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api/churn",
});

export const predictChurn = async (payload) => {
  const res = await api.post("/predict", payload);
  return res.data;
};
