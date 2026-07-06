import { Schema, model } from "mongoose";

const ALLOWED_PRODUCTS = ["routebot", "schoolflow", "padhai"];

const demoRequestSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 120 },
    phone: { type: String, required: true, trim: true },
    product: {
      type: String,
      required: true,
      enum: ALLOWED_PRODUCTS,
      lowercase: true,
    },
    source: { type: String, default: "unknown", trim: true },
  },
  { timestamps: true }
);

demoRequestSchema.index({ phone: 1, product: 1 }, { unique: true });

export default model("DemoRequest", demoRequestSchema);
