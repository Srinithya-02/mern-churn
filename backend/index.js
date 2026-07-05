import express from "express";
import cors from "cors";
import churnRoutes from "./routes/churn.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/churn", churnRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
