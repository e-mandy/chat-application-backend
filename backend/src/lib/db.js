import mongoose from "mongoose";
import { ENV } from "./env.js";

export const connectDB = async () => {
  try {
    if (!ENV.MONGO_URI) {
      throw new Error("MONGI_URI is not configured");
    }
    const conn = await mongoose.connect(ENV.MONGO_URI);
    console.log("MONGO_DB CONNECTED: " + conn.connection.host);
  } catch (error) {
    console.error("Error connection to MONGODB:", error);
    process.exit(1);
  }
};
