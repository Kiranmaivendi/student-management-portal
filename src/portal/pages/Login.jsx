import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../services/authService';
import useAuth from '../hooks/useAuth';
import { getErrorMessage } from '../utils/helpers';
import { toast } from 'react-toastify';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.password) e.password = 'Password is required.';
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
      const res = await loginUser(form);
      login(res.data.user, res.data.token);
      toast.success('Welcome back, ' + res.data.user.name + '!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      {/* Left Panel */}
      <div className="auth-left">
        <div className="brand-icon"><i className="bi bi-mortarboard-fill" /></div>
        <h1>Student Management Portal</h1>
        <p>A professional academic records system for modern institutions. Manage students, track progress, and generate insights.</p>
        <ul className="features-list">
          <li><i className="bi bi-check-circle-fill" /> Complete Student CRUD Operations</li>
          <li><i className="bi bi-check-circle-fill" /> Advanced Search &amp; Filters</li>
          <li><i className="bi bi-check-circle-fill" /> Dashboard Analytics &amp; Charts</li>
          <li><i className="bi bi-check-circle-fill" /> CSV Export &amp; ID Card Preview</li>
          <li><i className="bi bi-check-circle-fill" /> Role-based Access Control</li>
        </ul>
      </div>

      {/* Right Panel */}
      <div className="auth-right">
        <div className="auth-form-box">
          <h2>Welcome Back</h2>
          <p className="text-muted mb-4" style={{ fontSize: '0.88rem' }}>
            Sign in to your account to continue
          </p>

          <form onSubmit={handleSubmit} noValidate>
            {/* Email */}
            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <div className="input-group">
                <span className="input-group-text"><i className="bi bi-envelope" /></span>
                <input
                  type="email"
                  name="email"
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="form-label">Password</label>
              <div className="input-group">
                <span className="input-group-text"><i className="bi bi-lock" /></span>
                <input
                  type={showPass ? 'text' : 'password'}
                  name="password"
                  className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                />
                <button type="button" className="input-group-text" style={{ cursor: 'pointer' }} onClick={() => setShowPass(p => !p)}>
                  <i className={`bi ${showPass ? 'bi-eye-slash' : 'bi-eye'}`} />
                </button>
                {errors.password && <div className="invalid-feedback">{errors.password}</div>}
              </div>
            </div>

            <button type="submit" className="btn btn-primary-custom w-100" disabled={loading}>
              {loading
                ? <><span className="spinner-border spinner-border-sm me-2" />Signing in…</>
                : <><i className="bi bi-box-arrow-in-right me-2" />Sign In</>
              }
            </button>
          </form>

          <p className="text-center mt-4" style={{ fontSize: '0.85rem', color: '#6c757d' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 700 }}>Register here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
