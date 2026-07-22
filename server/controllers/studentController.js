const { validationResult } = require('express-validator');
const Student = require('../models/Student');
const { paginate, deleteFile } = require('../utils/helpers');
const path = require('path');
const { Parser } = require('json2csv');

/**
 * @desc    Get all students with pagination, search, filter, sort
 * @route   GET /api/students
 * @access  Private
 */
const getStudents = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = '',
      department = '',
      year = '',
      gender = '',
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    // Build query
    const query = {};

    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { rollNumber: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    if (department) query.department = department;
    if (year) query.year = year;
    if (gender) query.gender = gender;

    // Sort
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1;

    const [students, total] = await Promise.all([
      Student.find(query).sort(sortOptions).skip(skip).limit(limitNum).lean(),
      Student.countDocuments(query)
    ]);

    res.json({
      students,
      pagination: paginate(total, pageNum, limitNum)
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single student by ID
 * @route   GET /api/students/:id
 * @access  Private
 */
const getStudentById = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id).populate('createdBy', 'name email');
    if (!student) {
      return res.status(404).json({ error: 'Student not found.' });
    }
    res.json({ student });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create new student
 * @route   POST /api/students
 * @access  Private
 */
const createStudent = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      // Clean up uploaded file if validation fails
      if (req.file) {
        deleteFile(req.file.path);
      }
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      fullName, rollNumber, email, phone, department,
      year, gender, dateOfBirth, address, attendancePercentage
    } = req.body;

    // Check for duplicates
    const [rollExists, emailExists] = await Promise.all([
      Student.findOne({ rollNumber: rollNumber.toUpperCase() }),
      Student.findOne({ email: email.toLowerCase() })
    ]);

    if (rollExists) {
      if (req.file) deleteFile(req.file.path);
      return res.status(400).json({ error: 'Roll number already exists.' });
    }
    if (emailExists) {
      if (req.file) deleteFile(req.file.path);
      return res.status(400).json({ error: 'Email already registered for another student.' });
    }

    const studentData = {
      fullName, rollNumber, email, phone, department,
      year, gender, dateOfBirth, address,
      attendancePercentage: attendancePercentage || 0,
      createdBy: req.user._id
    };

    if (req.file) {
      studentData.profileImage = `uploads/${req.file.filename}`;
    }

    const student = await Student.create(studentData);

    res.status(201).json({
      message: 'Student created successfully.',
      student
    });
  } catch (error) {
    if (req.file) deleteFile(req.file.path);
    next(error);
  }
};

/**
 * @desc    Update student
 * @route   PUT /api/students/:id
 * @access  Private
 */
const updateStudent = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      if (req.file) deleteFile(req.file.path);
      return res.status(400).json({ errors: errors.array() });
    }

    const student = await Student.findById(req.params.id);
    if (!student) {
      if (req.file) deleteFile(req.file.path);
      return res.status(404).json({ error: 'Student not found.' });
    }

    const { email } = req.body;

    // Check email uniqueness (excluding current student)
    if (email && email !== student.email) {
      const emailExists = await Student.findOne({ email, _id: { $ne: student._id } });
      if (emailExists) {
        if (req.file) deleteFile(req.file.path);
        return res.status(400).json({ error: 'Email already registered for another student.' });
      }
    }

    // Handle new profile image
    if (req.file) {
      if (student.profileImage) {
        deleteFile(path.join(__dirname, '../', student.profileImage));
      }
      req.body.profileImage = `uploads/${req.file.filename}`;
    }

    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    res.json({
      message: 'Student updated successfully.',
      student: updatedStudent
    });
  } catch (error) {
    if (req.file) deleteFile(req.file.path);
    next(error);
  }
};

/**
 * @desc    Delete student
 * @route   DELETE /api/students/:id
 * @access  Private
 */
const deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found.' });
    }

    // Delete profile image
    if (student.profileImage) {
      deleteFile(path.join(__dirname, '../', student.profileImage));
    }

    await student.deleteOne();
    res.json({ message: 'Student deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Bulk delete students
 * @route   DELETE /api/students/bulk
 * @access  Private
 */
const bulkDeleteStudents = async (req, res, next) => {
  try {
    const { ids } = req.body;
    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ error: 'Please provide student IDs to delete.' });
    }

    const students = await Student.find({ _id: { $in: ids } });

    // Delete profile images
    students.forEach(student => {
      if (student.profileImage) {
        deleteFile(path.join(__dirname, '../', student.profileImage));
      }
    });

    await Student.deleteMany({ _id: { $in: ids } });

    res.json({ message: `${students.length} student(s) deleted successfully.` });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Search students (for search suggestions)
 * @route   GET /api/students/search
 * @access  Private
 */
const searchStudents = async (req, res, next) => {
  try {
    const { q = '' } = req.query;
    if (!q.trim()) {
      return res.json({ students: [] });
    }

    const students = await Student.find({
      $or: [
        { fullName: { $regex: q, $options: 'i' } },
        { rollNumber: { $regex: q, $options: 'i' } },
        { email: { $regex: q, $options: 'i' } }
      ]
    })
      .select('fullName rollNumber email department profileImage')
      .limit(8)
      .lean();

    res.json({ students });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get dashboard statistics
 * @route   GET /api/students/stats
 * @access  Private
 */
const getStats = async (req, res, next) => {
  try {
    const [
      totalStudents,
      maleCount,
      femaleCount,
      departmentStats,
      recentStudents
    ] = await Promise.all([
      Student.countDocuments(),
      Student.countDocuments({ gender: 'Male' }),
      Student.countDocuments({ gender: 'Female' }),
      Student.aggregate([
        { $group: { _id: '$department', count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ]),
      Student.find().sort({ createdAt: -1 }).limit(5).lean()
    ]);

    const totalDepartments = departmentStats.length;

    res.json({
      totalStudents,
      totalDepartments,
      maleCount,
      femaleCount,
      otherCount: totalStudents - maleCount - femaleCount,
      departmentStats,
      recentStudents
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Export students as CSV
 * @route   GET /api/students/export
 * @access  Private
 */
const exportCSV = async (req, res, next) => {
  try {
    const { department = '', year = '', gender = '', search = '' } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { rollNumber: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }
    if (department) query.department = department;
    if (year) query.year = year;
    if (gender) query.gender = gender;

    const students = await Student.find(query).lean();

    const fields = [
      { label: 'Full Name', value: 'fullName' },
      { label: 'Roll Number', value: 'rollNumber' },
      { label: 'Email', value: 'email' },
      { label: 'Phone', value: 'phone' },
      { label: 'Department', value: 'department' },
      { label: 'Year', value: 'year' },
      { label: 'Gender', value: 'gender' },
      { label: 'Date of Birth', value: row => row.dateOfBirth ? new Date(row.dateOfBirth).toLocaleDateString() : '' },
      { label: 'Address', value: 'address' },
      { label: 'Attendance %', value: 'attendancePercentage' },
      { label: 'Created At', value: row => new Date(row.createdAt).toLocaleDateString() }
    ];

    const parser = new Parser({ fields });
    const csv = parser.parse(students);

    res.header('Content-Type', 'text/csv');
    res.attachment('students.csv');
    res.send(csv);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
  bulkDeleteStudents,
  searchStudents,
  getStats,
  exportCSV
};
