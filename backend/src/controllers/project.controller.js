
import { z } from "zod";
import prisma from "../config/prisma.js";

// Create Project
export const createProject = async (req, res) => {
  try {
    const schema = z.object({
      title: z.string().trim().min(3).max(100),
      description: z.string().trim().min(10),
      visibility: z.enum(["PUBLIC", "PRIVATE"]).optional(),
    });

    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid project details",
      });
    }

    const { title, description, visibility } = result.data;

    const project = await prisma.project.create({
      data: {
        title,
        description,
        visibility: visibility || "PUBLIC",
        ownerId: req.user.id,
        members: {
          create: {
            userId: req.user.id,
            role: "OWNER",
          },
        },
      },
      include: {
        owner: {
          select: {
            id: true,
            name: true,
          },
        },
        members: true,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Project created successfully",
      project,
    });
  } catch (error) {
    console.error("Create Project Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Get All Projects
export const getProjects = async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      where: {
        OR: [
          { visibility: "PUBLIC" },
          { ownerId: req.user.id },
        ],
      },
      include: {
        owner: {
          select: {
            id: true,
            name: true,
          },
        },
        _count: {
          select: {
            members: true,
            applications: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      message: "Projects fetched successfully",
      projects,
    });
  } catch (error) {
    console.error("Get Projects Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Get Project By ID
export const getProjectById = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await prisma.project.findUnique({
      where: { id },
      include: {
        owner: {
          select: {
            id: true,
            name: true,
          },
        },
        skills: {
          include: {
            skill: true,
          },
        },
        members: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    if (
      project.visibility === "PRIVATE" &&
      project.ownerId !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to view this project",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Project fetched successfully",
      project,
    });
  } catch (error) {
    console.error("Get Project By ID Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

 // Update Project
export const updateProject = async (req, res) => {
  try {
    const { id } = req.params;

    const schema = z.object({
      title: z.string().trim().min(3).max(100).optional(),
      description: z.string().trim().min(10).optional(),
      visibility: z.enum(["PUBLIC", "PRIVATE"]).optional(),
      status: z.enum([
        "IDEA",
        "IN_PROGRESS",
        "COMPLETED",
        "ARCHIVED",
      ]).optional(),
    }).refine(
      (data) => Object.keys(data).length > 0,
      { message: "At least one field is required" }
    );

    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid project details",
      });
    }

    const existingProject = await prisma.project.findUnique({
      where: { id },
    });

    if (!existingProject) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    if (existingProject.ownerId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Only project owner can update this project",
      });
    }

    const project = await prisma.project.update({
      where: { id },
      data: result.data,
    });

    return res.status(200).json({
      success: true,
      message: "Project updated successfully",
      project,
    });
  } catch (error) {
    console.error("Update Project Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

 // Delete Project
export const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await prisma.project.findUnique({
      where: { id },
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    if (project.ownerId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Only project owner can delete this project",
      });
    }

    await prisma.project.delete({
      where: { id },
    });

    return res.status(200).json({
      success: true,
      message: "Project deleted successfully",
    });
  } catch (error) {
    console.error("Delete Project Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
