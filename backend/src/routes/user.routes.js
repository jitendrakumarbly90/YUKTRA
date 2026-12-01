
import express from "express";

import {
  getUserProfile,
  updateUserProfile,
  changePassword,
} from "../controllers/user.controller.js";

import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// Get Profile
router.get("/profile", protect, getUserProfile);

// Update Profile
router.patch("/profile", protect, updateUserProfile);

// Change Password
router.patch("/change-password", protect, changePassword);

export default router;
