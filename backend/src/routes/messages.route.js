import express from "express";

const messagesRoutes = express.Router();

messagesRoutes.get("/contacts", getAllContacts);
// messagesRoutes.get("/chats", getChatPartners);
// messagesRoutes.get("/:id", getMessagesByUserId);

// messagesRoutes.post("/send:id", sendMessage);

export default messagesRoutes;
