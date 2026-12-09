import mongoose from "mongoose";
import { ENV } from "./env.js";

export const connectDB = async () => {
  try {
    if (!ENV.NODE_ENV) throw new Error("NODE_ENV is not configured");
    if (ENV.NODE_ENV === "production" && !ENV.MONGO_URI) {
      throw new Error("MONGI_URI is not configured");
    } else if (ENV.NODE_ENV === "development" && !ENV.MONGO_URI_LOCAL) {
      throw new Error("MONGO_URI_LOCAL is not configured.");
    }

    const conn = await mongoose.connect(
      ENV.NODE_ENV === "production" ? ENV.MONGO_URI : ENV.MONGO_URI_LOCAL,
    );
    console.log("MONGO_DB CONNECTED: " + conn.connection.host);
  } catch (error) {
    console.error("Error connection to MONGODB:", error);
    process.exit(1);
  }
};
