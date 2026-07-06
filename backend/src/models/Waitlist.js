import { Schema, model } from "mongoose";

const ALLOWED_EXAMS = ["NEET", "JEE", "UPSC", "Other"];

const waitlistSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 120 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    phone: { type: String, required: true, trim: true },
    exam: { type: String, enum: ALLOWED_EXAMS, default: "Other", uppercase: true },
  },
  { timestamps: true }
);

waitlistSchema.index({ email: 1 }, { unique: true });
waitlistSchema.index({ phone: 1 }, { unique: true });

export default model("Waitlist", waitlistSchema);
