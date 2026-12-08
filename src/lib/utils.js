import jwt from "jsonwebtoken";

export const generateToken = (user_id, res) => {
  const token = jwt.sign({ user_id: user_id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  res.cookies("jwt", token, {
    maxAge: 7 * 24 * 60 * 60 * 1000, // milisseconde
    httpOnly: true, // contre les attaques XSS: cross-site scripting
    sameSite: "strict", // CSRF attacks
    secure: process.env.NODE_ENV === "development" ? false : true,
  });

  return token;
};
