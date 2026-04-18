# API Endpoints Reference

This document outlines all the API endpoints that the backend server (running on `http://localhost:5000`) should provide.

## Base URL
```
http://localhost:5000
```

## Authentication Endpoints

### Register User
**Endpoint:** `POST /register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "aadhaar": "123456789012",
  "password": "SecurePassword123"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Registration successful",
  "user": {
    "id": "user_123",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "aadhaar": "123456789012"
  }
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "Email already registered"
}
```

---

### Login User
**Endpoint:** `POST /login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePassword123"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user_123",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "aadhaar": "123456789012"
  }
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

## Services Endpoints

### Get All Services
**Endpoint:** `GET /services`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (Success):**
```json
{
  "success": true,
  "data": [
    {
      "id": "service_1",
      "name": "Birth Certificate",
      "description": "Apply for a new birth certificate or corrections",
      "department": "civic",
      "icon": "fa-file-alt",
      "fee": 50,
      "processingDays": 7
    },
    {
      "id": "service_2",
      "name": "Driving License",
      "description": "Apply for a new driving license",
      "department": "transport",
      "icon": "fa-car",
      "fee": 200,
      "processingDays": 10
    },
    {
      "id": "service_3",
      "name": "Property Registration",
      "description": "Register your property",
      "department": "land",
      "icon": "fa-home",
      "fee": 1000,
      "processingDays": 15
    }
  ]
}
```

---

## Application Endpoints

### Submit Application
**Endpoint:** `POST /apply`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: multipart/form-data

Example FormData content:
```
```
user_id: "user_123"
service_id: "service_1"
name: "John Doe"
email: "john@example.com"
phone: "9876543210"
aadhaar: "123456789012"
address: "123 Main St, City"
notes: "Any additional notes"
documents: [File1, File2, File3] (multiple files)
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Application submitted successfully",
  "data": {
    "applicationId": "app_123",
    "status": "pending",
    "submittedAt": "2026-03-08T10:30:00Z"
  }
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "File upload failed or validation error"
}
```

---

### Get Application Status
**Endpoint:** `GET /status/:userId`

**Headers:**
```
Authorization: Bearer <token>
```

**URL Parameters:**
- `userId` - The ID of the user (from userData)

**Response (Success):**
```json
{
  "success": true,
  "data": [
    {
      "id": "app_123",
      "user_id": "user_123",
      "service_id": "service_1",
      "service_name": "Birth Certificate",
      "applicant_name": "John Doe",
      "applicant_email": "john@example.com",
      "applicant_phone": "9876543210",
      "applicant_aadhaar": "123456789012",
      "status": "pending",
      "status_remarks": "Under review",
      "created_at": "2026-03-08T10:30:00Z",
      "expected_completion": "2026-03-15T10:30:00Z"
    },
    {
      "id": "app_124",
      "user_id": "user_123",
      "service_id": "service_2",
      "service_name": "Driving License",
      "applicant_name": "John Doe",
      "applicant_email": "john@example.com",
      "applicant_phone": "9876543210",
      "applicant_aadhaar": "123456789012",
      "status": "approved",
      "status_remarks": "Application approved",
      "created_at": "2026-02-28T10:30:00Z",
      "expected_completion": "2026-03-07T10:30:00Z"
    }
  ]
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "Unauthorized or user not found"
}
```

---

## Grievance Endpoints

### Get Grievances
**Endpoint:** `GET /grievance`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (Success):**
```json
{
  "success": true,
  "data": [
    {
      "id": "griev_123",
      "user_id": "user_123",
      "service_id": "service_1",
      "category": "delay",
      "subject": "Application processing delayed",
      "description": "My application has been pending for 15 days without any update",
      "status": "pending",
      "created_at": "2026-03-05T10:30:00Z"
    },
    {
      "id": "griev_124",
      "user_id": "user_123",
      "service_id": null,
      "category": "conduct",
      "subject": "Rude staff behavior",
      "description": "Staff member was rude and unprofessional",
      "status": "resolved",
      "created_at": "2026-02-28T10:30:00Z"
    }
  ]
}
```

---

### Submit Grievance
**Endpoint:** `POST /grievance`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "user_id": "user_123",
  "service_id": "service_1",
  "category": "delay",
  "subject": "Application processing delayed",
  "description": "My application has been pending for more than 10 days..."
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Grievance submitted successfully",
  "data": {
    "id": "griev_123",
    "created_at": "2026-03-08T10:30:00Z"
  }
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "Grievance submission failed"
}
```

---

## Error Responses

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Unauthorized - Token expired or invalid"
}
```
**Action:** Frontend will clear localStorage and redirect to login

### 400 Bad Request
```json
{
  "success": false,
  "message": "Invalid request body or missing required fields"
}
```

### 500 Server Error
```json
{
  "success": false,
  "message": "Internal server error"
}
```

---

## Service Object Example
```json
{
  "id": "service_123",
  "name": "Service Name",
  "description": "Service description",
  "department": "department_name",
  "icon": "fa-icon-name",
  "fee": 500,
  "processingDays": 7,
  "requirements": ["Document 1", "Document 2"],
  "eligibility": "Eligibility criteria"
}
```

---

## Application Object Example
```json
{
  "id": "app_123",
  "user_id": "user_123",
  "service_id": "service_1",
  "service_name": "Service Name",
  "applicant_name": "John Doe",
  "applicant_email": "john@example.com",
  "applicant_phone": "9876543210",
  "applicant_aadhaar": "123456789012",
  "address": "123 Main St",
  "notes": "Additional notes",
  "status": "pending|approved|rejected",
  "status_remarks": "Status update message",
  "created_at": "2026-03-08T10:30:00Z",
  "updated_at": "2026-03-08T10:30:00Z",
  "expected_completion": "2026-03-15T10:30:00Z",
  "documents": ["doc1.pdf", "doc2.jpg"]
}
```

---

## Grievance Object Example
```json
{
  "id": "griev_123",
  "user_id": "user_123",
  "service_id": "service_1",
  "category": "delay|denial|incorrect|conduct|other",
  "subject": "Grievance subject",
  "description": "Detailed description of grievance",
  "status": "pending|in-review|resolved|rejected",
  "created_at": "2026-03-08T10:30:00Z",
  "updated_at": "2026-03-08T10:30:00Z"
}
```

---

## Request/Response Examples

### Complete Login Flow
**Request:**
```bash
curl -X POST http://localhost:5000/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePassword123"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoidXNlcl8xMjMifQ.signature",
  "user": {
    "id": "user_123",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "aadhaar": "123456789012"
  }
}
```

---

### Complete Application Submission Flow
**Request:**
```bash
curl -X POST http://localhost:5000/apply \
  -H "Authorization: Bearer <token>" \
  -F "user_id=user_123" \
  -F "service_id=service_1" \
  -F "name=John Doe" \
  -F "email=john@example.com" \
  -F "phone=9876543210" \
  -F "aadhaar=123456789012" \
  -F "address=123 Main St" \
  -F "notes=Sample notes" \
  -F "documents=@file1.pdf" \
  -F "documents=@file2.jpg"
```

**Response:**
```json
{
  "success": true,
  "message": "Application submitted successfully",
  "data": {
    "applicationId": "app_123",
    "status": "pending",
    "submittedAt": "2026-03-08T10:30:00Z"
  }
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid request data |
| 401 | Unauthorized - Invalid or expired token |
| 403 | Forbidden - Access denied |
| 404 | Not Found - Resource not found |
| 500 | Server Error - Internal error |

---

## Testing the API

### Using Frontend Integration
Open browser console and test:

```javascript
// Login
fetch('http://localhost:5000/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'test@example.com',
    password: 'password123'
  })
}).then(r => r.json()).then(console.log)

// Fetch Services
fetch('http://localhost:5000/services', {
  headers: { 'Authorization': 'Bearer YOUR_TOKEN' }
}).then(r => r.json()).then(console.log)
```

---

## Notes for Backend Developer

1. **CORS** - Enable CORS for `http://localhost:*`
2. **Token** - Use JWT for authentication
3. **Validation** - Validate all inputs on backend
4. **File Upload** - Handle multipart/form-data
5. **Security** - Hash passwords, validate tokens
6. **Error Handling** - Return consistent error responses

---

**Last Updated**: 2026-03-08
