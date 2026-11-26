
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  // 1. Add Skills
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "Python",
    "Java",
    "PostgreSQL",
    "MongoDB",
    "UI/UX Design",
  ];

  for (const name of skills) {
    await prisma.skill.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  // 2. Create Demo User and Profile
  const user = await prisma.user.upsert({
    where: { email: "demo@yuktra.com" },
    update: {},
    create: {
      name: "Demo User",
      email: "demo@yuktra.com",
      passwordHash: "DEMO_ONLY_NOT_A_REAL_PASSWORD_HASH",
      profile: {
        create: {
          bio: "This is a demo profile for the YUKTRA project.",
          avatarUrl: null,
        },
      },
    },
  });

  // 3. Connect User with Skills
  const userSkills = ["HTML", "CSS", "JavaScript", "React"];

  for (const skillName of userSkills) {
    const skill = await prisma.skill.findUnique({
      where: { name: skillName },
    });

    if (skill) {
      await prisma.userSkill.upsert({
        where: {
          userId_skillId: {
            userId: user.id,
            skillId: skill.id,
          },
        },
        update: {},
        create: {
          userId: user.id,
          skillId: skill.id,
        },
      });
    }
  }

  // 4. Create Demo Project
  const project = await prisma.project.upsert({
    where: {
      id: "11111111-1111-4111-8111-111111111111",
    },
    update: {},
    create: {
      id: "11111111-1111-4111-8111-111111111111",
      title: "YUKTRA Collaboration Platform",
      description:
        "A platform where developers can connect and work together on projects.",
      ownerId: user.id,
      visibility: "PUBLIC",
      status: "IN_PROGRESS",
    },
  });

  // 5. Connect Project with Skills
  const projectSkills = ["HTML", "CSS", "React"];

  for (const skillName of projectSkills) {
    const skill = await prisma.skill.findUnique({
      where: { name: skillName },
    });

    if (skill) {
      await prisma.projectSkill.upsert({
        where: {
          projectId_skillId: {
            projectId: project.id,
            skillId: skill.id,
          },
        },
        update: {},
        create: {
          projectId: project.id,
          skillId: skill.id,
        },
      });
    }
  }

  // 6. Add Project Owner as a Member
  await prisma.projectMember.upsert({
    where: {
      projectId_userId: {
        projectId: project.id,
        userId: user.id,
      },
    },
    update: {
      role: "OWNER",
    },
    create: {
      projectId: project.id,
      userId: user.id,
      role: "OWNER",
    },
  });

  // 7. Create Demo Applicant
  const applicant = await prisma.user.upsert({
    where: {
      email: "applicant@yuktra.com",
    },
    update: {},
    create: {
      name: "Demo Applicant",
      email: "applicant@yuktra.com",
      passwordHash: "DEMO_ONLY_NOT_A_REAL_PASSWORD_HASH",
    },
  });

  // 8. Create Project Application
  await prisma.application.upsert({
    where: {
      projectId_userId: {
        projectId: project.id,
        userId: applicant.id,
      },
    },
    update: {},
    create: {
      projectId: project.id,
      userId: applicant.id,
      status: "PENDING",
      message: "I want to join this project.",
    },
  });

  // Success Messages
  console.log("Skills added successfully!");
  console.log("Demo User and Profile created successfully!");
  console.log("User skills connected successfully!");
  console.log("Demo Project created:", project.title);
  console.log("Project skills connected successfully!");
  console.log("Project Member created successfully!");
  console.log("Demo Applicant created successfully!");
  console.log("Application created successfully!");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
