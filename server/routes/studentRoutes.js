const express = require('express');
const router = express.Router();
const { body, query } = require('express-validator');
const {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
  bulkDeleteStudents,
  searchStudents,
  getStats,
  exportCSV
} = require('../controllers/studentController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Student validation rules
const studentValidation = [
  body('fullName').trim().notEmpty().withMessage('Full name is required').isLength({ max: 100 }),
  body('rollNumber').trim().notEmpty().withMessage('Roll number is required'),
  body('email').trim().isEmail().withMessage('Please provide a valid email').normalizeEmail(),
  body('phone').trim().notEmpty().withMessage('Phone number is required').matches(/^[+]?[\d\s\-().]{7,20}$/).withMessage('Invalid phone number format'),
  body('department').notEmpty().withMessage('Department is required').isIn([
    'Computer Science', 'Information Technology', 'Electronics', 'Mechanical',
    'Civil', 'Electrical', 'Chemical', 'Biotechnology', 'Mathematics',
    'Physics', 'Commerce', 'Arts'
  ]).withMessage('Invalid department'),
  body('year').notEmpty().withMessage('Year is required').isIn(['1st Year', '2nd Year', '3rd Year', '4th Year']),
  body('gender').notEmpty().withMessage('Gender is required').isIn(['Male', 'Female', 'Other']),
  body('dateOfBirth').notEmpty().withMessage('Date of birth is required').isISO8601().withMessage('Invalid date format'),
  body('address').trim().notEmpty().withMessage('Address is required').isLength({ max: 500 }),
  body('attendancePercentage').optional().isFloat({ min: 0, max: 100 }).withMessage('Attendance must be between 0 and 100')
];

const updateStudentValidation = [
  body('fullName').optional().trim().notEmpty().withMessage('Full name cannot be empty').isLength({ max: 100 }),
  body('email').optional().trim().isEmail().withMessage('Please provide a valid email').normalizeEmail(),
  body('phone').optional().trim().matches(/^[+]?[\d\s\-().]{7,20}$/).withMessage('Invalid phone number format'),
  body('department').optional().isIn([
    'Computer Science', 'Information Technology', 'Electronics', 'Mechanical',
    'Civil', 'Electrical', 'Chemical', 'Biotechnology', 'Mathematics',
    'Physics', 'Commerce', 'Arts'
  ]),
  body('year').optional().isIn(['1st Year', '2nd Year', '3rd Year', '4th Year']),
  body('gender').optional().isIn(['Male', 'Female', 'Other']),
  body('dateOfBirth').optional().isISO8601().withMessage('Invalid date format'),
  body('address').optional().trim().isLength({ max: 500 }),
  body('attendancePercentage').optional().isFloat({ min: 0, max: 100 })
];

// All routes require authentication
router.use(protect);

// Special routes (must come before :id routes)
router.get('/search', searchStudents);
router.get('/stats', getStats);
router.get('/export', exportCSV);
router.delete('/bulk', bulkDeleteStudents);

// CRUD routes
router.get('/', getStudents);
router.get('/:id', getStudentById);
router.post('/', upload.single('profileImage'), studentValidation, createStudent);
router.put('/:id', upload.single('profileImage'), updateStudentValidation, updateStudent);
router.delete('/:id', deleteStudent);

module.exports = router;
