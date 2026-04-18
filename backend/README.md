# Citizen Portal Java Backend

This backend provides a simple Java Spring Boot API for the Unified Citizen Service Portal frontend.

## Features
- User registration and login
- JWT authorization
- In-memory demo service data
- Application submission with multipart file upload
- Application status retrieval
- Grievance submission and retrieval
- CORS enabled for frontend integration

## Requirements
- Java 17+
- Maven

## Build and Run
```bash
cd backend
mvn spring-boot:run
```

The server will start on `http://localhost:5000` by default.

## Docker Run
If you do not have Maven installed locally, use Docker instead:

```bash
docker compose -f backend/docker-compose.yml up --build
```

The backend will be available at `http://localhost:5000`.

### Available Endpoints
- `POST /register`
- `POST /login`
- `GET /services`
- `POST /apply`
- `GET /status/{userId}`
- `GET /grievance`
- `POST /grievance`

## Notes
- The backend stores data in memory and is intended for demo and local development.
- Uploaded files are stored in a local `backend-uploads` directory.
