import { initializeMockData } from '../mockData';

initializeMockData();

const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

export const registerUser = async (data) => {
  await delay();
  const users = JSON.parse(localStorage.getItem('mock_users') || '[]');
  if (users.find(u => u.email === data.email)) {
    return Promise.reject({ response: { data: { error: 'Email already exists' } } });
  }
  const newUser = {
    _id: 'u' + Date.now(),
    name: data.name,
    email: data.email,
    password: data.password,
    role: data.role || 'user',
    profilePicture: null
  };
  users.push(newUser);
  localStorage.setItem('mock_users', JSON.stringify(users));
  
  const token = 'mock-jwt-token-' + newUser._id;
  return { data: { message: 'Registration successful', token, user: newUser } };
};

export const loginUser = async (data) => {
  await delay();
  const users = JSON.parse(localStorage.getItem('mock_users') || '[]');
  const user = users.find(u => u.email === data.email && u.password === data.password);
  
  if (!user) {
    return Promise.reject({ response: { data: { error: 'Invalid email or password' } } });
  }
  
  const token = 'mock-jwt-token-' + user._id;
  return { data: { message: 'Login successful', token, user } };
};

export const getProfile = async () => {
  await delay(200);
  const token = localStorage.getItem('token');
  if (!token) return Promise.reject({ response: { status: 401 } });
  
  const userId = token.split('mock-jwt-token-')[1];
  const users = JSON.parse(localStorage.getItem('mock_users') || '[]');
  const user = users.find(u => u._id === userId);
  
  if (!user) return Promise.reject({ response: { status: 401 } });
  return { data: { user } };
};

export const updateProfile = async (formData) => {
  await delay();
  const token = localStorage.getItem('token');
  const userId = token.split('mock-jwt-token-')[1];
  
  const users = JSON.parse(localStorage.getItem('mock_users') || '[]');
  const userIndex = users.findIndex(u => u._id === userId);
  
  if (userIndex === -1) return Promise.reject({ response: { status: 401 } });
  
  // Note: formData in browser preview. We'll just update basic fields for mock
  if (formData.get('name')) users[userIndex].name = formData.get('name');
  if (formData.get('email')) users[userIndex].email = formData.get('email');
  if (formData.get('password')) users[userIndex].password = formData.get('password');
  
  localStorage.setItem('mock_users', JSON.stringify(users));
  return { data: { message: 'Profile updated', user: users[userIndex] } };
};
