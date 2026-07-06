import { Schema, model } from "mongoose";

const contactSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 120 },
    phone: { type: String, required: true, trim: true },
    service: { type: String, required: true, trim: true, maxlength: 120 },
    message: { type: String, trim: true, maxlength: 2000 },
  },
  { timestamps: true }
);

export default model("Contact", contactSchema);
