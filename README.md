# AVATARA — Spaces Beyond Ordinary

**A full-stack luxury real-estate experience built with Java, Spring Boot, MySQL, HTML, CSS, and JavaScript.**

AVATARA is a website concept inspired by contemporary architecture and luxury living. It combines visual property exploration with a simple enquiry experience, supported by a backend that processes and stores visitor enquiries.

The project focuses on bringing thoughtful interface design and practical full-stack functionality together.

---

## Preview

<!-- Add actual project screenshots here -->

_Screenshots coming soon._

## The Problem & Our Approach

Property websites can sometimes feel cluttered, make property information difficult to explore, and create unnecessary friction when contacting a property team.

AVATARA addresses these challenges through:

- A clean, architecture-focused browsing experience.
- Dedicated sections for residences, destinations, and experiences.
- A straightforward enquiry process.
- Responsive layouts for desktop and mobile.
- Backend integration for persistent enquiry storage.

## Features

**Frontend**

- Responsive website and interactive navigation.
- Architecture-focused visual presentation.
- Residence, destination, and experience sections.
- Interactive journal reader.
- Enquiry form with validation and submission feedback.

**Admin Interface**

- Separate admin login interface.
- Admin dashboard interface.

**Backend**

- Spring Boot REST APIs for enquiry management.
- MySQL integration using Spring Data JPA and Hibernate.
- Layered architecture with controllers, services, repositories, and entities.
- Request validation and centralized exception handling.
- Spring Security configuration and admin authentication components.

## Tech Stack

| Area       | Technologies               |
| ---------- | -------------------------- |
| Frontend   | HTML5, CSS3, JavaScript    |
| Backend    | Java 21, Spring Boot       |
| Database   | MySQL                      |
| ORM        | Spring Data JPA, Hibernate |
| Security   | Spring Security            |
| Build Tool | Maven                      |

## Architecture

AVATARA uses a layered backend architecture. The frontend communicates with REST endpoints, while the backend processes requests and interacts with MySQL through Spring Data JPA.

```text
Frontend
HTML / CSS / JavaScript
       |
       | HTTP Requests
       v
Spring Boot REST API
       |
       v
Service Layer
       |
       v
Repository Layer
Spring Data JPA
       |
       v
MySQL Database
avatara_db
```

## API Overview

| Method | Endpoint         | Description               |
| ------ | ---------------- | ------------------------- |
| POST   | `/api/enquiries` | Submit a new enquiry      |
| GET    | `/api/enquiries` | Retrieve stored enquiries |

**Example request:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "residence": "Mountain Residence",
  "message": "I would like to know more about this residence."
}
```

The API validates submitted information and returns appropriate responses, including `201 Created` for successful submissions and `400 Bad Request` for validation errors.

## Run Locally

### Prerequisites

- Java 21
- MySQL Server
- Git
- Modern web browser

### 1. Clone the repository

```bash
git clone <YOUR-REPOSITORY-URL>
cd AVATARA-Full-Stack
```

### 2. Create the database

```sql
CREATE DATABASE avatara_db;
```

### 3. Configure environment variables

The backend uses environment variables for database credentials.

On macOS or Linux:

```bash
export DB_USERNAME=root
read -s "DB_PASSWORD?Enter MySQL password: "
export DB_PASSWORD
```

### 4. Start the backend

```bash
cd backend
./mvnw spring-boot:run
```

The backend runs locally on port `8080`.

### 5. Open the frontend

Open `frontend/index.html` in your browser. Ensure the frontend API configuration points to the running backend.

## Design Direction

- **Visual Identity:** Obsidian Noir
- **Typography:** Cormorant Garamond and DM Sans
- **Style:** Minimal, architectural, and image-focused.

## Project Status

**Functionally complete and tested locally.**

AVATARA is a portfolio project exploring full-stack development, frontend experience design, REST API integration, and database operations.

Not yet deployed publicly.

---

**AVATARA — Spaces Beyond Ordinary.**
