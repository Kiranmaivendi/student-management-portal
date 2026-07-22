# API Documentation — Student Management Portal

Base URL (development): `http://localhost:5000/api`

All protected routes require the header:
```
Authorization: Bearer <jwt_token>
```

---

## Authentication

### POST /api/auth/register
Register a new user account.

**Request Body:**
```json
{
  "name": "John Smith",
  "email": "john@example.com",
  "password": "SecurePass1",
  "role": "user"
}
```

**Validation Rules:**
- `name`: required, max 100 chars
- `email`: required, valid email format, unique
- `password`: required, min 6 chars, must contain uppercase, lowercase, number
- `role`: optional, enum `["admin", "user"]`, default `"user"`

**Response 201:**
```json
{
  "message": "Registration successful.",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6...",
  "user": {
    "_id": "65a1b2c3d4e5f6789abcdef0",
    "name": "John Smith",
    "email": "john@example.com",
    "role": "user",
    "profilePicture": null,
    "createdAt": "2024-01-15T10:00:00.000Z"
  }
}
```

**Errors:**
- `400` — Validation failed or email already exists
- `500` — Server error

---

### POST /api/auth/login
Authenticate and receive JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass1"
}
```

**Response 200:**
```json
{
  "message": "Login successful.",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6...",
  "user": {
    "_id": "65a1b2c3d4e5f6789abcdef0",
    "name": "John Smith",
    "email": "john@example.com",
    "role": "user",
    "profilePicture": null
  }
}
```

**Errors:**
- `400` — Validation failed
- `401` — Invalid credentials

---

### GET /api/auth/profile
Retrieve the authenticated user's profile.

**Headers:** `Authorization: Bearer <token>`

**Response 200:**
```json
{
  "user": {
    "_id": "65a1b2c3d4e5f6789abcdef0",
    "name": "John Smith",
    "email": "john@example.com",
    "role": "user",
    "profilePicture": "uploads/profile-1234567890.jpg",
    "createdAt": "2024-01-15T10:00:00.000Z",
    "updatedAt": "2024-01-16T08:30:00.000Z"
  }
}
```

---

### PUT /api/auth/profile
Update the authenticated user's profile.

**Headers:** `Authorization: Bearer <token>`, `Content-Type: multipart/form-data`

**Form Data Fields:**
| Field            | Type   | Required | Description               |
|------------------|--------|----------|---------------------------|
| `name`           | string | No       | New display name          |
| `email`          | string | No       | New email address         |
| `password`       | string | No       | New password              |
| `profilePicture` | file   | No       | New avatar image          |

**Response 200:**
```json
{
  "message": "Profile updated successfully.",
  "user": { "_id": "...", "name": "...", "email": "...", "role": "user", "profilePicture": "..." }
}
```

---

## Students

### GET /api/students
List all students with optional filtering, sorting, and pagination.

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
| Parameter   | Type   | Default      | Description                              |
|-------------|--------|--------------|------------------------------------------|
| `page`      | number | `1`          | Page number                              |
| `limit`     | number | `10`         | Records per page (max 100)               |
| `search`    | string | `""`         | Search in name, rollNumber, email        |
| `department`| string | `""`         | Filter by department                     |
| `year`      | string | `""`         | Filter by year (e.g. "1st Year")         |
| `gender`    | string | `""`         | Filter by gender                         |
| `sortBy`    | string | `"createdAt"`| Sort field                               |
| `sortOrder` | string | `"desc"`     | `"asc"` or `"desc"`                      |

**Response 200:**
```json
{
  "students": [
    {
      "_id": "65a1...",
      "fullName": "Alice Johnson",
      "rollNumber": "CS2024001",
      "email": "alice@example.com",
      "phone": "+91 9876543210",
      "department": "Computer Science",
      "year": "2nd Year",
      "gender": "Female",
      "dateOfBirth": "2003-06-15T00:00:00.000Z",
      "address": "123 Main Street, City",
      "profileImage": "uploads/profile-abc.jpg",
      "attendancePercentage": 85,
      "createdAt": "2024-01-15T10:00:00.000Z"
    }
  ],
  "pagination": {
    "total": 42,
    "page": 1,
    "limit": 10,
    "totalPages": 5,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

---

### GET /api/students/search
Quick search for suggestions (lightweight, returns top 8 results).

**Query Parameters:** `q` — search term (min 2 chars)

**Response 200:**
```json
{
  "students": [
    { "_id": "...", "fullName": "Alice Johnson", "rollNumber": "CS2024001", "email": "alice@example.com", "department": "Computer Science", "profileImage": "..." }
  ]
}
```

---

### GET /api/students/stats
Dashboard statistics.

**Response 200:**
```json
{
  "totalStudents": 120,
  "totalDepartments": 5,
  "maleCount": 72,
  "femaleCount": 44,
  "otherCount": 4,
  "departmentStats": [
    { "_id": "Computer Science", "count": 35 },
    { "_id": "Electronics", "count": 28 }
  ],
  "recentStudents": [...]
}
```

---

### GET /api/students/export
Export students as CSV. Supports same filter params as GET /api/students.

**Response:** `text/csv` file download with filename `students.csv`

---

### GET /api/students/:id
Get a single student by MongoDB ObjectId.

**Response 200:**
```json
{
  "student": {
    "_id": "65a1...",
    "fullName": "Alice Johnson",
    "rollNumber": "CS2024001",
    "createdBy": { "_id": "...", "name": "Admin User", "email": "admin@example.com" },
    ...
  }
}
```

**Errors:** `404` — Student not found

---

### POST /api/students
Create a new student record.

**Headers:** `Content-Type: multipart/form-data`

**Form Data Fields:**
| Field                  | Type   | Required | Description                    |
|------------------------|--------|----------|--------------------------------|
| `fullName`             | string | Yes      | Full name (max 100)            |
| `rollNumber`           | string | Yes      | Unique roll number             |
| `email`                | string | Yes      | Valid, unique email            |
| `phone`                | string | Yes      | Valid phone number             |
| `department`           | string | Yes      | One of 12 allowed departments  |
| `year`                 | string | Yes      | "1st Year" – "4th Year"        |
| `gender`               | string | Yes      | "Male", "Female", or "Other"   |
| `dateOfBirth`          | string | Yes      | ISO 8601 date string           |
| `address`              | string | Yes      | Max 500 chars                  |
| `attendancePercentage` | number | No       | 0–100, default 0               |
| `profileImage`         | file   | No       | Image file, max 5MB            |

**Response 201:**
```json
{
  "message": "Student created successfully.",
  "student": { ... }
}
```

**Errors:**
- `400` — Validation error, duplicate rollNumber, or duplicate email

---

### PUT /api/students/:id
Update an existing student.

Same form data as POST (all fields optional except rollNumber, which cannot be changed).

**Response 200:**
```json
{
  "message": "Student updated successfully.",
  "student": { ... }
}
```

---

### DELETE /api/students/:id
Delete a single student. Also removes their profile image from disk.

**Response 200:**
```json
{ "message": "Student deleted successfully." }
```

---

### DELETE /api/students/bulk
Delete multiple students by IDs.

**Request Body:**
```json
{ "ids": ["65a1...", "65a2...", "65a3..."] }
```

**Response 200:**
```json
{ "message": "3 student(s) deleted successfully." }
```

---

## Error Response Format

All error responses follow this format:
```json
{
  "error": "Human-readable error message"
}
```

Validation errors return an array:
```json
{
  "errors": [
    { "field": "email", "msg": "Please provide a valid email", "value": "badvalue" }
  ]
}
```

## HTTP Status Codes

| Code | Meaning               |
|------|-----------------------|
| 200  | Success               |
| 201  | Created               |
| 400  | Bad Request / Validation Error |
| 401  | Unauthorized (no/invalid token) |
| 403  | Forbidden (insufficient role) |
| 404  | Not Found             |
| 429  | Too Many Requests (rate limit) |
| 500  | Internal Server Error |
