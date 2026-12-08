import jwt from "jsonwebtoken";

export const generateToken = (user_id, res) => {
  const { JWT_SECRET, NODE_ENV } = process.env;
  if (!JWT_SECRET) throw new Error("JWT is not configured");
  const token = jwt.sign({ user_id: user_id }, JWT_SECRET, {
    expiresIn: "7d",
  });

  res.cookies("jwt", token, {
    maxAge: 7 * 24 * 60 * 60 * 1000, // milisseconde
    httpOnly: true, // contre les attaques XSS: cross-site scripting
    sameSite: "strict", // CSRF attacks
    secure: NODE_ENV === "development" ? false : true,
  });

  return token;
};
