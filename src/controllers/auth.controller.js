import User from "../models/User.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../lib/utils.js";
import { sendWelcomeEmail } from "../emails/emailHandlers.js";
import { ENV } from "../lib/env.js";

export const signup = async (req, res) => {
  const { full_name, email, password } = req.body;

  try {
    if (!full_name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required !!",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Passord must be at least 6 characters",
      });
    }

    // check if the email is valid: regex
    const emailRegex = /^[\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Invalid email format",
      });
    }

    const user = User.findOne({ email });
    if (user) return res.status(400).json({ message: "Email already exists" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const new_user = new User({
      full_name,
      email,
      password: hashedPassword,
    });

    if (new_user) {
      generateToken(new_user._id, res);
      const savedUser = await new_user.save();

      res.status(201).json({
        _id: new_user._id,
        full_name: new_user.full_name,
        email: new_user.email,
        profile_pic: new_user.profile_pic,
      });

      try {
        await sendWelcomeEmail(
          savedUser.email,
          savedUser.full_name,
          ENV.CLIENT_URL,
        );
      } catch (error) {
        console.error("Failed to send welcome email:", error);
      }
    } else {
      res.status(400).json({
        message: "Invalid user data",
      });
    }
  } catch (error) {
    console.log("Error in signup controller:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};
