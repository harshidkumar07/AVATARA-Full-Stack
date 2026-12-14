# AVATARA — Spaces Beyond Ordinary

A full-stack luxury real-estate experience built with Java, Spring Boot, MySQL, HTML, CSS, and JavaScript.

AVATARA is a real-estate website concept inspired by contemporary architecture and refined living. It brings together an elegant property discovery experience and a functional enquiry management system, allowing visitors to explore residences and connect with the property team.

The project combines thoughtful interface design with practical full-stack development, backend security, database integration, and cloud deployment.

## Live Preview

**Live Website:** [Visit AVATARA](https://avatara-frontend.parmarharshid23.workers.dev)

![AVATARA Homepage](screenshots/homepage.jpg)

![Residences](screenshots/residences.jpg)

![Journal](screenshots/journal.jpg)

![Admin Dashboard](screenshots/admin-dashboard.png)

## The Problem & Our Approach

Real-estate websites can often feel cluttered, make property information difficult to explore, and create unnecessary friction when contacting a property team.

AVATARA approaches this through:

- A clean, architecture-focused browsing experience.
- Dedicated sections for residences, destinations, and experiences.
- A straightforward property enquiry process.
- Responsive layouts for desktop and mobile.
- Backend integration for persistent enquiry management.

## Features

### Frontend

- Responsive website with interactive navigation.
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

| Area             | Technologies               |
| ---------------- | -------------------------- |
| Frontend         | HTML5, CSS3, JavaScript    |
| Backend          | Java 21, Spring Boot       |
| Database         | MySQL, TiDB Cloud          |
| ORM              | Spring Data JPA, Hibernate |
| Security         | Spring Security            |
| Build Tool       | Maven                      |
| Frontend Hosting | Cloudflare Workers         |
| Backend Hosting  | Render                     |
| Database Hosting | TiDB Cloud                 |

## Architecture

The frontend communicates with REST API endpoints through a Cloudflare Worker. The Worker serves the website and forwards API requests to the Spring Boot backend hosted on Render. The backend processes requests through a layered architecture and stores application data in TiDB Cloud.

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
```

## API Overview

| Method | Endpoint                     | Description                          |
| ------ | ---------------------------- | ------------------------------------ |
| POST   | `/api/enquiries`             | Submit a new enquiry                 |
| GET    | `/api/enquiries`             | Retrieve enquiries (admin access)    |
| PATCH  | `/api/enquiries/{id}/status` | Update enquiry status (admin access) |
| DELETE | `/api/enquiries/{id}`        | Delete an enquiry (admin access)     |

### Example Request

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

AVATARA uses three services:

- **Cloudflare Workers:** Hosts the frontend and forwards API requests to the backend.
- **Render:** Hosts the Spring Boot backend using Docker.
- **TiDB Cloud:** Provides the managed MySQL-compatible database.

Database credentials and admin authentication details are configured through environment variables in the hosting environment. Sensitive credentials are not stored in the repository.

## Run Locally

### Prerequisites

- Java 21
- MySQL Server
- Git
- Modern web browser

### 1. Clone the Repository

```bash
git clone <YOUR-REPOSITORY-URL>
cd AVATARA-Full-Stack
```

### 2. Create the Database

```sql
CREATE DATABASE avatara_db;
```

### 3. Configure Environment Variables

The backend requires database credentials and admin authentication details.

On macOS or Linux:

```bash
export DB_USERNAME=root
read -s "DB_PASSWORD?Enter MySQL password: "
export DB_PASSWORD

export ADMIN_USERNAME=your_admin_username
read -s "ADMIN_PASSWORD?Enter admin password: "
export ADMIN_PASSWORD
```

Use your own credentials. Never commit passwords or secret values to GitHub.

### 4. Start the Backend

```bash
cd backend
./mvnw spring-boot:run
```

The backend runs locally on port `8080`.

### 5. Open the Frontend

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

- **Visual Identity:** Obsidian Noir
- **Typography:** Cormorant Garamond and DM Sans
- **Style:** Minimal, architectural, and image-focused.

## Project Status

**Deployed and Functionally Complete**

AVATARA demonstrates frontend experience design, REST API development, backend security, database operations, and cloud deployment in a complete full-stack application.

---

**AVATARA — Spaces Beyond Ordinary.**
