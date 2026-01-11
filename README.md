# Student Management Application

A simple CRUD web application for managing student records, built with Spring Boot and PostgreSQL.

## Features

- View list of students
- Add new student
- Edit existing student
- Delete student with confirmation

## Tech Stack

| Layer | Technology |
|-------|------------|
| Backend | Spring Boot 4.0.1 (Java 17) |
| Frontend | Thymeleaf, HTML, CSS |
| Database | PostgreSQL 15 |
| ORM | Spring Data JPA / Hibernate |
| Build | Maven |
| Container | Docker + Docker Compose |

## Prerequisites

- Docker and Docker Compose installed

## Quick Start

1. Clone the repository:
   ```bash
   git clone https://github.com/AlexLevak125/SpringBoot_test.git
   cd SpringBoot_test
   ```

2. Build and run with Docker:
   ```bash
   docker-compose up --build
   ```

3. Open in browser:
   ```
   http://localhost:8080
   ```

## Stopping the Application

```bash
docker-compose down
```

To remove database data as well:
```bash
docker-compose down -v
```

## Project Structure

```
SpringBoot_test/
├── src/main/java/com/example/studentapp/
│   ├── StudentApplication.java
│   ├── DataLoader.java
│   ├── controller/
│   │   ├── StudentController.java   # REST API
│   │   └── WebController.java       # Thymeleaf routes
│   ├── model/
│   │   └── Student.java
│   ├── repository/
│   │   └── StudentRepository.java
│   └── service/
│       └── StudentService.java
├── src/main/resources/
│   ├── application.properties
│   ├── static/
│   │   └── styles.css
│   └── templates/
│       ├── index.html
│       └── edit.html
├── Dockerfile
├── docker-compose.yml
├── pom.xml
└── README.md
```

## API Endpoints

The REST API is available at `/api/students`:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/students | Get all students |
| GET | /api/students/{id} | Get student by ID |
| POST | /api/students | Create new student |
| PUT | /api/students/{id} | Update student |
| DELETE | /api/students/{id} | Delete student |

## Sample Data

The application comes pre-loaded with 10 sample students.

## Version History

| Version | Description |
|---------|-------------|
| v1.0 | Initial release with JavaScript frontend |
| v2.0 | Refactored to Thymeleaf (server-side rendering) |
| v2.1 | UI improvements, removed email uniqueness constraint |

## License

This project is for educational purposes.
