import jwt from "jsonwebtoken";
import { ENV } from "./env.js";

export const generateToken = (user_id, res) => {
  const { JWT_SECRET, NODE_ENV } = ENV;
  if (!JWT_SECRET) throw new Error("JWT is not configured");
  const token = jwt.sign({ user_id: user_id }, JWT_SECRET, {
    expiresIn: "7d",
  });

  res.cookie("jwt", token, {
    maxAge: 7 * 24 * 60 * 60 * 1000, // milisseconde
    ...cookieOptions(NODE_ENV),
  });

  return token;
};

// Frontend et backend sont sur des domaines différents en prod :
// le cookie doit être SameSite=None (+ Secure, obligatoire avec None)
// pour être envoyé par le navigateur sur les requêtes cross-site.
export const cookieOptions = (nodeEnv = ENV.NODE_ENV) => {
  const isDev = nodeEnv === "development";
  return {
    httpOnly: true, // contre les attaques XSS: cross-site scripting
    sameSite: isDev ? "lax" : "none",
    secure: !isDev,
  };
};
