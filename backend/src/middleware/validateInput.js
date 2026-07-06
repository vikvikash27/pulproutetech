import { normalizePhone } from "./normalizers.js";

function badRequest(res, message) {
  return res.status(400).json({ message });
}

export function validateDemoRequest(req, res, next) {
  const { name, phone, product } = req.body || {};
  if (!name || !name.trim()) return badRequest(res, "Name is required");
  if (!product) return badRequest(res, "Product is required");
  if (!["routebot", "schoolflow", "padhai"].includes(String(product).toLowerCase())) {
    return badRequest(res, "Invalid product");
  }
  const normalized = normalizePhone(phone);
  if (!normalized) {
    return badRequest(res, "A valid 10-digit Indian phone number is required");
  }
  req.body.phone = normalized;
  req.body.product = String(product).toLowerCase();
  if (req.body.name) req.body.name = req.body.name.trim();
  next();
}

export function validateContact(req, res, next) {
  const { name, phone, service } = req.body || {};
  if (!name || !name.trim()) return badRequest(res, "Name is required");
  if (!service || !service.trim()) return badRequest(res, "Service is required");
  const normalized = normalizePhone(phone);
  if (!normalized) {
    return badRequest(res, "A valid 10-digit Indian phone number is required");
  }
  req.body.phone = normalized;
  req.body.name = req.body.name.trim();
  req.body.service = req.body.service.trim();
  if (req.body.message) req.body.message = req.body.message.trim().slice(0, 2000);
  next();
}

export function validateWaitlist(req, res, next) {
  const { name, email, phone, exam } = req.body || {};
  if (!name || !name.trim()) return badRequest(res, "Name is required");
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return badRequest(res, "A valid email is required");
  }
  const normalized = normalizePhone(phone);
  if (!normalized) {
    return badRequest(res, "A valid 10-digit Indian phone number is required");
  }
  if (exam && !["NEET", "JEE", "UPSC", "Other"].includes(String(exam))) {
    return badRequest(res, "Invalid exam target");
  }
  req.body.phone = normalized;
  req.body.email = email.trim().toLowerCase();
  req.body.name = req.body.name.trim();
  if (req.body.exam) req.body.exam = String(req.body.exam).trim();
  next();
}
