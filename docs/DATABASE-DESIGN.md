
# YUKTRA - Database Design Documentation

## 1. Introduction

YUKTRA is a collaborative platform where developers can connect, share skills, create projects, and work together.

The database stores user information, developer skills, projects, project members, and applications.

## 2. Database Technology

- Database: PostgreSQL
- ORM: Prisma
- Language: JavaScript / Node.js
- ID Type: UUID

## 3. Database Tables

The database contains 8 main tables.

### 1. User
Stores user information.
- id (Primary Key)
- name
- email (Unique)
- passwordHash
- createdAt
- updatedAt

### 2. Profile
Stores user profile details.
- id (Primary Key)
- userId (Foreign Key)
- bio
- avatarUrl
- availability
- createdAt
- updatedAt

### 3. Skill
Stores available skills.
- id (Primary Key)
- name (Unique)
- createdAt

### 4. UserSkill
Connects users with their skills.
- id (Primary Key)
- userId (Foreign Key)
- skillId (Foreign Key)

### 5. Project
Stores project information.
- id (Primary Key)
- title
- description
- ownerId (Foreign Key)
- visibility
- status
- createdAt
- updatedAt

### 6. ProjectSkill
Connects projects with required skills.
- id (Primary Key)
- projectId (Foreign Key)
- skillId (Foreign Key)

### 7. ProjectMember
Stores project team members.
- id (Primary Key)
- projectId (Foreign Key)
- userId (Foreign Key)
- role
- joinedAt

### 8. Application
Stores applications submitted by users to join projects.
- id (Primary Key)
- projectId (Foreign Key)
- userId (Foreign Key)
- status
- message
- createdAt
- updatedAt

## 4. Relationships

- One User can have one Profile.
- One User can have many Skills through UserSkill.
- One User can create many Projects.
- One Project can have many Skills through ProjectSkill.
- One Project can have many Members.
- One User can submit many Applications.
- One Project can receive many Applications.

## 5. Primary Keys and Foreign Keys

Every main table uses a UUID as its Primary Key.

Foreign Keys connect related tables and maintain data consistency.

Unique constraints prevent duplicate emails, skill names, and repeated user-project or user-skill relationships.

## 6. Indexes and Constraints

- User email is unique.
- Skill name is unique.
- UserSkill has a unique userId and skillId combination.
- ProjectSkill has a unique projectId and skillId combination.
- ProjectMember has a unique projectId and userId combination.
- Application has a unique projectId and userId combination.

## 7. Conclusion

The YUKTRA database is designed using PostgreSQL and Prisma. It provides a structured way to store users, skills, projects, team members, and applications. It helps maintain relationships and data consistency.

## 8. Database Contribution

**Contributor:** Jitendra Kumar

**Role:** Database Developer

### Responsibilities
- Database Design
- Prisma Schema and Models
- Entity Relationship (ER) Diagram
- Primary Keys and Foreign Keys
- Database Relationships and Constraints
- PostgreSQL Database Setup
- Prisma Migrations
- Seed Data
- Database Documentation
