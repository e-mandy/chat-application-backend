import User from "../models/User";

export const signup = (req, res) => {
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
  } catch (error) {
    //
  }
};
