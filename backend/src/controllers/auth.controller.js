
import { SignJWT } from "jose";
import { verifyPassword } from "../utils/password.js";

export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required."
      });
    }

    if (!req.db) {
      throw new Error("Database connection not available.");
    }

    if (!req.jwtSecret) {
      throw new Error("JWT_SECRET is not configured.");
    }

    const admin = await req.db
      .prepare(`
        SELECT id, email, password_hash
        FROM admins
        WHERE email = ?
      `)
      .bind(email.trim().toLowerCase())
      .first();

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    const isValid = await verifyPassword(
      password,
      admin.password_hash
    );

    if (!isValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    const secret = new TextEncoder().encode(req.jwtSecret);

    const token = await new SignJWT({
      adminId: admin.id,
      email: admin.email
    })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("2h")
      .sign(secret);

    return res.json({
      success: true,
      message: "Login successful.",
      token,
      admin: {
        id: admin.id,
        email: admin.email
      }
    });

  } catch (error) {
    console.error("Admin login error:", error);

    return res.status(500).json({
      success: false,
      message: "Login failed."
    });
  }
};
