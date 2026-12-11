import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/appointments", appointmentRoutes);

const PORT = process.env.PORT || 5010;
mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/medislot_db")
  .then(() => app.listen(PORT, () => console.log(`MediSlot API on ${PORT}`)))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
