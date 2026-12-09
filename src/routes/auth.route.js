import express from "express";
import {
  login,
  signup,
  logout,
  update_profile,
} from "../controllers/auth.controller.js";
import { protectedRoute } from "../middlewares/auth.middelware.js";
import { arcjetProtection } from "../middlewares/arcjet.middleware.js";

const authRoutes = express.Router();

authRoutes.use(arcjetProtection);

authRoutes.post("/signup", signup);
authRoutes.post("/login", login);
authRoutes.post("/logout", logout);

authRoutes.put("/update-profile", protectedRoute, update_profile);

// Vérifie si un utilisateur est effectivement connecté
authRoutes.get("/check", protectedRoute, (req, res) =>
  res.status(200).json(req.user),
);

export default authRoutes;
