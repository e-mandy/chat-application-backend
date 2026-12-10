import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { ENV } from "../lib/env.js";

// socket est l'utilisateur connecté depuis le frontend
export const socketAuthMiddleware = async (socket, next) => {
  try {
    //extract token from http-only cookies
    const token = socket.handshake.headers.cookie
      ?.split("; ")
      .find((row) => row.startsWith("jwt="))
      ?.split("=")[1];

    if (!token) {
      console.log("Socket connection rejected: No token provided");
      return next(new Error("Unauthorized - No Token Provided"));
    }

    // verify the token
    const decoded = jwt.verify(token, ENV.JWT_SECRET);
    if (!decoded) {
      console.log("Socket connection rejected: Invalid token");
      return next(new Error("Unauthorized - Invalid Token"));
    }

    // find the user from db
    const user = await User.findById(decoded.user_id).select("-password");
    if (!user) return next(new Error("User not found"));

    // attacher l'utiliser retrouvé avec le socket
    socket.user = user;
    socket.user_id = user._id.toString();
    console.log(
      `Socket authenticated for user: ${user.full_name} (${user._id})`,
    );

    next();
  } catch (error) {
    console.log("Error in socket authentication", error.message);
    next(new Error("Unauthorized - Authentication failed"));
  }
};
