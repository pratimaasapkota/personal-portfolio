
import { jwtVerify } from "jose";

export const requireAdmin = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication required."
      });
    }

    if (!req.jwtSecret) {
      throw new Error("JWT_SECRET is not configured.");
    }

    const token = authHeader.slice(7);

    const secret = new TextEncoder().encode(req.jwtSecret);

    const { payload } = await jwtVerify(token, secret, {
      algorithms: ["HS256"]
    });

    if (!payload.adminId) {
      return res.status(401).json({
        success: false,
        message: "Invalid authentication token."
      });
    }

    req.admin = {
      id: payload.adminId,
      email: payload.email
    };

    return next();

  } catch (error) {
    console.error("Admin authentication error:", error);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired authentication token."
    });
  }
};
