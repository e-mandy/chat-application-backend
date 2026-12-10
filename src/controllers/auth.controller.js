import User from "../models/User.js";
import bcrypt from "bcryptjs";
import { generateToken, cookieOptions } from "../lib/utils.js";
import { sendWelcomeEmail } from "../emails/emailHandlers.js";
import { ENV } from "../lib/env.js";
import cloudinary from "../lib/cloudinary.js";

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
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Invalid email format",
      });
    }

    const user = await User.findOne({ email: email });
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

      try {
        // Pas de await ici
        sendWelcomeEmail(savedUser.email, savedUser.full_name, ENV.CLIENT_URL);
      } catch (error) {
        console.error("Failed to send welcome email:", error);
      }

      res.status(201).json({
        _id: new_user._id,
        full_name: new_user.full_name,
        email: new_user.email,
        profile_pic: new_user.profile_pic,
      });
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

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Email and password are required" });

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isPasswrodCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswrodCorrect)
      return res.status(400).json({ message: "Invalid creadentials" });

    generateToken(user._id, res);

    res.status(201).json({
      _id: user._id,
      full_name: user.full_name,
      email: user.email,
      profile_pic: user.profile_pic,
    });
  } catch (error) {
    console.error("Error in login controller", error);
    res.status(500).json({ messag: "Internal server error" });
  }
};

export const logout = (_, res) => {
  res.cookie("jwt", "", { maxAge: 0, ...cookieOptions(ENV.NODE_ENV) });
  res.status(200).json({ message: "Logged out successfully" });
};

export const update_profile = async (req, res) => {
  try {
    const { profile_pic } = req.body;
    if (!profile_pic)
      return res.status(400).json({ message: "Profile picture is required" });

    const user_id = req.user._id;

    const uploadResponse = await cloudinary.uploader.upload(profile_pic);

    const updatedUser = await User.findByIdAndUpdate(
      user_id,
      { profile_pic: uploadResponse.secure_url },
      { new: true },
    ).select("-password");

    res.status(200).json(updatedUser);
  } catch (error) {
    console.log("Error in the profileUpdate:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
