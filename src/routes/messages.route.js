import express from "express";
import { protectedRoute } from "../middlewares/auth.middelware.js";
import {
  getAllContacts,
  getChatPartners,
  getMessagesByUserId,
  sendMessage,
} from "../controllers/messages.controller.js";

const messagesRoutes = express.Router();

// Il faudra ajouter un rate limiter propre aux messages
messagesRoutes.use(protectedRoute);

messagesRoutes.get("/contacts", getAllContacts);
messagesRoutes.get("/chats", getChatPartners);
messagesRoutes.get("/:id", getMessagesByUserId);

messagesRoutes.post("/send/:id", sendMessage);

export default messagesRoutes;
