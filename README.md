# MedKura Report Management & Status Tracking System

A full-stack application for uploading medical reports, tracking processing status, and viewing generated summaries.

## Tech Stack

- **Backend:** Java 17, Spring Boot 3.2, Spring Security, JWT, JPA/Hibernate
- **Frontend:** React 18, Vite, React Router
- **Database:** MySQL

## Architecture

The application follows a **layered architecture**:
- **Controller** → Handles HTTP requests, validation, delegates to Service
- **Service** → Business logic, orchestration
- **Repository** → Data access (JPA)
- **Entity** → Domain models
- **DTO** → Request/Response objects

Authentication uses JWT (Bearer tokens). The frontend proxies API calls to the backend during development.

## Prerequisites

- **Java 17+** (required for backend) — install via [Adoptium](https://adoptium.net/) or `brew install openjdk@17`
- **Maven** — not required; the project includes `./mvnw` (Maven wrapper)
- Node.js 18+
- MySQL 8+ (optional; H2 in-memory database is used by default)

## Setup & Run

### 1. Database

**Default: H2 (in-memory)** — No setup required. The app uses H2 by default.

**Optional: MySQL** — To use MySQL instead, ensure MySQL is running and either:
- Run with `./mvnw spring-boot:run -Dspring-boot.run.profiles=mysql`
- Or set `spring.profiles.active=mysql` in `application.yml`

### 2. Backend Configuration

Edit `src/main/resources/application.yml` if needed:

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/medkura_reports?createDatabaseIfNotExist=true
    username: root
    password: root  # Change as needed
```

### 3. Start Backend

**Run from the project root directory** (where `pom.xml` and `mvnw` are):

```bash
./mvnw spring-boot:run
```

If you have Maven installed globally, you can use `mvn spring-boot:run` instead.

Backend runs at http://localhost:8080

### 4. Start Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at http://localhost:5173

### 5. Login

**Demo credentials:**
- Email: `user@medkura.com`
- Password: `password123`

A default user is created on first run.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login (returns JWT) |
| POST | `/api/reports` | Upload report (multipart: name, type, reportDate, file) |
| GET | `/api/reports` | List reports (authenticated) |
| GET | `/api/reports/{id}` | Get report detail |
| PATCH | `/api/reports/{id}/status` | Update status (UPLOADED/PROCESSING/COMPLETED) |

## Database Schema

See `database/schema.sql` for the full schema.

**users:** id, email, password  
**reports:** id, user_id, name, type, file_path, status, summary, report_date, created_at, updated_at

## Project Structure

```
├── src/main/java/com/medkura/
│   ├── config/          # Security, Web, Data init
│   ├── controller/      # REST controllers
│   ├── dto/             # Request/Response DTOs
│   ├── entity/          # JPA entities
│   ├── exception/       # Global exception handler
│   ├── repository/      # JPA repositories
│   ├── security/        # JWT filter, JwtService
│   └── service/         # Business logic
├── frontend/
│   ├── src/
│   │   ├── api/         # API client
│   │   ├── components/  # Layout, etc.
│   │   ├── context/     # Auth context
│   │   └── pages/       # Login, Reports, ReportDetail
├── database/
│   └── schema.sql
└── README.md
```

## Screenshots

Screenshots of the working application should be added to a `screenshots/` folder.

## License

MIT
