# Requirements Document

## 1. Application Overview

### 1.1 Application Name
Student Management Portal

### 1.2 Application Description
A production-ready web application for managing student records, designed as a Cognifyz Full Stack Development Internship project. The system provides complete student lifecycle management with authentication, dashboard analytics, and comprehensive CRUD operations. The frontend is built with Vite+React+TypeScript and can be previewed in browser using mock data.

### 1.3 Technical Context
- Frontend: Vite, React.js, TypeScript, React Router DOM, Bootstrap 5, Bootstrap Icons, Axios
- Backend: Node.js, Express.js, MongoDB, Mongoose, JWT Authentication, bcrypt, Express Validator, CORS, dotenv, Morgan
- Database: MongoDB Atlas
- Architecture: MVC Pattern
- Design System: Bootstrap 5, Custom CSS Variables (Navy #1E3A5F primary, Gold #B8860B accent), Nunito+HarmonyOS Sans fonts

### 1.4 Project Structure

Root Workspace Structure:
```
project-root/
├── src/
│   ├── components/
│   ├── pages/
│   ├── layouts/
│   ├── context/
│   ├── hooks/
│   ├── services/
│   ├── utils/
│   ├── mocks/
│   ├── assets/
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── public/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── package.json
└── server/ (backend, not running in preview)
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── utils/
    ├── uploads/
    ├── server.js
    └── package.json
```

## 2. Users and Usage Scenarios

### 2.1 Target Users
- **Admin Users**: Full access to manage students, view analytics, and configure system
- **Regular Users**: Limited access to view and manage assigned student records

### 2.2 Core Usage Scenarios
- Educational institutions managing student enrollment and records
- Administrative staff performing daily student data operations
- Department heads monitoring student statistics and demographics
- Authorized personnel accessing student information securely
- Developers previewing and testing UI functionality with mock data

## 3. Page Structure and Functionality

### 3.1 Page Hierarchy

```
Student Management Portal
├── Authentication Pages
│   ├── Register Page
│   ├── Login Page
│   └── Profile Page
├── Dashboard Page
├── Student Management Pages
│   ├── Student List Page
│   ├── Add Student Page
│   ├── Edit Student Page
│   └── View Student Details Page
└── Error Pages
    ├── 404 Page
    └── Error Page
```

### 3.2 Authentication Pages

#### 3.2.1 Register Page
- User inputs: Full Name, Email, Password, Confirm Password, Role selection
- Form validation for all required fields
- Password strength validation
- Duplicate email check (mock validation)
- Submit registration to create new user account (stored in memory/localStorage)
- Redirect to login page upon successful registration

#### 3.2.2 Login Page
- User inputs: Email, Password
- Form validation
- Mock authentication (validate against mock user data or localStorage)
- Session persistence using localStorage
- Redirect to dashboard upon successful login
- Display error messages for invalid credentials

#### 3.2.3 Profile Page
- Display current user information (from mock data or localStorage)
- Edit profile functionality: Update Name, Email, Password
- Profile picture upload capability (stored in localStorage as base64)
- Save changes to update user profile in localStorage
- Logout functionality (clear localStorage session)

### 3.3 Dashboard Page

#### 3.3.1 Statistics Cards
- Display Total Students count (from mock data)
- Display Total Departments count (from mock data)
- Display Male Students count (from mock data)
- Display Female Students count (from mock data)

#### 3.3.2 Charts Section
- Visual representation of student data using Chart.js
- Department-wise student distribution (mock data)
- Gender ratio visualization (mock data)

#### 3.3.3 Recent Activity
- List of recently added students (from mock data)
- Quick action buttons for common operations

#### 3.3.4 Quick Actions
- Add New Student button
- View All Students button
- Export CSV button (export mock data)

### 3.4 Student Management Pages

#### 3.4.1 Student List Page

**Display Features:**
- Table displaying all students with columns: Profile Image, Full Name, Roll Number, Email, Phone Number, Department, Year, Gender, Actions
- Pagination controls (mock data ~20 students)
- Records per page selector

**Search and Filter:**
- Search bar for searching students by name, roll number, or email (filter mock data)
- Search suggestions dropdown
- Filter by Department (filter mock data)
- Filter by Year (filter mock data)
- Filter by Gender (filter mock data)
- Sort by Name, Roll Number, Date Added (sort mock data)

**Bulk Operations:**
- Select multiple students via checkboxes
- Bulk delete selected students (remove from mock data in memory)
- Confirmation dialog before deletion

**Individual Actions:**
- View student details button
- Edit student button
- Delete student button with confirmation (remove from mock data)

**Export:**
- Export all students to CSV file (export mock data)
- Export filtered results to CSV

#### 3.4.2 Add Student Page

**Form Fields:**
- Full Name (required)
- Roll Number (required, unique validation against mock data)
- Email (required, unique validation against mock data, validated)
- Phone Number (required, validated)
- Department (required, dropdown)
- Year (required, dropdown)
- Gender (required, radio buttons)
- Date of Birth (required, date picker)
- Address (required, textarea)
- Profile Image (optional, file upload stored as base64 in mock data)

**Form Actions:**
- Submit button to create new student record (add to mock data in memory)
- Cancel button to return to student list
- Real-time validation feedback
- Display success message upon creation
- Redirect to student list after successful creation

#### 3.4.3 Edit Student Page

**Form Fields:**
- Pre-populated form with existing student data from mock data
- All fields from Add Student Page
- Ability to update profile image (update base64 in mock data)

**Form Actions:**
- Update button to save changes (update mock data in memory)
- Cancel button to discard changes
- Validation on all fields
- Display success message upon update
- Redirect to student details or list after update

#### 3.4.4 View Student Details Page

**Display Sections:**
- Profile image display (from mock data)
- Personal Information: Full Name, Roll Number, Email, Phone Number
- Academic Information: Department, Year
- Additional Information: Gender, Date of Birth, Address
- Attendance Percentage display (from mock data)
- Student ID Card Preview
- Created Date timestamp (from mock data)

**Actions:**
- Edit Student button
- Delete Student button with confirmation (remove from mock data)
- Back to List button
- Print ID Card button

### 3.5 UI Components

#### 3.5.1 Navigation
- Sidebar Navigation with menu items
- Responsive Navbar with user profile dropdown
- Mobile-friendly hamburger menu
- Dark Mode Toggle switch (persist preference in localStorage)

#### 3.5.2 Feedback Components
- Loading Spinner during operations
- Skeleton Loader for content loading states
- Toast Notifications for success/error messages
- Modal Dialogs for confirmations

#### 3.5.3 Form Components
- Responsive form layouts
- Input validation indicators
- Error message displays
- Required field markers

## 4. Business Rules and Logic

### 4.1 Authentication Rules

#### 4.1.1 Registration
- Email must be unique (validated against localStorage or mock user data)
- Password must meet strength requirements
- All required fields must be filled
- User role defaults to Regular User unless specified
- User data stored in localStorage

#### 4.1.2 Login
- Valid email and password required (validated against localStorage or mock data)
- Mock JWT token generated upon successful authentication
- Token stored in localStorage for session persistence
- Token expires after defined period (simulated)

#### 4.1.3 Authorization
- Admin role has full access to all features
- Regular User role has limited access
- Protected routes require valid mock token in localStorage
- Token verification simulated on every protected request

### 4.2 Student Management Rules

#### 4.2.1 Student Creation
- Roll Number must be unique (validated against mock data)
- Email must be unique (validated against mock data)
- All required fields must be provided
- Phone number must follow valid format
- Email must follow valid format
- Profile image upload is optional (stored as base64)
- Created Date automatically set to current timestamp
- New student added to mock data array in memory

#### 4.2.2 Student Update
- Can update all fields except Roll Number
- Email uniqueness validated excluding current student (against mock data)
- Validation rules same as creation
- Updated timestamp automatically recorded
- Mock data array updated in memory

#### 4.2.3 Student Deletion
- Confirmation required before deletion
- Student removed from mock data array in memory
- Deletion logged in console

#### 4.2.4 Search and Filter Logic
- Search matches Full Name, Roll Number, or Email (filter mock data array)
- Multiple filters can be applied simultaneously
- Filters combine with AND logic
- Search results update in real-time
- Pagination resets when filters change

#### 4.2.5 Bulk Operations
- Multiple students can be selected via checkboxes
- Bulk delete requires confirmation
- All selected students removed from mock data array
- Success/failure feedback for each operation

### 4.3 Dashboard Statistics
- Total Students: Count of all student records in mock data
- Total Departments: Count of unique departments in mock data
- Male Students: Count of students with Gender = Male in mock data
- Female Students: Count of students with Gender = Female in mock data
- Statistics update in real-time when mock data changes

### 4.4 File Upload Rules
- Profile images converted to base64 strings
- Base64 strings stored in mock data or localStorage
- Old image replaced when new image uploaded

### 4.5 Data Export Rules
- CSV export includes all student fields from mock data
- Export respects current filters and search
- Export all or export filtered results
- CSV file downloaded to user device

### 4.6 Mock Data Rules
- Mock student data contains approximately 20 realistic student records
- Mock data includes: Full Name, Roll Number, Email, Phone Number, Department, Year, Gender, Date of Birth, Address, Profile Image (placeholder or base64), Attendance Percentage, Created At, Updated At
- Mock data stored in memory during session
- Changes to mock data (add/edit/delete) persist only during current session
- Mock data resets on page refresh unless persisted to localStorage

## 5. REST API Endpoints

### 5.1 Authentication APIs (Mock Implementation)
- **POST /api/auth/register**: Create new user account (mock, store in localStorage)
- **POST /api/auth/login**: Authenticate user and return mock JWT token
- **GET /api/auth/profile**: Retrieve current user profile from localStorage
- **PUT /api/auth/profile**: Update user profile in localStorage

### 5.2 Student APIs (Mock Implementation)
- **GET /api/students**: Retrieve all students from mock data with pagination
- **GET /api/students/:id**: Retrieve single student by ID from mock data
- **POST /api/students**: Create new student record in mock data
- **PUT /api/students/:id**: Update student record in mock data
- **DELETE /api/students/:id**: Delete student record from mock data
- **GET /api/students/search**: Search students by query parameters in mock data
- **GET /api/students/filter**: Filter students by department, year, gender in mock data

### 5.3 API Validation (Mock Implementation)
- All APIs use client-side validation
- Required field validation on all POST/PUT requests
- Email format validation
- Phone number format validation
- Roll Number uniqueness validation against mock data
- Email uniqueness validation against mock data
- Proper error messages returned for validation failures

## 6. Exception and Boundary Cases

| Scenario | Handling |
|----------|----------|
| Invalid mock token | Redirect to login, clear localStorage |
| Expired mock token | Redirect to login, prompt re-login |
| Duplicate Roll Number | Display error message, prevent submission |
| Duplicate Email | Display error message, prevent submission |
| Invalid email format | Display validation error |
| Invalid phone format | Display validation error |
| Weak password | Display strength requirements |
| Missing required fields | Display field-specific errors |
| Student not found in mock data | Display 404 error message |
| Unauthorized access | Redirect to login |
| File upload failure | Display error message |
| Invalid file type | Display allowed types message |
| Empty search results | Display \"No students found\" message |
| No students in mock data | Display empty state with \"Add Student\" prompt |
| Bulk delete with no selection | Display warning message |
| Page not found | Display 404 Page with navigation options |
| Unexpected error | Display Error Page with error details |

## 7. Security Measures

### 7.1 Authentication Security (Mock Implementation)
- Mock JWT token-based authentication
- Password validation (not hashed in mock environment)
- Token verification simulated on protected routes
- Token storage in localStorage

### 7.2 Data Security
- Input sanitization on all user inputs
- Client-side validation
- XSS prevention in rendered content

### 7.3 Mock Data Security
- Mock data stored in memory or localStorage
- No sensitive data exposed in production build

## 8. Error Handling

### 8.1 Frontend Error Handling
- Validation errors displayed via toast notifications
- 404 Page for invalid routes
- Error Page for unexpected errors
- User-friendly error messages
- Console logging for debugging

## 9. UI Design Requirements

### 9.1 Design System
- Bootstrap 5 framework (not shadcn/Tailwind)
- Bootstrap Icons for iconography
- Custom CSS Variables:
  + Primary Color: Navy #1E3A5F
  + Accent Color: Gold #B8860B
- Typography: Nunito + HarmonyOS Sans fonts
- Professional color palette with gradient headers
- Smooth animations and transitions

### 9.2 Responsive Design
- Mobile-friendly layouts
- Responsive tables and forms
- Adaptive navigation (sidebar/hamburger)
- Touch-friendly controls

### 9.3 Interactive Elements
- Loading spinners during operations
- Skeleton loaders for content
- Toast notifications for feedback
- Modal dialogs for confirmations
- Hover effects on interactive elements

### 9.4 Dark Mode
- Toggle switch for dark/light mode
- Theme persistence in localStorage
- Consistent styling in both modes

## 10. Mock Data Schema

### 10.1 Mock Users Data
- Fields: Name, Email, Password, Role, Profile Picture (base64), Created At, Updated At
- Storage: localStorage
- Sample: 2-3 demo users (Admin and Regular User)

### 10.2 Mock Students Data
- Fields: ID, Full Name, Roll Number, Email, Phone Number, Department, Year, Gender, Date of Birth, Address, Profile Image (placeholder or base64), Attendance Percentage, Created At, Updated At
- Storage: In-memory array (approximately 20 students)
- Sample Departments: Computer Science, Electrical Engineering, Mechanical Engineering, Civil Engineering, Business Administration
- Sample Years: 1st Year, 2nd Year, 3rd Year, 4th Year
- Sample Genders: Male, Female
- Realistic data: Indian names, valid email formats, Indian phone numbers, realistic addresses

## 11. Vite Configuration Requirements

### 11.1 Vite Setup
- Vite configuration file (vite.config.ts) with React plugin
- TypeScript configuration (tsconfig.json)
- Environment variables support
- Development server configuration
- Build optimization settings

### 11.2 TypeScript Integration
- Strict TypeScript configuration
- Type definitions for all components
- Interface definitions for mock data structures
- Type-safe props and state management

### 11.3 Browser Preview
- Application must be fully functional in browser preview
- All features work with mock data
- No backend dependencies required for preview
- Fast HMR (Hot Module Replacement) during development

## 12. Documentation Requirements

Generate the following documentation files:

### 12.1 README.md
- Project Overview
- Features List
- Tech Stack (Vite+React+TypeScript)
- Folder Structure
- Installation Steps
- Environment Variables
- Mock Data Information
- Development Server Instructions
- Build Instructions
- Screenshots
- Future Enhancements

### 12.2 API_DOCUMENTATION.md
- Complete API endpoint documentation (backend)
- Mock API implementation notes
- Request/response examples
- Authentication requirements
- Error codes and messages

### 12.3 Configuration Files
- .env.example with all required environment variables
- Installation Guide with step-by-step setup
- Deployment Guide for production deployment
- Vite configuration documentation

### 12.4 Project Report
- Comprehensive project report covering all aspects
- Cognifyz internship requirements fulfillment
- Technical implementation details
- Mock data strategy explanation

## 13. Code Quality Standards

### 13.1 Architecture
- Component-based architecture
- Modular structure
- Separation of concerns
- Reusable components
- Custom hooks for logic reuse

### 13.2 Coding Standards
- Clean code principles
- TypeScript best practices
- Async/await for asynchronous operations
- Consistent naming conventions
- Proper code comments
- Error handling in all functions
- ESLint and Prettier configuration

### 13.3 Version Control
- Git repository structure
- Meaningful commit messages
- .gitignore configuration
- README with setup instructions

## 14. Cognifyz Internship Requirements Fulfillment

### 14.1 Required Components
- HTML Forms for data input
- Express Server for backend (not running in preview)
- Client-side validation
- Responsive UI using Bootstrap 5
- Dynamic DOM manipulation in React
- RESTful CRUD operations (mock implementation)
- Mock data integration
- User authentication and authorization (mock)
- Professional and responsive design

### 14.2 Additional Features
- Mock JWT authentication
- File upload capability (base64)
- Dashboard with analytics
- Search and filter functionality
- Export to CSV
- Dark mode
- Production-ready code structure
- TypeScript for type safety
- Vite for fast development

## 15. Acceptance Criteria

1. User opens application in browser and sees login page with Bootstrap 5 design and custom Navy/Gold color scheme
2. User registers a new account, data is stored in localStorage, and user is redirected to login page
3. User logs in with registered credentials, mock token is generated, and user is redirected to dashboard
4. User views dashboard displaying accurate statistics from mock data (Total Students ~20, Departments, Gender counts) and charts render correctly
5. User navigates to Student List page and views all mock students in a paginated table with Bootstrap styling
6. User clicks Add Student button, fills in all required fields including profile image (converted to base64), submits form, and new student appears in the list immediately
7. User searches for a student by name or roll number and sees filtered results from mock data in real-time
8. User selects a student, clicks Edit, updates information, saves changes, and sees updated data reflected in the list
9. User clicks View Details on a student and sees complete student information including ID card preview with correct styling
10. User selects multiple students, clicks Bulk Delete, confirms action, and selected students are removed from mock data
11. User clicks Export CSV and successfully downloads a CSV file containing all mock student data
12. User toggles dark mode, theme changes immediately, and preference is saved in localStorage
13. User logs out, localStorage session is cleared, and user is redirected to login page
14. User refreshes page, mock data resets to initial state (unless persistence is implemented)
15. Application runs smoothly in browser preview without any backend dependencies

## 16. Features Not Implemented in This Version

- Backend Express+MongoDB server integration in preview environment
- Real database persistence (mock data resets on refresh unless localStorage persistence added)
- Email notifications for student registration or updates
- SMS notifications for important alerts
- Advanced reporting and analytics beyond basic dashboard
- Student attendance tracking system
- Grade management and transcript generation
- Fee management and payment processing
- Course enrollment and scheduling
- Parent/guardian portal access
- Multi-language support
- Advanced role-based permissions (beyond Admin/User)
- Student document management (certificates, transcripts)
- Integration with external student information systems
- Automated backup and restore functionality
- Audit log for all system activities
- Two-factor authentication
- Password reset via email
- Student self-service portal
- Mobile application version
- Real-time notifications
- Advanced search with multiple criteria combinations
- Custom report generation
- Data import from Excel/CSV
- Integration with biometric attendance systems
- Video conferencing integration
- Assignment and homework management
- Library management integration
- Hostel management features
- Transport management features
- Server-side rendering (SSR)
- Progressive Web App (PWA) features