
import express from "express";

import {
  createContactMessage,
  getContactMessages,
  markContactMessageRead,
  deleteContactMessage
} from "../controllers/contact.controller.js";

import { requireAdmin } from "../middleware/auth.middleware.js";

const router = express.Router();

// Public API: Anyone can submit a contact message
router.post("/", createContactMessage);

// Private APIs: Admin login required
router.get("/", requireAdmin, getContactMessages);
router.patch("/:id/read", requireAdmin, markContactMessageRead);
router.delete("/:id", requireAdmin, deleteContactMessage);

export default router;
