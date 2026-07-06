import mongoose from "mongoose";

export async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.warn("[db] MONGO_URI not set — running without a database connection.");
    return null;
  }
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 8000,
    });
    console.log(`[db] MongoDB connected: ${conn.connection.host}`);
    return conn;
  } catch (err) {
    console.error("[db] MongoDB connection failed:", err.message);
    console.warn("[db] Server will continue in offline mode (routes will 500).");
    return null;
  }
}

export { default as mongoose } from "mongoose";
