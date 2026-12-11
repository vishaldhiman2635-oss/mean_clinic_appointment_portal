import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    slotStart: { type: Date, required: true },
    reason: { type: String, required: true },
    status: { type: String, enum: ["scheduled", "completed", "cancelled"], default: "scheduled" },
  },
  { timestamps: true }
);

appointmentSchema.index({ doctor: 1, slotStart: 1 }, { unique: true });

export default mongoose.model("Appointment", appointmentSchema);
