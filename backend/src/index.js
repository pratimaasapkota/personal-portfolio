
import express from "express";
import { env } from "cloudflare:workers";
import { httpServerHandler } from "cloudflare:node";

import contactRoutes from "./routes/contact.routes.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();

// CORS configuration
app.use((req, res, next) => {
  const origin = req.headers.origin;

  if (origin === "http://localhost:5173") {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }

  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PATCH, DELETE, OPTIONS"
  );

  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization"
  );

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

// Parse JSON request body
app.use(express.json());

// Connect D1 database and JWT secret
app.use((req, res, next) => {
  req.db = env.pratima_portfolio_db;
  req.jwtSecret = env.JWT_SECRET;
  next();
});

// Home API
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Pratima Portfolio API is running!"
  });
});

// Health API
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    status: "healthy"
  });
});

// Authentication API
app.use("/api/auth", authRoutes);

// Contact API
app.use("/api/contact", contactRoutes);

// Start Express server
app.listen(3000);

export default httpServerHandler({ port: 3000 });
