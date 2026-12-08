import express from "express";
import { protectedRoute } from "../middlewares/auth.middelware";
import { getAllContacts } from "../controllers/messages.controller.js";

const messagesRoutes = express.Router();

messagesRoutes.use(protectedRoute);

messagesRoutes.get("/contacts", getAllContacts);
// messagesRoutes.get("/chats", getChatPartners);
messagesRoutes.get("/:id", getMessagesByUserId);

// messagesRoutes.post("/send:id", sendMessage);

export default messagesRoutes;
