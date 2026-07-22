import { DEPARTMENTS, YEARS } from './utils/helpers';

const MOCK_USERS = [
  { _id: 'u1', name: 'Admin User', email: 'admin@example.com', password: 'Password1', role: 'admin' },
  { _id: 'u2', name: 'Regular User', email: 'user@example.com', password: 'Password1', role: 'user' }
];

const generateStudents = () => {
  const names = ['Aarav Patel', 'Diya Sharma', 'Vihaan Singh', 'Ananya Gupta', 'Aditya Kumar', 'Ishita Verma', 'Sai Reddy', 'Kavya Desai', 'Arjun Joshi', 'Riya Nair', 'Krishna Iyer', 'Neha Rao', 'Ayaan Menon', 'Zara Pillai', 'Rohan Chatterjee', 'Myra Nair', 'Dhruv Bhat', 'Avni Gowda', 'Aryan Hegde', 'Sara Varma'];
  const students = [];
  
  for (let i = 0; i < names.length; i++) {
    const dept = DEPARTMENTS[i % DEPARTMENTS.length];
    const year = YEARS[i % YEARS.length];
    const gender = i % 2 === 0 ? 'Male' : 'Female';
    
    students.push({
      _id: `s${i + 1}`,
      fullName: names[i],
      rollNumber: `CS2024${String(i + 1).padStart(3, '0')}`,
      email: `${names[i].split(' ')[0].toLowerCase()}@example.com`,
      phone: `+91 98765${String(i).padStart(5, '0')}`,
      department: dept,
      year: year,
      gender: gender,
      dateOfBirth: '2003-05-15T00:00:00.000Z',
      address: '123 Main Street, Bangalore, India',
      attendancePercentage: 60 + Math.floor(Math.random() * 40),
      createdAt: new Date(Date.now() - Math.random() * 10000000000).toISOString(),
      profileImage: null,
      createdBy: MOCK_USERS[0]
    });
  }
  return students;
};

export const initializeMockData = () => {
  if (!localStorage.getItem('mock_users')) {
    localStorage.setItem('mock_users', JSON.stringify(MOCK_USERS));
  }
  if (!localStorage.getItem('mock_students')) {
    localStorage.setItem('mock_students', JSON.stringify(generateStudents()));
  }
};
