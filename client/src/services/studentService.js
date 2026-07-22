import api from './api';

export const getStudents = (params) => api.get('/students', { params });
export const getStudentById = (id) => api.get(`/students/${id}`);
export const createStudent = (formData) =>
  api.post('/students', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
export const updateStudent = (id, formData) =>
  api.put(`/students/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
export const deleteStudent = (id) => api.delete(`/students/${id}`);
export const bulkDeleteStudents = (ids) => api.delete('/students/bulk', { data: { ids } });
export const searchStudents = (q) => api.get('/students/search', { params: { q } });
export const getStats = () => api.get('/students/stats');
export const exportCSV = (params) =>
  api.get('/students/export', { params, responseType: 'blob' });
