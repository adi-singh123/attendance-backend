import express from "express";
import {
  markAttendance,
  getMyAttendance,
} from "../controllers/attendance.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

// Protected routes
router.post("/mark", authMiddleware, markAttendance);
router.get("/me", authMiddleware, getMyAttendance);

export default router;
