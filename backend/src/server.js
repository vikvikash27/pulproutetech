import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import demoRequestRoutes from "./routes/demoRequest.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import waitlistRoutes from "./routes/waitlist.routes.js";
import { connectDB } from "./config/db.js";

dotenv.config();
const app = express();

const corsOrigin = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(",").map((s) => s.trim())
  : true;

app.use(cors({ origin: corsOrigin }));
app.use(express.json({ limit: "16kb" }));
app.disable("x-powered-by");

app.use("/api/demo-request", demoRequestRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/waitlist", waitlistRoutes);

app.get("/api/health", (req, res) =>
  res.json({
    status: "ok",
    ts: new Date().toISOString(),
    dbState: process.env.MONGO_URI ? "configured" : "unconfigured",
  })
);

app.use((req, res) => res.status(404).json({ message: "Not found" }));
app.use((err, req, res, next) => {
  console.error("[server] unhanded error:", err);
  res.status(500).json({ message: "Server error" });
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () =>
    console.log(`PulpRouteTech API running on port ${PORT}`)
  );
});
