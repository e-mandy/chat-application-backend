import { Server } from "socket.io";
import http from "http";
import express from "express";
import { ENV } from "./env.js";
import { socketAuthMiddleware } from "../middlewares/socket.auth.middleware.js";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: [ENV.CLIENT_URL],
    credentials: true,
  },
});

io.use(socketAuthMiddleware);

export function getReceiverSocektId(user_id) {
  return userSocketMap[user_id];
}

const userSocketMap = {};

io.on("connection", (socket) => {
  console.log("A user connected", socket.user.full_name);
  const user_id = socket.user_id;
  userSocketMap[user_id] = socket.id;

  // io.emit utilisé pour envoyer un évènement à tous les utlisateurs connectés.
  io.emit("getOnlineUsers", Object.keys(userSocketMap));

  socket.on("disconnect", () => {
    console.log("A user disconnected", socket.user.full_name);
    delete userSocketMap[user_id];
    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  });
});

export { io, app, server };
