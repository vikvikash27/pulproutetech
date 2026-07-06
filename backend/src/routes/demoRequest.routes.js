import { Router } from "express";
import rateLimit from "express-rate-limit";
import DemoRequest from "../models/DemoRequest.js";
import { validateDemoRequest } from "../middleware/validateInput.js";

const router = Router();

const limiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many demo requests. Try again in an hour." },
});

router.post("/", limiter, validateDemoRequest, async (req, res) => {
  try {
    const { name, phone, product, source } = req.body;
    const doc = await DemoRequest.create({ name, phone, product, source });
    // TODO: replace with WhatsApp Business API or nodemailer once credentials exist
    console.log(
      `[demo-request] NEW | name=${name} phone=${phone} product=${product} source=${source || "n/a"}`
    );
    res.status(201).json({ message: "Demo request received", id: doc._id });
  } catch (err) {
    console.error("[demo-request] error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
