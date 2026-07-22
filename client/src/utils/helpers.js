/**
 * Format date to readable string
 */
export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: '2-digit'
  });
};

/**
 * Get initials from full name
 */
export const getInitials = (name) => {
  if (!name) return '?';
  return name
    .split(' ')
    .map(n => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
};

/**
 * Get API base URL for image display
 */
export const getImageUrl = (imagePath) => {
  if (!imagePath) return null;
  if (imagePath.startsWith('http')) return imagePath;
  const base = process.env.REACT_APP_API_URL
    ? process.env.REACT_APP_API_URL.replace('/api', '')
    : '';
  return `${base}/${imagePath}`;
};

/**
 * Trigger browser file download from blob
 */
export const downloadBlob = (blob, filename) => {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};

/**
 * Extract error message from axios error
 */
export const getErrorMessage = (error) => {
  if (error?.response?.data?.error) return error.response.data.error;
  if (error?.response?.data?.errors?.length) {
    return error.response.data.errors.map(e => e.msg).join(', ');
  }
  return error?.message || 'An unexpected error occurred.';
};

export const DEPARTMENTS = [
  'Computer Science', 'Information Technology', 'Electronics', 'Mechanical',
  'Civil', 'Electrical', 'Chemical', 'Biotechnology', 'Mathematics',
  'Physics', 'Commerce', 'Arts'
];

export const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

export const validatePasswordStrength = (password) => {
  const rules = [
    { test: /.{6,}/, msg: 'At least 6 characters' },
    { test: /[A-Z]/, msg: 'At least one uppercase letter' },
    { test: /[a-z]/, msg: 'At least one lowercase letter' },
    { test: /\d/, msg: 'At least one number' }
  ];
  const failed = rules.filter(r => !r.test.test(password));
  return failed.length === 0 ? null : failed.map(r => r.msg).join(', ');
};
