# AVATARA — Spaces Beyond Ordinary

A full-stack luxury real-estate experience built with Java, Spring Boot, MySQL, HTML, CSS, and JavaScript.

AVATARA is a website concept inspired by contemporary architecture and luxury living. It combines visual property exploration with a simple enquiry experience, supported by a backend that processes and stores visitor enquiries.

The project focuses on bringing thoughtful interface design and practical full-stack functionality together.

## Live Preview

**Live Website:** https://avatara-frontend.parmarharshid23.workers.dev

![AVATARA Homepage](screenshots/homepage.jpg)

![Residences](screenshots/residences.jpg)

![Journal](screenshots/journal.jpg)

![Admin Dashboard](screenshots/admin-dashboard.png)

## The Problem & Our Approach

Property websites can sometimes feel cluttered, make property information difficult to explore, and create unnecessary friction when contacting a property team.

AVATARA addresses these challenges through:

- A clean, architecture-focused browsing experience.
- Dedicated sections for residences, destinations, and experiences.
- A straightforward enquiry process.
- Responsive layouts for desktop and mobile.
- Backend integration for persistent enquiry storage.

## Features

### Frontend

- Responsive website and interactive navigation.
- Architecture-focused visual presentation.
- Residence, destination, and experience sections.
- Interactive journal reader.
- Enquiry form with validation and submission feedback.

### Admin Interface

- Separate admin login interface.
- Secure admin authentication.
- Dashboard with enquiry statistics.
- View and manage visitor enquiries.
- Update enquiry statuses.

### Backend

- Spring Boot REST APIs for enquiry management.
- MySQL-compatible database integration using Spring Data JPA and Hibernate.
- Layered architecture with controllers, services, repositories, and entities.
- Request validation and centralized exception handling.
- Spring Security configuration and admin authentication.

## Tech Stack

| Area | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Java 21, Spring Boot |
| Database | MySQL, TiDB Cloud |
| ORM | Spring Data JPA, Hibernate |
| Security | Spring Security |
| Build Tool | Maven |
| Frontend Hosting | Cloudflare Workers |
| Backend Hosting | Render |
| Database Hosting | TiDB Cloud |

## Architecture

AVATARA uses a layered backend architecture. The frontend communicates with REST endpoints through a Cloudflare Worker, while the Spring Boot backend processes requests and interacts with the MySQL-compatible database through Spring Data JPA.

```text
User Browser
     |
     v
Cloudflare Worker
Frontend + API Proxy
     |
     v
Render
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
TiDB Cloud
MySQL-compatible Database
avatara_db
```

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/enquiries` | Submit a new enquiry |
| GET | `/api/enquiries` | Retrieve stored enquiries (admin access) |
| PATCH | `/api/enquiries/{id}/status` | Update enquiry status (admin access) |
| DELETE | `/api/enquiries/{id}` | Delete an enquiry (admin access) |

Example request:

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

## Deployment

AVATARA is deployed using three services:

- **Cloudflare Workers:** Hosts the frontend and forwards API requests to the backend.
- **Render:** Hosts the Spring Boot backend using Docker.
- **TiDB Cloud:** Provides the managed MySQL-compatible database.

The deployed application uses environment variables for database credentials and admin authentication. Sensitive credentials are configured in the hosting environment and are not included in the repository.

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

The backend uses environment variables for database access and admin authentication.

On macOS or Linux:

```bash
export DB_USERNAME=root
read -s "DB_PASSWORD?Enter MySQL password: "
export DB_PASSWORD

export ADMIN_USERNAME=your_admin_username
read -s "ADMIN_PASSWORD?Enter admin password: "
export ADMIN_PASSWORD
```

Use your own credentials locally. Do not commit passwords or secret values to GitHub.

### 4. Start the backend

```bash
cd backend
./mvnw spring-boot:run
```

The backend runs locally on port `8080`.

### 5. Open the frontend

Serve the frontend through a local HTTP server:

```bash
cd frontend
python3 -m http.server 8000
```

Then open:

- Main website: `http://127.0.0.1:8000`
- Admin login: `http://127.0.0.1:8000/admin/index.html`

Keep the backend running on port `8080` while using the website.

## Design Direction

- Visual Identity: Obsidian Noir
- Typography: Cormorant Garamond and DM Sans
- Style: Minimal, architectural, and image-focused.

## Project Status

**Deployed and Functionally Complete.**

AVATARA is a full-stack portfolio project demonstrating frontend experience design, REST API development, authentication, database operations, and cloud deployment.

---

**AVATARA — Spaces Beyond Ordinary.**
