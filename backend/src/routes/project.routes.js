
import express from "express";

import {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
} from "../controllers/project.controller.js";

import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// Create Project
router.post("/", protect, createProject);

// Get All Projects
router.get("/", protect, getProjects);

// Get Project By ID
router.get("/:id", protect, getProjectById);

// Update Project
router.patch("/:id", protect, updateProject);

// Delete Project
router.delete("/:id", protect, deleteProject);

export default router;