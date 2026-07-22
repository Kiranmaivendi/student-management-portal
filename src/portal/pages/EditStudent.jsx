import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getStudentById, updateStudent } from '../services/studentService';
import { getErrorMessage, getImageUrl, getInitials, DEPARTMENTS, YEARS } from '../utils/helpers';
import Spinner from '../components/Spinner';
import { toast } from 'react-toastify';

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [profileImage, setProfileImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef();

  useEffect(() => {
    getStudentById(id)
      .then(res => {
        const s = res.data.student;
        setForm({
          fullName: s.fullName,
          rollNumber: s.rollNumber,
          email: s.email,
          phone: s.phone,
          department: s.department,
          year: s.year,
          gender: s.gender,
          dateOfBirth: s.dateOfBirth ? s.dateOfBirth.split('T')[0] : '',
          address: s.address,
          attendancePercentage: s.attendancePercentage || 0
        });
        if (s.profileImage) setPreview(getImageUrl(s.profileImage));
      })
      .catch(() => toast.error('Failed to load student.'))
      .finally(() => setLoading(false));
  }, [id]);

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required.';
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.phone.trim()) e.phone = 'Phone number is required.';
    else if (!/^[+]?[\d\s\-().]{7,20}$/.test(form.phone)) e.phone = 'Enter a valid phone number.';
    if (!form.department) e.department = 'Department is required.';
    if (!form.year) e.year = 'Year is required.';
    if (!form.gender) e.gender = 'Gender is required.';
    if (!form.dateOfBirth) e.dateOfBirth = 'Date of birth is required.';
    if (!form.address.trim()) e.address = 'Address is required.';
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
    if (file) { setProfileImage(file); setPreview(URL.createObjectURL(file)); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => data.append(k, v));
    if (profileImage) data.append('profileImage', profileImage);
    try {
      await updateStudent(id, data);
      toast.success('Student updated successfully!');
      navigate(`/students/${id}`);
    } catch (err) {
      const msg = getErrorMessage(err);
      toast.error(msg);
      if (msg.toLowerCase().includes('email')) setErrors(p => ({ ...p, email: msg }));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Spinner text="Loading student data…" />;
  if (!form) return <div className="alert alert-danger">Failed to load student data.</div>;

  const Field = ({ label, name, type = 'text', placeholder, children }) => (
    <div className="mb-3">
      <label className="form-label">{label}<span className="text-danger ms-1">*</span></label>
      {children || (
        <input type={type} name={name} className={`form-control ${errors[name] ? 'is-invalid' : ''}`}
          placeholder={placeholder} value={form[name]} onChange={handleChange} />
      )}
      {errors[name] && <div className="invalid-feedback d-block">{errors[name]}</div>}
    </div>
  );

  return (
    <div className="page-enter">
      <div className="d-flex align-items-center gap-3 mb-4">
        <button className="btn btn-sm" style={{ border: '1px solid var(--border)', background: 'var(--muted)' }}
          onClick={() => navigate(-1)}>
          <i className="bi bi-arrow-left" />
        </button>
        <div>
          <h4 className="mb-0 fw-bold" style={{ color: 'var(--foreground)' }}>Edit Student</h4>
          <p className="mb-0 text-muted" style={{ fontSize: '0.82rem' }}>Update student information</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="row g-4">
          {/* Profile Image */}
          <div className="col-12 col-lg-3">
            <div className="card">
              <div className="card-body text-center py-4">
                <div className="mb-3">
                  {preview
                    ? <img src={preview} alt="Preview" style={{ width: 100, height: 100, borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--border)' }} />
                    : (
                      <div style={{ width: 100, height: 100, borderRadius: '50%', background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', fontSize: '2rem', fontWeight: 700 }}>
                        {getInitials(form.fullName)}
                      </div>
                    )
                  }
                </div>
                <button type="button" className="btn btn-sm w-100"
                  style={{ border: '1px solid var(--border)', background: 'var(--muted)', color: 'var(--foreground)', fontSize: '0.82rem' }}
                  onClick={() => fileRef.current.click()}>
                  <i className="bi bi-camera-fill me-2" />Change Photo
                </button>
                <input ref={fileRef} type="file" accept="image/*" className="d-none" onChange={handleImageChange} />
                <div className="mt-3 p-2 rounded" style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: '0.72rem', color: '#6c757d', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Roll Number</div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--primary)' }}>{form.rollNumber}</div>
                  <div style={{ fontSize: '0.65rem', color: '#adb5bd', marginTop: 2 }}>Cannot be changed</div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="col-12 col-lg-9">
            <div className="card">
              <div className="card-header-custom">
                <h6 className="card-title-custom"><i className="bi bi-pencil-fill me-2" />Edit Information</h6>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-12 col-md-6"><Field label="Full Name" name="fullName" placeholder="e.g. John Smith" /></div>
                  <div className="col-12 col-md-6"><Field label="Email Address" name="email" type="email" placeholder="student@example.com" /></div>
                  <div className="col-12 col-md-6"><Field label="Phone Number" name="phone" placeholder="+91 9876543210" /></div>
                  <div className="col-12 col-md-6">
                    <Field label="Department" name="department">
                      <select name="department" className={`form-select ${errors.department ? 'is-invalid' : ''}`}
                        value={form.department} onChange={handleChange}>
                        <option value="">Select Department</option>
                        {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
                      </select>
                    </Field>
                  </div>
                  <div className="col-12 col-md-6">
                    <Field label="Year" name="year">
                      <select name="year" className={`form-select ${errors.year ? 'is-invalid' : ''}`}
                        value={form.year} onChange={handleChange}>
                        <option value="">Select Year</option>
                        {YEARS.map(y => <option key={y}>{y}</option>)}
                      </select>
                    </Field>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Gender<span className="text-danger ms-1">*</span></label>
                      <div className="d-flex gap-3">
                        {['Male','Female','Other'].map(g => (
                          <div key={g} className="form-check">
                            <input className={`form-check-input ${errors.gender ? 'is-invalid' : ''}`}
                              type="radio" name="gender" id={`eg-${g}`} value={g}
                              checked={form.gender === g} onChange={handleChange} />
                            <label className="form-check-label" htmlFor={`eg-${g}`}
                              style={{ fontSize: '0.88rem', textTransform: 'none', fontWeight: 400, letterSpacing: 0 }}>
                              {g}
                            </label>
                          </div>
                        ))}
                      </div>
                      {errors.gender && <div className="text-danger mt-1" style={{ fontSize: '0.8rem' }}>{errors.gender}</div>}
                    </div>
                  </div>
                  <div className="col-12 col-md-6"><Field label="Date of Birth" name="dateOfBirth" type="date" /></div>
                  <div className="col-12 col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Attendance %</label>
                      <div className="d-flex align-items-center gap-3">
                        <input type="range" className="form-range flex-grow-1" min={0} max={100}
                          name="attendancePercentage" value={form.attendancePercentage} onChange={handleChange} />
                        <span style={{ minWidth: 40, fontWeight: 700, fontSize: '0.88rem' }}>{form.attendancePercentage}%</span>
                      </div>
                    </div>
                  </div>
                  <div className="col-12">
                    <Field label="Address" name="address">
                      <textarea name="address" rows={3} className={`form-control ${errors.address ? 'is-invalid' : ''}`}
                        placeholder="Full address…" value={form.address} onChange={handleChange} />
                    </Field>
                  </div>
                </div>
                <div className="d-flex gap-3 justify-content-end mt-2">
                  <button type="button" className="btn btn-sm px-4"
                    style={{ border: '1px solid var(--border)', background: 'var(--muted)', color: 'var(--foreground)' }}
                    onClick={() => navigate(`/students/${id}`)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary-custom btn-sm px-4" disabled={saving}>
                    {saving
                      ? <><span className="spinner-border spinner-border-sm me-2" />Saving…</>
                      : <><i className="bi bi-check2-circle me-2" />Save Changes</>
                    }
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default EditStudent;
