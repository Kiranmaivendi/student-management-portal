# Student Management Portal

A production-ready full-stack Student Management System built for the **Cognifyz Full Stack Development Internship** program. Features complete student CRUD, JWT authentication, role-based access control, dashboard analytics, CSV export, and a responsive Bootstrap 5 UI.

![License](https://img.shields.io/badge/license-MIT-blue)
![Node](https://img.shields.io/badge/node-%3E%3D16-brightgreen)
![MongoDB](https://img.shields.io/badge/database-MongoDB-green)

---

## Features

### Authentication
- User registration & login with JWT
- Password hashing via bcrypt
- Role-based access (Admin / User)
- Session persistence with localStorage
- Protected routes on frontend

### Student Management
- Full CRUD (Create, Read, Update, Delete)
- Profile image upload (Multer)
- Bulk delete with confirmation dialog
- Advanced search (name, roll number, email)
- Filter by department, year, gender
- Multi-column sorting
- Pagination (configurable page size)
- CSV export (respects active filters)
- Attendance percentage tracker
- Student ID Card preview & print

### Dashboard
- Live statistics cards (total, male, female, departments)
- Department-wise bar chart (Chart.js)
- Gender distribution doughnut chart
- Recently added students feed
- Quick action links

### UI / UX
- Bootstrap 5 responsive layout
- Fixed sidebar navigation
- Top navbar with search suggestions
- Dark mode toggle (persisted)
- Toast notifications (react-toastify)
- Skeleton loaders
- Loading spinners
- Confirmation modals
- Mobile hamburger menu

### Security
- Helmet (secure HTTP headers)
- CORS configuration
- Express rate limiter
- Input sanitization via express-validator
- Environment variables via dotenv

---

## Tech Stack

| Layer    | Technology                                  |
|----------|---------------------------------------------|
| Frontend | React 18, React Router v6, Bootstrap 5, Axios, Chart.js |
| Backend  | Node.js, Express.js, Morgan, Helmet         |
| Database | MongoDB Atlas, Mongoose                     |
| Auth     | JWT, bcryptjs                               |
| Upload   | Multer                                      |
| Validation | Express Validator                         |
| Export   | json2csv                                    |

---

## Folder Structure

```
student-management-portal/
├── server/                     # Express backend
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js   # Auth logic
│   │   └── studentController.js# Student CRUD logic
│   ├── middleware/
│   │   ├── authMiddleware.js   # JWT protect + admin
│   │   ├── errorMiddleware.js  # Global error handler
│   │   └── uploadMiddleware.js # Multer config
│   ├── models/
│   │   ├── User.js             # User schema
│   │   └── Student.js          # Student schema
│   ├── routes/
│   │   ├── authRoutes.js       # /api/auth/*
│   │   └── studentRoutes.js    # /api/students/*
│   ├── utils/
│   │   └── helpers.js          # JWT, paginate, deleteFile
│   ├── uploads/                # Uploaded profile images
│   ├── server.js               # Entry point
│   ├── .env.example            # Environment variable template
│   └── package.json
│
└── client/                     # React frontend
    ├── public/
    │   └── index.html
    └── src/
        ├── assets/styles/
        │   └── main.css        # Custom CSS + CSS variables
        ├── components/
        │   ├── ConfirmModal.js
        │   ├── ProtectedRoute.js
        │   ├── SkeletonTable.js
        │   └── Spinner.js
        ├── context/
        │   └── AuthContext.js  # Global auth state
        ├── hooks/
        │   └── useAuth.js      # Auth hook
        ├── layouts/
        │   └── MainLayout.js   # Sidebar + Navbar
        ├── pages/
        │   ├── Login.js
        │   ├── Register.js
        │   ├── Dashboard.js
        │   ├── StudentList.js
        │   ├── AddStudent.js
        │   ├── EditStudent.js
        │   ├── StudentDetail.js
        │   ├── Profile.js
        │   └── NotFound.js
        ├── services/
        │   ├── api.js          # Axios instance
        │   ├── authService.js  # Auth API calls
        │   └── studentService.js# Student API calls
        ├── utils/
        │   └── helpers.js      # Date format, initials, etc.
        ├── App.js
        └── index.js
```

---

## Installation & Setup

### Prerequisites
- Node.js >= 16.x
- npm or yarn
- MongoDB Atlas account (free tier works)

### 1. Clone the Repository
```bash
git clone https://github.com/Kiranmaivendi/student-management-portal.git
cd student-management-portal
```

### 2. Configure Backend
```bash
cd server
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm install
```

### 3. Configure Frontend
```bash
cd ../client
npm install
```

### 4. Start Development Servers

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
# Server runs at http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd client
npm start
# App opens at http://localhost:3000
```

---

## Environment Variables

Create `server/.env` from `server/.env.example`:

| Variable         | Description                              | Example                          |
|------------------|------------------------------------------|----------------------------------|
| `PORT`           | Server port                              | `5000`                           |
| `NODE_ENV`       | Environment mode                         | `development`                    |
| `MONGODB_URI`    | MongoDB Atlas connection string          | `mongodb+srv://...`              |
| `JWT_SECRET`     | Secret for signing JWT tokens (min 32 chars) | `my_super_secret_key_32chars` |
| `JWT_EXPIRES_IN` | Token expiry duration                    | `7d`                             |
| `CLIENT_URL`     | Frontend URL for CORS                    | `http://localhost:3000`          |

---

## API Endpoints

### Authentication
| Method | Endpoint               | Auth     | Description           |
|--------|------------------------|----------|-----------------------|
| POST   | `/api/auth/register`   | Public   | Register new user     |
| POST   | `/api/auth/login`      | Public   | Login & get JWT       |
| GET    | `/api/auth/profile`    | Required | Get current user      |
| PUT    | `/api/auth/profile`    | Required | Update profile/photo  |

### Students
| Method | Endpoint                    | Auth     | Description              |
|--------|-----------------------------|----------|--------------------------|
| GET    | `/api/students`             | Required | List (search/filter/page)|
| GET    | `/api/students/search`      | Required | Quick search suggestions |
| GET    | `/api/students/stats`       | Required | Dashboard statistics     |
| GET    | `/api/students/export`      | Required | Export as CSV            |
| GET    | `/api/students/:id`         | Required | Single student           |
| POST   | `/api/students`             | Required | Create student           |
| PUT    | `/api/students/:id`         | Required | Update student           |
| DELETE | `/api/students/:id`         | Required | Delete student           |
| DELETE | `/api/students/bulk`        | Required | Bulk delete              |

---

## Default Admin Setup

After registering, you can set `role: "admin"` when creating your account via the register form.

---

## Deployment

### Backend (e.g., Render / Railway)
1. Set environment variables from `.env.example`
2. Set start command: `node server.js`
3. Root directory: `server/`

### Frontend (e.g., Vercel / Netlify)
1. Set build command: `npm run build`
2. Set publish directory: `client/build`
3. Set env variable: `REACT_APP_API_URL=https://your-backend-url/api`

---

## Future Enhancements
- Email verification & password reset
- Multi-language (i18n) support
- Attendance module with class-level tracking
- Grade management & GPA calculator
- Excel/CSV import for bulk upload
- Two-factor authentication
- Audit log for all record changes
- Student self-service portal
- Mobile app (React Native)

---

## License
MIT © 2024 — Cognifyz Internship Project
