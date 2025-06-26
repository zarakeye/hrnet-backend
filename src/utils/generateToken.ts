import jwt from "jsonwebtoken";
import config from "../config/config";

export function generateToken(userId: string): string {
  try {
    return jwt.sign({ id: userId }, config.jwtSecret, {
      expiresIn: config.jwtExpire,
    });
  } catch (err) {
    console.error("❌ JWT generation error:", err);
    throw new Error("Error generating token");
  }
}