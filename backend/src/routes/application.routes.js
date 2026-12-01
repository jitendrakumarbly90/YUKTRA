import express from "express";

import {
  applyToProject,
  getMyApplications,
} from "../controllers/application.controller.js";

import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// Apply to Project
router.post("/", protect, applyToProject);

// Get My Applications
router.get("/my", protect, getMyApplications);

export default router;