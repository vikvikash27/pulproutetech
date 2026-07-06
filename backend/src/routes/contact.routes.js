import { Router } from "express";
import rateLimit from "express-rate-limit";
import Contact from "../models/Contact.js";
import { validateContact } from "../middleware/validateInput.js";

const router = Router();

const limiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many enquiries. Try again in an hour." },
});

router.post("/", limiter, validateContact, async (req, res) => {
  try {
    const { name, phone, service, message } = req.body;
    const doc = await Contact.create({ name, phone, service, message });
    // TODO: replace with WhatsApp Business API or nodemailer once credentials exist
    console.log(
      `[contact] NEW | name=${name} phone=${phone} service=${service} msg=${(message || "").slice(0, 80)}`
    );
    res.status(201).json({ message: "Enquiry received", id: doc._id });
  } catch (err) {
    console.error("[contact] error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
