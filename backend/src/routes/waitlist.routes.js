import { Router } from "express";
import rateLimit from "express-rate-limit";
import Waitlist from "../models/Waitlist.js";
import { validateWaitlist } from "../middleware/validateInput.js";

const router = Router();

const limiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many submissions. Try again in an hour." },
});

router.post("/", limiter, validateWaitlist, async (req, res) => {
  try {
    const { name, email, phone, exam } = req.body;
    const existing = await Waitlist.findOne({ $or: [{ email }, { phone }] });
    if (existing) {
      return res
        .status(409)
        .json({ message: "Already on the waitlist. Sit tight." });
    }
    const doc = await Waitlist.create({ name, email, phone, exam });
    // TODO: replace with WhatsApp Business API or nodemailer once credentials exist
    console.log(
      `[waitlist] NEW | name=${name} email=${email} phone=${phone} exam=${exam}`
    );
    res.status(201).json({ message: "Added to waitlist", id: doc._id });
  } catch (err) {
    console.error("[waitlist] error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
