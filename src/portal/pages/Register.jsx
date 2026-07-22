import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../services/authService';
import useAuth from '../hooks/useAuth';
import { getErrorMessage, validatePasswordStrength } from '../utils/helpers';
import { toast } from 'react-toastify';

const Register = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', role: 'user' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const getPasswordStrengthLevel = (password) => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 6) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^a-zA-Z\d]/.test(password)) score++;
    return score;
  };

  const strengthLevel = getPasswordStrengthLevel(form.password);
  const strengthColors = ['', '#dc3545', '#fd7e14', '#ffc107', '#20c997', '#198754'];
  const strengthLabels = ['', 'Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required.';
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.password) e.password = 'Password is required.';
    else {
      const msg = validatePasswordStrength(form.password);
      if (msg) e.password = msg;
    }
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors(er => ({ ...er, [e.target.name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await registerUser({ name: form.name, email: form.email, password: form.password, role: form.role });
      login(res.data.user, res.data.token);
      toast.success('Account created successfully!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-left">
        <div className="brand-icon"><i className="bi bi-mortarboard-fill" /></div>
        <h1>Create Your Account</h1>
        <p>Join the Student Management Portal to access a comprehensive academic records management system for your institution.</p>
        <ul className="features-list">
          <li><i className="bi bi-shield-check-fill" /> Secure JWT Authentication</li>
          <li><i className="bi bi-person-badge-fill" /> Role-based Access (Admin/User)</li>
          <li><i className="bi bi-graph-up-arrow" /> Real-time Dashboard Analytics</li>
          <li><i className="bi bi-file-earmark-spreadsheet-fill" /> CSV Export Functionality</li>
        </ul>
      </div>

      <div className="auth-right" style={{ overflowY: 'auto' }}>
        <div className="auth-form-box">
          <h2>Create Account</h2>
          <p className="text-muted mb-4" style={{ fontSize: '0.88rem' }}>Fill in the details below to register</p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <div className="input-group">
                <span className="input-group-text"><i className="bi bi-person" /></span>
                <input type="text" name="name" className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                  placeholder="John Smith" value={form.name} onChange={handleChange} />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <div className="input-group">
                <span className="input-group-text"><i className="bi bi-envelope" /></span>
                <input type="email" name="email" className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  placeholder="you@example.com" value={form.email} onChange={handleChange} autoComplete="email" />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>
            </div>

            <div className="mb-1">
              <label className="form-label">Password</label>
              <div className="input-group">
                <span className="input-group-text"><i className="bi bi-lock" /></span>
                <input type={showPass ? 'text' : 'password'} name="password"
                  className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                  placeholder="Min. 6 chars, upper, lower, number"
                  value={form.password} onChange={handleChange} autoComplete="new-password" />
                <button type="button" className="input-group-text" onClick={() => setShowPass(p => !p)}>
                  <i className={`bi ${showPass ? 'bi-eye-slash' : 'bi-eye'}`} />
                </button>
                {errors.password && <div className="invalid-feedback d-block">{errors.password}</div>}
              </div>
            </div>

            {form.password && (
              <div className="mb-3">
                <div className="d-flex gap-1 mt-1">
                  {[1,2,3,4,5].map(i => (
                    <div key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: i <= strengthLevel ? strengthColors[strengthLevel] : '#dee2e6', transition: 'background 0.2s' }} />
                  ))}
                </div>
                <div style={{ fontSize: '0.72rem', color: strengthColors[strengthLevel], fontWeight: 600, marginTop: 3 }}>
                  {strengthLabels[strengthLevel]}
                </div>
              </div>
            )}

            <div className="mb-3">
              <label className="form-label">Confirm Password</label>
              <div className="input-group">
                <span className="input-group-text"><i className="bi bi-lock-fill" /></span>
                <input type={showPass ? 'text' : 'password'} name="confirmPassword"
                  className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
                  placeholder="Re-enter password"
                  value={form.confirmPassword} onChange={handleChange} />
                {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label">Role</label>
              <select name="role" className="form-select" value={form.role} onChange={handleChange}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary-custom w-100" disabled={loading}>
              {loading
                ? <><span className="spinner-border spinner-border-sm me-2" />Creating account…</>
                : <><i className="bi bi-person-plus-fill me-2" />Create Account</>
              }
            </button>
          </form>

          <p className="text-center mt-4" style={{ fontSize: '0.85rem', color: '#6c757d' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 700 }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
