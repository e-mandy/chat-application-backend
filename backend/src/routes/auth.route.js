import express from "express";
import {
  login,
  signup,
  logout,
  update_profile,
} from "../controllers/auth.controller.js";
import { protectedRoute } from "../middlewares/auth.middelware.js";

const authRoutes = express.Router();

authRoutes.post("/signup", signup);
authRoutes.post("/login", login);
authRoutes.post("/logout", logout);

authRoutes.put("/updat-profile", protectedRoute, update_profile);

export default authRoutes;
