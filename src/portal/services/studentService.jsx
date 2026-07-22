import { initializeMockData } from '../mockData';

initializeMockData();
const delay = (ms = 400) => new Promise(resolve => setTimeout(resolve, ms));

const getStoredStudents = () => JSON.parse(localStorage.getItem('mock_students') || '[]');
const saveStoredStudents = (data) => localStorage.setItem('mock_students', JSON.stringify(data));

export const getStudents = async (params = {}) => {
  await delay();
  let students = getStoredStudents();
  
  // Filter
  if (params.search) {
    const q = params.search.toLowerCase();
    students = students.filter(s => 
      s.fullName.toLowerCase().includes(q) || 
      s.rollNumber.toLowerCase().includes(q) || 
      s.email.toLowerCase().includes(q)
    );
  }
  if (params.department) students = students.filter(s => s.department === params.department);
  if (params.year) students = students.filter(s => s.year === params.year);
  if (params.gender) students = students.filter(s => s.gender === params.gender);
  
  // Sort
  const sortBy = params.sortBy || 'createdAt';
  const sortOrder = params.sortOrder === 'asc' ? 1 : -1;
  students.sort((a, b) => {
    if (a[sortBy] < b[sortBy]) return -1 * sortOrder;
    if (a[sortBy] > b[sortBy]) return 1 * sortOrder;
    return 0;
  });
  
  // Paginate
  const page = parseInt(params.page) || 1;
  const limit = parseInt(params.limit) || 10;
  const total = students.length;
  const totalPages = Math.ceil(total / limit);
  const start = (page - 1) * limit;
  const paginatedStudents = students.slice(start, start + limit);
  
  return {
    data: {
      students: paginatedStudents,
      pagination: { total, page, limit, totalPages, hasNextPage: page < totalPages, hasPrevPage: page > 1 }
    }
  };
};

export const getStudentById = async (id) => {
  await delay();
  const student = getStoredStudents().find(s => s._id === id);
  if (!student) return Promise.reject({ response: { data: { error: 'Not found' } } });
  return { data: { student } };
};

export const createStudent = async (formData) => {
  await delay();
  const students = getStoredStudents();
  
  const rollNumber = formData.get('rollNumber');
  if (students.find(s => s.rollNumber === rollNumber)) {
    return Promise.reject({ response: { data: { error: 'Roll number already exists' } } });
  }
  
  const newStudent = {
    _id: 's' + Date.now(),
    createdAt: new Date().toISOString(),
  };
  for (let [key, value] of formData.entries()) {
    if (key !== 'profileImage') newStudent[key] = value;
  }
  newStudent.attendancePercentage = parseInt(newStudent.attendancePercentage) || 0;
  
  students.unshift(newStudent);
  saveStoredStudents(students);
  return { data: { message: 'Created', student: newStudent } };
};

export const updateStudent = async (id, formData) => {
  await delay();
  const students = getStoredStudents();
  const index = students.findIndex(s => s._id === id);
  if (index === -1) return Promise.reject({ response: { data: { error: 'Not found' } } });
  
  for (let [key, value] of formData.entries()) {
    if (key !== 'profileImage') students[index][key] = value;
  }
  students[index].attendancePercentage = parseInt(students[index].attendancePercentage) || 0;
  
  saveStoredStudents(students);
  return { data: { message: 'Updated', student: students[index] } };
};

export const deleteStudent = async (id) => {
  await delay();
  const students = getStoredStudents().filter(s => s._id !== id);
  saveStoredStudents(students);
  return { data: { message: 'Deleted' } };
};

export const bulkDeleteStudents = async (ids) => {
  await delay();
  const students = getStoredStudents().filter(s => !ids.includes(s._id));
  saveStoredStudents(students);
  return { data: { message: 'Deleted' } };
};

export const searchStudents = async (q) => {
  await delay(200);
  if (!q) return { data: { students: [] } };
  const query = q.toLowerCase();
  const students = getStoredStudents().filter(s => 
    s.fullName.toLowerCase().includes(query) || 
    s.rollNumber.toLowerCase().includes(query) || 
    s.email.toLowerCase().includes(query)
  ).slice(0, 8);
  return { data: { students } };
};

export const getStats = async () => {
  await delay();
  const students = getStoredStudents();
  
  const depts = {};
  let male = 0, female = 0, other = 0;
  
  students.forEach(s => {
    depts[s.department] = (depts[s.department] || 0) + 1;
    if (s.gender === 'Male') male++;
    else if (s.gender === 'Female') female++;
    else other++;
  });
  
  const departmentStats = Object.keys(depts).map(k => ({ _id: k, count: depts[k] })).sort((a,b) => b.count - a.count);
  
  return {
    data: {
      totalStudents: students.length,
      totalDepartments: Object.keys(depts).length,
      maleCount: male,
      femaleCount: female,
      otherCount: other,
      departmentStats,
      recentStudents: [...students].sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5)
    }
  };
};

export const exportCSV = async (params) => {
  await delay();
  const content = "Mock,CSV,Export\n1,2,3";
  const blob = new Blob([content], { type: 'text/csv' });
  return { data: blob };
};
