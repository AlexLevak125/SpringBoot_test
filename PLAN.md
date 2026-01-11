# Student Management Application - Project Plan

## Overview
A simple web-based CRUD application for managing student records.

---

## 1. User Stories (Requirements)

### US-001: View Student List
**As a** user  
**I want to** see a list of all students  
**So that** I can view the current student records  

**Acceptance Criteria:**
- Display all students in a table format
- Show First Name, Last Name, and Email for each student
- List should load automatically when the page opens

### US-002: Add New Student
**As a** user  
**I want to** add a new student to the system  
**So that** I can register new students  

**Acceptance Criteria:**
- "Add Student" button on the main page navigates to edit.html
- Form with fields: First Name, Last Name, Email
- All fields are required
- Email must be valid format (frontend validation)
- Success message shown after adding
- Redirects back to student list after adding

### US-003: Update Student
**As a** user  
**I want to** edit an existing student's information  
**So that** I can correct or update student data  

**Acceptance Criteria:**
- Edit button for each student in the list
- Navigates to edit.html with student ID
- Pre-populated form with current values
- Ability to update any field
- Success message shown after updating
- Redirects back to student list after updating

### US-004: Delete Student
**As a** user  
**I want to** remove a student from the system  
**So that** I can remove students who are no longer enrolled  

**Acceptance Criteria:**
- Delete button for each student in the list
- Confirmation prompt before deletion
- Success message shown after deleting
- Student list refreshes after deleting

---

## 2. Architecture

### 2.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Docker Container                        │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              Spring Boot Application                 │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌───────────┐  │    │
│  │  │   Static     │  │  REST API    │  │   JPA     │  │    │
│  │  │   Files      │  │  Controller  │  │ Repository│  │    │
│  │  │  (JS/CSS)    │  │              │  │           │  │    │
│  │  └──────────────┘  └──────────────┘  └───────────┘  │    │
│  └─────────────────────────────────────────────────────┘    │
│                              │                               │
│                              ▼                               │
│  ┌─────────────────────────────────────────────────────┐    │
│  │                    PostgreSQL                        │    │
│  │  ┌─────────────────────────────────────────────┐    │    │
│  │  │              students table                  │    │    │
│  │  │  id | first_name | last_name | email        │    │    │
│  │  └─────────────────────────────────────────────┘    │    │
│  └─────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

### 2.2 Technology Stack

| Layer          | Technology                     |
|----------------|--------------------------------|
| Frontend       | HTML, CSS, Vanilla JavaScript  |
| Backend        | Spring Boot 4.0.1 (Java 17+)   |
| Database       | PostgreSQL 15+                 |
| ORM            | Spring Data JPA / Hibernate    |
| Build Tool     | Maven                          |
| Containerization | Docker + Docker Compose      |

### 2.3 Project Structure

```
SpringBoot_test/
├── docker-compose.yml
├── Dockerfile
├── pom.xml
├── src/
│   └── main/
│       ├── java/
│       │   └── com/example/studentapp/
│       │       ├── StudentApplication.java
│       │       ├── controller/
│       │       │   └── StudentController.java
│       │       ├── model/
│       │       │   └── Student.java
│       │       ├── repository/
│       │       │   └── StudentRepository.java
│       │       └── service/
│       │           └── StudentService.java
│       └── resources/
│           ├── application.properties
│           └── static/
│               ├── index.html      # Main page: student list only
│               ├── edit.html       # Add/Edit page: shared form for create and update
│               ├── styles.css      # Shared styles
│               └── app.js          # Shared JavaScript logic
├── PLAN.md
├── Conversation_history.md
└── README.md
```

### 2.4 Database Schema

**Table: students**

| Column     | Type         | Constraints                |
|------------|--------------|----------------------------|
| id         | BIGINT       | PRIMARY KEY, AUTO_INCREMENT|
| first_name | VARCHAR(100) | NOT NULL                   |
| last_name  | VARCHAR(100) | NOT NULL                   |
| email      | VARCHAR(255) | NOT NULL, UNIQUE           |

### 2.5 REST API Endpoints

| Method | Endpoint          | Description         | Request Body              | Response            |
|--------|-------------------|---------------------|---------------------------|---------------------|
| GET    | /api/students     | Get all students    | -                         | List of students    |
| GET    | /api/students/{id}| Get student by ID   | -                         | Single student      |
| POST   | /api/students     | Create new student  | {firstName, lastName, email} | Created student  |
| PUT    | /api/students/{id}| Update student      | {firstName, lastName, email} | Updated student  |
| DELETE | /api/students/{id}| Delete student      | -                         | 204 No Content      |

---

## 3. Implementation Steps

### Phase 1: Project Setup
1. Initialize Spring Boot project with Maven
2. Add dependencies: Spring Web, Spring Data JPA, PostgreSQL Driver
3. Configure application.properties for database connection

### Phase 2: Backend Development
1. Create Student entity class
2. Create StudentRepository interface
3. Create StudentService class
4. Create StudentController with REST endpoints

### Phase 3: Frontend Development
1. Create index.html with student table and "Add Student" button
2. Create edit.html as shared form for both Add and Update operations
3. Create styles.css for shared styling across both pages
4. Create app.js with CRUD operations using Fetch API

**Page Flow:**
- `index.html` - Lists all students with Edit/Delete buttons per row, plus "Add Student" button
- Click "Add Student" → navigates to `edit.html` (no ID parameter)
- Click "Edit" → navigates to `edit.html?id={studentId}`
- `edit.html` - Checks for ID in URL:
  - No ID: Empty form, "Save" creates new student (POST)
  - Has ID: Pre-filled form, "Save" updates student (PUT)
- After save → redirects back to index.html

### Phase 4: Docker Setup
1. Create Dockerfile for Spring Boot application
2. Create docker-compose.yml with app and PostgreSQL services
3. Configure environment variables for database connection

### Phase 5: Testing & Deployment
1. Build and test locally
2. Build Docker images
3. Run with docker-compose

---

## 4. Decisions Made

| Question | Decision |
|----------|----------|
| Database | PostgreSQL |
| Spring Boot Version | 4.0.1 (stable) |
| Validation | Frontend only (email format validation in JavaScript) |
| Sample Data | Yes - 10 pre-loaded sample students |
| Port | localhost:8080 |
| Frontend Architecture | Multi-page with shared edit.html form |

---

## 5. Sample Data (10 Students)

The following students will be pre-loaded on application startup:

| First Name | Last Name | Email |
|------------|-----------|-------|
| John | Smith | john.smith@email.com |
| Emma | Johnson | emma.johnson@email.com |
| Michael | Williams | michael.williams@email.com |
| Sarah | Brown | sarah.brown@email.com |
| David | Jones | david.jones@email.com |
| Lisa | Garcia | lisa.garcia@email.com |
| James | Miller | james.miller@email.com |
| Jennifer | Davis | jennifer.davis@email.com |
| Robert | Martinez | robert.martinez@email.com |
| Emily | Anderson | emily.anderson@email.com |
