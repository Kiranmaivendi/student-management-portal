import React, { useState, useRef } from 'react';
import useAuth from '../hooks/useAuth';
import { updateProfile } from '../services/authService';
import { getErrorMessage, getImageUrl, getInitials, validatePasswordStrength } from '../utils/helpers';
import { toast } from 'react-toastify';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    password: '',
    confirmPassword: ''
  });
  const [avatar, setAvatar] = useState(null);
  const [preview, setPreview] = useState(user?.profilePicture ? getImageUrl(user.profilePicture) : null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const fileRef = useRef();

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email.';
    if (form.password) {
      const msg = validatePasswordStrength(form.password);
      if (msg) e.password = msg;
      if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match.';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) { setAvatar(file); setPreview(URL.createObjectURL(file)); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    const data = new FormData();
    data.append('name', form.name);
    data.append('email', form.email);
    if (form.password) data.append('password', form.password);
    if (avatar) data.append('profilePicture', avatar);
    try {
      const res = await updateProfile(data);
      updateUser(res.data.user);
      toast.success('Profile updated successfully!');
      setForm(f => ({ ...f, password: '', confirmPassword: '' }));
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page-enter">
      <div className="mb-4">
        <h4 className="mb-0 fw-bold" style={{ color: 'var(--foreground)' }}>My Profile</h4>
        <p className="mb-0 text-muted" style={{ fontSize: '0.82rem' }}>Manage your account information</p>
      </div>

      <div className="row g-4">
        {/* Left — Avatar */}
        <div className="col-12 col-lg-3">
          <div className="card">
            <div className="card-body text-center py-4">
              <div className="mb-3">
                {preview
                  ? <img src={preview} alt="" style={{ width: 96, height: 96, borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--border)' }} />
                  : (
                    <div style={{ width: 96, height: 96, borderRadius: '50%', background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', fontSize: '2rem', fontWeight: 700 }}>
                      {getInitials(user?.name)}
                    </div>
                  )
                }
              </div>
              <h6 className="fw-bold mb-1" style={{ color: 'var(--foreground)' }}>{user?.name}</h6>
              <span className="badge" style={{ background: user?.role === 'admin' ? 'var(--primary)' : 'var(--secondary)', color: '#fff', fontSize: '0.72rem' }}>
                {user?.role?.toUpperCase()}
              </span>
              <div className="mt-3">
                <button type="button" className="btn btn-sm w-100"
                  style={{ border: '1px solid var(--border)', background: 'var(--muted)', color: 'var(--foreground)', fontSize: '0.82rem' }}
                  onClick={() => fileRef.current.click()}>
                  <i className="bi bi-camera-fill me-2" />Change Photo
                </button>
                <input ref={fileRef} type="file" accept="image/*" className="d-none" onChange={handleImageChange} />
              </div>
            </div>
          </div>
        </div>

        {/* Right — Form */}
        <div className="col-12 col-lg-9">
          <form onSubmit={handleSubmit} noValidate>
            {/* Basic Info */}
            <div className="card mb-3">
              <div className="card-header-custom">
                <h6 className="card-title-custom"><i className="bi bi-person-circle me-2" />Basic Information</h6>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <label className="form-label">Full Name</label>
                    <div className="input-group">
                      <span className="input-group-text"><i className="bi bi-person" /></span>
                      <input type="text" name="name" className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                        value={form.name} onChange={handleChange} placeholder="Your full name" />
                      {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <label className="form-label">Email Address</label>
                    <div className="input-group">
                      <span className="input-group-text"><i className="bi bi-envelope" /></span>
                      <input type="email" name="email" className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        value={form.email} onChange={handleChange} placeholder="your@email.com" />
                      {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Change Password */}
            <div className="card mb-4">
              <div className="card-header-custom">
                <h6 className="card-title-custom"><i className="bi bi-key-fill me-2" />Change Password</h6>
                <span style={{ fontSize: '0.75rem', color: '#6c757d' }}>Leave blank to keep current password</span>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <label className="form-label">New Password</label>
                    <div className="input-group">
                      <span className="input-group-text"><i className="bi bi-lock" /></span>
                      <input type={showPass ? 'text' : 'password'} name="password"
                        className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                        value={form.password} onChange={handleChange} placeholder="New password…" autoComplete="new-password" />
                      <button type="button" className="input-group-text" onClick={() => setShowPass(p => !p)}>
                        <i className={`bi ${showPass ? 'bi-eye-slash' : 'bi-eye'}`} />
                      </button>
                      {errors.password && <div className="invalid-feedback d-block">{errors.password}</div>}
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <label className="form-label">Confirm New Password</label>
                    <div className="input-group">
                      <span className="input-group-text"><i className="bi bi-lock-fill" /></span>
                      <input type={showPass ? 'text' : 'password'} name="confirmPassword"
                        className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
                        value={form.confirmPassword} onChange={handleChange} placeholder="Repeat new password…" />
                      {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="d-flex justify-content-end gap-3">
              <button type="submit" className="btn btn-primary-custom px-5" disabled={saving}>
                {saving
                  ? <><span className="spinner-border spinner-border-sm me-2" />Saving…</>
                  : <><i className="bi bi-check2-circle me-2" />Save Changes</>
                }
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
