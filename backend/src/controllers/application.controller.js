
import { z } from "zod";
import prisma from "../config/prisma.js";

// Apply to Project
export const applyToProject = async (req, res) => {
  try {
    const schema = z.object({
      projectId: z.string().uuid(),
      message: z.string().trim().max(500).optional(),
    });

    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid application data",
        errors: result.error.issues,
      });
    }

    const { projectId, message } = result.data;

    const project = await prisma.project.findUnique({
      where: { id: projectId },
      select: {
        id: true,
        ownerId: true,
        visibility: true,
      },
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    if (project.ownerId === req.user.id) {
      return res.status(400).json({
        success: false,
        message: "You cannot apply to your own project",
      });
    }

    if (project.visibility !== "PUBLIC") {
      return res.status(403).json({
        success: false,
        message: "Cannot apply to a private project",
      });
    }

    const application = await prisma.application.create({
      data: {
        projectId,
        userId: req.user.id,
        message,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Application submitted successfully",
      data: application,
    });
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "You have already applied to this project",
      });
    }

    console.error("Apply to project error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
// Get My Applications
export const getMyApplications = async (req, res) => {
  try {
    const applications = await prisma.application.findMany({
      where: {
        userId: req.user.id,
      },
      include: {
        project: {
          select: {
            id: true,
            title: true,
            description: true,
            status: true,
            visibility: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      message: "Applications fetched successfully",
      applications,
    });
  } catch (error) {
    console.error("Get my applications error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};