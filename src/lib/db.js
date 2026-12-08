import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGI_URI is not configured");
    }
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log("MONGO_DB CONNECTED: " + conn.connection.host);
  } catch (error) {
    console.error("Error connection to MONGODB:", error);
    process.exit(1);
  }
};
