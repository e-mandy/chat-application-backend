import cloudinary from "../lib/cloudinary.js";
import { getReceiverSocektId, io } from "../lib/socket.js";
import Message from "../models/Message.js";
import User from "../models/User.js";

export const getAllContacts = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;

    const filteredUsers = await User.find({
      _id: { $ne: loggedInUserId },
    }).select("-password");

    res.status(200).json(filteredUsers);
  } catch (error) {
    console.log("Error in getAllContacts:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getChatPartners = async (req, res) => {
  try {
    const loggedUserId = req.user._id;

    // find all the messages where the logged user is either sender of receiver
    const messages = await Message.find({
      $or: [{ sender_id: loggedUserId }, { receiver_id: loggedUserId }],
    });

    // Pour éviter les duplications d'id, on transforme le tableau en un Set et on spread dans un autre tableau
    const chatPartnersIds = [
      ...new Set(
        messages.map((msg) =>
          msg.sender_id.toString() === loggedUserId.toString()
            ? msg.receiver_id.toString()
            : msg.sender_id.toString(),
        ),
      ),
    ];

    const chatPartners = await User.find({
      _id: {
        $in: chatPartnersIds,
      },
    }).select("-password");

    res.status(200).json(chatPartners);
  } catch (error) {
    console.log("Error in getChatPatners:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getMessagesByUserId = async (req, res) => {
  try {
    const my_id = req.user._id;
    const { id: userToChatId } = req.params;

    const messages = await Message.find({
      $or: [
        { sender_id: my_id, receiver_id: userToChatId },
        { sender_id: userToChatId, receiver_id: my_id },
      ],
    });

    res.status(200).json(messages);
  } catch (error) {
    console.log("Error in getMessageByUserId:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const { text, image } = req.body;
    const { id: receiver_id } = req.params;
    const sender_id = req.user._id;

    if (!text) return res.status(400).json({ message: "Text is required." });
    if (sender_id.equals(receiver_id))
      return res
        .status(400)
        .json({ message: "Cannot send message to yourself." });

    const receiverExists = await User.findById(receiver_id);
    if (!receiverExists)
      return res.status(404).json({ message: "Receiver not found" });

    let image_url;
    if (image) {
      // upload en base64 sur cloudinary
      const uploadResponse = await cloudinary.uploader.upload(image);
      image_url = uploadResponse.secure_url;
    }

    const new_message = new Message({
      sender_id,
      receiver_id,
      text,
      image: image_url,
    });

    await new_message.save();

    // Si l'utilisateur est connecté, on lui envoie directement le message en temps réel.
    const receiverSockerId = getReceiverSocektId(receiver_id);
    if (receiverSockerId) {
      io.to(receiverSockerId).emit("newMessage", new_message);
    }

    res.status(201).json(new_message);
  } catch (error) {
    console.log("Error in sendMessage:", error);
    res.status(500).json({ message: "Server error" });
  }
};
