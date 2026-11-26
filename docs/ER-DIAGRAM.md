
# YUKTRA - Entity Relationship Diagram

```mermaid
erDiagram
    User ||--o| Profile : has
    User ||--o{ UserSkill : has
    Skill ||--o{ UserSkill : assigned_to

    User ||--o{ Project : creates
    Project ||--o{ ProjectSkill : requires
    Skill ||--o{ ProjectSkill : included_in

    User ||--o{ ProjectMember : joins
    Project ||--o{ ProjectMember : contains

    User ||--o{ Application : submits
    Project ||--o{ Application : receives

    User {
        string id PK
        string name
        string email UK
        string passwordHash
    }

    Profile {
        string id PK
        string userId FK
        string bio
        string avatarUrl
    }

    Skill {
        string id PK
        string name UK
    }

    UserSkill {
        string id PK
        string userId FK
        string skillId FK
    }

    Project {
        string id PK
        string title
        string description
        string ownerId FK
        string visibility
        string status
    }

    ProjectSkill {
        string id PK
        string projectId FK
        string skillId FK
    }

    ProjectMember {
        string id PK
        string projectId FK
        string userId FK
        string role
    }

    Application {
        string id PK
        string projectId FK
        string userId FK
        string status
        string message
    }
```
