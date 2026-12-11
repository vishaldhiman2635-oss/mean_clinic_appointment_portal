import express from "express";
import jwt from "jsonwebtoken";
import Appointment from "../models/Appointment.js";

const router = express.Router();

router.use((req, res, next) => {
  const token = (req.headers.authorization || "").replace("Bearer ", "");
  if (!token) return res.status(401).json({ message: "Unauthorized" });
  try {
    req.auth = jwt.verify(token, process.env.JWT_SECRET || "dev_secret");
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
});

router.get("/", async (req, res) => {
  const filter = req.auth.role === "doctor" ? { doctor: req.auth.id } : { patient: req.auth.id };
  const items = await Appointment.find(filter)
    .populate("doctor", "name specialty")
    .populate("patient", "name email")
    .sort({ slotStart: 1 });
  res.json(items);
});

router.post("/", async (req, res) => {
  const { doctorId, slotStart, reason } = req.body;
  const conflict = await Appointment.findOne({ doctor: doctorId, slotStart: new Date(slotStart), status: "scheduled" });
  if (conflict) return res.status(409).json({ message: "Selected time slot is already booked" });

  const appt = await Appointment.create({
    patient: req.auth.id,
    doctor: doctorId,
    slotStart: new Date(slotStart),
    reason,
  });
  res.status(201).json(appt);
});

router.patch("/:id/status", async (req, res) => {
  const appt = await Appointment.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  if (!appt) return res.status(404).json({ message: "Appointment not found" });
  res.json(appt);
});

export default router;
