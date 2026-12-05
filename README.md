# 🚀 SprintBoard

<div align="center">

### Plan. Track. Collaborate. Deliver.

**A Modern Agile Project Management Platform for Small Development Teams**

Organize projects, manage user stories, track tasks and stay updated with automatic deadline notifications.

<br/>

![Java](https://img.shields.io/badge/Java-17%2B-orange?style=for-the-badge&logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.2-brightgreen?style=for-the-badge&logo=springboot)
![React](https://img.shields.io/badge/React-Frontend-blue?style=for-the-badge&logo=react)
![SQLite](https://img.shields.io/badge/SQLite-Database-blue?style=for-the-badge&logo=sqlite)
![JWT](https://img.shields.io/badge/Security-JWT-purple?style=for-the-badge)
![License](https://img.shields.io/badge/Project-Academic%20%7C%20Internship-success?style=for-the-badge)

**📊 Project Management | 📝 User Stories | ✅ Task Tracking | 🔔 Smart Notifications**

</div>

---

## 🌟 1. Project Overview

SprintBoard is a full-stack Agile Project Management application designed to help small development teams organize and manage their work efficiently.

It follows a structured hierarchy:

**Project → User Story → Task**

Users can create projects, break them into user stories, assign tasks, monitor progress and receive notifications about approaching deadlines.

The application provides a centralized workspace with a dashboard for tracking project activities and task completion.

## ✨ 2. Key Features

| Feature | Description |
|---|---|
| 🔐 Authentication | Secure registration and login using JWT |
| 📁 Project Management | Create, view, update and delete projects |
| 📝 User Stories | Organize project requirements into user stories |
| ✅ Task Management | Create, update, delete and track tasks |
| 🎯 Priority Management | Set task and story priorities |
| 📅 Deadline Tracking | Assign due dates to tasks |
| 🔔 Notifications | Automatic reminders for due-today and overdue tasks |
| 📊 Dashboard | View project statistics and task progress |
| 📚 API Documentation | Explore REST APIs using Swagger UI |

## 🛠️ 3. Technology Stack

### Frontend
- React
- JavaScript
- HTML5
- CSS3
- Vite
- React Router
- Lucide React

### Backend
- Java
- Spring Boot
- Spring Web
- Spring Data JPA
- Spring Security
- Hibernate
- JWT Authentication
- BCrypt Password Hashing

### Database
- SQLite
- Hibernate ORM

### Development Tools
- Visual Studio Code
- IntelliJ IDEA
- Git and GitHub
- Postman
- Swagger / OpenAPI
- Maven

## 🏗️ 4. System Architecture

SprintBoard follows a layered full-stack architecture.

```text
             ┌─────────────────────────┐
             │      React Frontend     │
             │                         │
             │ Dashboard / Projects    │
             │ User Stories / Tasks    │
             │ Authentication          │
             └────────────┬────────────┘
                          │
                     REST API
                          │
             ┌────────────▼────────────┐
             │    Spring Boot Backend  │
             │                         │
             │ Controllers             │
             │ Services                │
             │ Repositories            │
             │ JWT Security            │
             └────────────┬────────────┘
                          │
                     Spring Data JPA
                          │
             ┌────────────▼────────────┐
             │       SQLite DB         │
             │                         │
             │ Users                   │
             │ Projects                │
             │ User Stories             │
             │ Tasks                   │
             │ Notifications           │
             └─────────────────────────┘

             Background Notification Worker
                          │
                 Checks task deadlines
                          │
                 Creates notifications
```

### Architecture Layers

- **Presentation Layer:** React components and pages provide the user interface.
- **Controller Layer:** Handles incoming REST API requests.
- **Service Layer:** Contains application business logic.
- **Repository Layer:** Handles database operations using Spring Data JPA.
- **Database Layer:** Stores users, projects, stories, tasks and notifications.
- **Background Worker:** Periodically checks task deadlines and generates notifications.

## 📂 5. Project Hierarchy

SprintBoard organizes development work into three levels.

### 📁 Project
A project represents a complete development initiative.

Examples:
- Website Development
- Mobile Application
- SprintBoard Development

### 📝 User Story
A user story represents a requirement or functionality within a project.

Example:

"As a user, I want to log in securely so that I can access my workspace."

### ✅ Task
A task represents an individual activity required to complete a user story.

Example:
- Design login page
- Create authentication API
- Implement JWT validation

### Task Statuses

| Status | Meaning |
|---|---|
| TODO | Work has not started |
| IN_PROGRESS | Work is currently being done |
| DONE | Work is completed |

### Priority Levels

- 🔴 HIGH
- 🟡 MEDIUM
- 🟢 LOW

## 🗄️ 6. Database Design

SprintBoard uses SQLite for persistent data storage.

### Main Entities

| Entity | Purpose |
|---|---|
| AppUser | Stores user account information |
| Project | Stores project details |
| UserStory | Stores project requirements |
| Task | Stores individual work items |
| Notification | Stores deadline notifications |

### Entity Relationships

```text
AppUser
   │
   └── User account information

Project
   │
   └── One-to-Many
          │
          ▼
       UserStory
          │
          └── One-to-Many
                 │
                 ▼
                Task
                 │
                 └── Related Notifications
```

The database uses primary keys and foreign keys to maintain relationships between projects, user stories and tasks.

JPA entity mappings manage these relationships, while Hibernate handles database table creation and updates.

## 🔗 7. REST API Documentation

SprintBoard provides RESTful APIs for application functionality.

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |

### Project APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/projects` | Get all projects |
| GET | `/api/projects/{id}` | Get project details |
| POST | `/api/projects` | Create a project |
| PUT | `/api/projects/{id}` | Update a project |
| DELETE | `/api/projects/{id}` | Delete a project |

### User Story APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/projects/{projectId}/stories` | Get project stories |
| POST | `/api/projects/{projectId}/stories` | Create a story |
| GET | `/api/stories/{id}` | Get story details |
| PUT | `/api/stories/{id}` | Update a story |
| DELETE | `/api/stories/{id}` | Delete a story |

### Task APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/stories/{storyId}/tasks` | Get story tasks |
| POST | `/api/stories/{storyId}/tasks` | Create a task |
| GET | `/api/tasks/{id}` | Get task details |
| PUT | `/api/tasks/{id}` | Update a task |
| DELETE | `/api/tasks/{id}` | Delete a task |

### Notification APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/notifications` | Get notifications |
| PATCH | `/api/notifications/{id}/read` | Mark notification as read |

### Swagger API Documentation

The project uses OpenAPI and Swagger UI to document and explore REST APIs.

After starting the backend, visit:

`http://localhost:8080/swagger-ui/index.html`

Use the Authorize option to provide a valid JWT bearer token when testing protected endpoints.

## ⚙️ 8. Background Notification Workflow

One important feature of SprintBoard is its automatic task deadline notification system.

The application uses Spring Boot's scheduled task mechanism to periodically check task due dates.

### Workflow

1. The background worker runs every 60 seconds.
2. It checks tasks stored in the database.
3. It skips completed tasks and tasks without due dates.
4. If a task is due today, it generates a `DUE_TODAY` notification.
5. If a task deadline has passed, it generates an `OVERDUE` notification.
6. Notifications are stored in SQLite.
7. The frontend displays notifications in the workspace.

### Failure Handling

- The worker attempts failed processing up to three times.
- A two-second delay is used between retry attempts.
- Processing failures are recorded in application logs.
- The next scheduled execution provides another opportunity to process tasks.
- A unique database constraint on task ID and notification type prevents duplicate notifications of the same type.

**Current implementation note:** Retries happen within the running worker process. There is no separate persistent retry queue. Notifications are stored in the database once successfully created.

## 🔐 9. Security Considerations

SprintBoard includes basic application security measures.

- JWT-based authentication for protected API endpoints.
- BCrypt password hashing instead of storing plain-text passwords.
- Stateless authentication using bearer tokens.
- Spring Security configuration for API access.
- Validation of registration and login inputs.
- Environment-based secret configuration is recommended for deployment.

**Future security improvements:**
- Add project ownership and role-based access control.
- Enforce user-level data isolation.
- Use HTTPS in production.
- Add token expiration and refresh-token management.
- Introduce login rate limiting and stronger input validation.

## 💡 10. Design Decisions and Trade-offs

| Decision | Reason |
|---|---|
| Spring Boot | Provides a structured backend framework and REST API support |
| React | Supports reusable components and a responsive frontend |
| SQLite | Lightweight database suitable for this project |
| Spring Data JPA | Simplifies database access and entity relationships |
| JWT | Supports stateless API authentication |
| Scheduled Worker | Provides automatic deadline checking without requiring a separate message broker |
| Swagger | Makes API documentation and testing easier |

SQLite was selected to keep local setup simple. A production deployment with multiple concurrent users may benefit from PostgreSQL.

## 🚀 11. Getting Started

Follow these steps to run SprintBoard locally.

### Prerequisites

Install the following:

- Java Development Kit
- Node.js and npm
- Git
- A code editor such as VS Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/khanafiatasleem/SprintBoard.git
cd SprintBoard
```

### Step 2: Start the Backend

Open a terminal:

```bash
cd backend
mvnw.cmd spring-boot:run
```

Backend URL:

`http://localhost:8080`

### Step 3: Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

`http://localhost:5173`

### Step 4: Open SprintBoard

Visit:

`http://localhost:5173`

Register an account and log in to access the workspace.

### Step 5: Explore API Documentation

Visit:

`http://localhost:8080/swagger-ui/index.html`

## 📁 12. Project Structure

```text
SprintBoard/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/afia/sprintboard/
│   │   │   │   ├── config/
│   │   │   │   ├── controller/
│   │   │   │   ├── dto/
│   │   │   │   ├── entity/
│   │   │   │   ├── exception/
│   │   │   │   ├── repository/
│   │   │   │   ├── security/
│   │   │   │   ├── service/
│   │   │   │   └── worker/
│   │   │   └── resources/
│   │   └── test/
│   ├── pom.xml
│   └── mvnw.cmd
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── context/
│       ├── hooks/
│       ├── layouts/
│       ├── pages/
│       ├── services/
│       └── styles/
│
├── docs/
│   ├── api/
│   ├── architecture/
│   ├── database/
│   └── security/
│
├── screenshots/
│
├── .gitignore
└── README.md
```

## 🧪 13. Testing

The project includes backend tests and manual API testing.

Testing activities include:

- User registration and login.
- JWT authentication for protected endpoints.
- Project CRUD operations.
- User story CRUD operations.
- Task CRUD operations.
- Notification generation for due and overdue tasks.
- Notification retrieval and read-status updates.
- Swagger API testing.

Backend tests can be executed using:

```bash
cd backend
mvnw.cmd clean install
```

## 🤖 14. AI Usage Disclosure

AI tools were used as development assistance during parts of the project, including debugging, understanding implementation approaches, improving documentation and reviewing code.

The final implementation, integration, testing and project decisions were reviewed as part of the development process.

## 🔮 15. Future Enhancements

Potential improvements include:

- 👥 Team collaboration and project invitations.
- 🔑 Role-based access control.
- 📊 Advanced project analytics and reports.
- 📅 Calendar-based task scheduling.
- 📧 Email notifications.
- 🔄 Real-time updates.
- 🐘 PostgreSQL support for production.
- ☁️ Cloud deployment.
- 🧪 Expanded automated testing.

## 🎯 16. Conclusion

SprintBoard brings project planning, user story organization and task tracking into one workspace.

By combining React, Spring Boot, SQLite, JWT authentication and scheduled background processing, it demonstrates a practical full-stack Agile project management solution.

**Plan smarter. Track better. Deliver together.**

---

<div align="center">

### 💙 Built with Java, Spring Boot, React and SQLite

**SprintBoard — Plan. Track. Collaborate. Deliver.**

</div>

## 🖥️ Application Preview

### 📊 Dashboard
![SprintBoard Dashboard](screenshots/dashboard.png)

### 📁 Project Management
![Projects](screenshots/projects.png)

### 📝 User Stories
![User Stories](screenshots/user-stories.png)

### ✅ Task Management
![Tasks](screenshots/tasks.png)


## 🎥 Project Demo

Watch the complete voice-narrated demonstration:

## 🎥 Project Demo

[▶ Watch SprintBoard Demo](<Demo Video/Sprintboard-Demo.mp4>)

The demonstration covers the technology stack, dashboard, project management, user stories, task management, and background notifications.