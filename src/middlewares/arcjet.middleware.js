import aj from "../lib/arcjet.js";
import { isSpoofedBot } from "@arcjet/inspect";

export const arcjetProtection = async (req, res, next) => {
  try {
    const decision = await aj.protect(req);

    if (decision.isDenied()) {
      // TEMP: diagnostic de l'IP vue par Arcjet derrière Cloudflare (à retirer)
      console.log("Arcjet denied:", {
        path: req.path,
        arcjetIp: decision.ip,
        xff: req.headers["x-forwarded-for"],
        cfConnectingIp: req.headers["cf-connecting-ip"],
        reason: decision.reason,
      });

      if (decision.reason.isRateLimit()) {
        return res
          .status(429)
          .json({ message: "Rate limit exceeded. Please try again later." });
      } else {
        return res.status(403).json({
          message: "Access denied by security policy.",
        });
      }
    }

    // check for spoofed bots
    if (decision.results.some(isSpoofedBot)) {
      return res.status(403).json({
        error: "Spoofed bot detected",
        message: "Malicious bot activity detected.",
      });
    }

    next();
  } catch (error) {
    console.log("Arcjet proection error", error);
    next();
  }
};
