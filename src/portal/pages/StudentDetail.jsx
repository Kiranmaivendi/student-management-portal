import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getStudentById, deleteStudent } from '../services/studentService';
import { getImageUrl, getInitials, formatDate, getErrorMessage } from '../utils/helpers';
import Spinner from '../components/Spinner';
import ConfirmModal from '../components/ConfirmModal';
import { toast } from 'react-toastify';

const StudentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDelete, setShowDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const printRef = useRef();

  useEffect(() => {
    getStudentById(id)
      .then(res => setStudent(res.data.student))
      .catch(() => toast.error('Failed to load student.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteStudent(id);
      toast.success('Student deleted successfully.');
      navigate('/students');
    } catch (err) {
      toast.error(getErrorMessage(err));
      setDeleting(false);
      setShowDelete(false);
    }
  };

  const handlePrint = () => window.print();

  const attendanceColor = (pct) => pct >= 75 ? '#198754' : pct >= 50 ? 'var(--accent)' : '#dc3545';

  if (loading) return <Spinner text="Loading student…" />;
  if (!student) return (
    <div className="text-center py-5">
      <i className="bi bi-person-x" style={{ fontSize: '3rem', color: '#ccc' }} />
      <h5 className="mt-3 text-muted">Student not found</h5>
      <Link to="/students" className="btn btn-primary-custom btn-sm mt-2">Back to List</Link>
    </div>
  );

  const InfoRow = ({ label, value, icon }) => (
    <div className="d-flex align-items-start gap-2 py-2" style={{ borderBottom: '1px solid var(--border)' }}>
      <i className={`bi ${icon}`} style={{ color: 'var(--primary)', marginTop: 2, fontSize: '0.9rem', width: 18, flexShrink: 0 }} />
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6c757d', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{label}</div>
        <div style={{ fontSize: '0.88rem', color: 'var(--foreground)', fontWeight: 500, wordBreak: 'break-word' }}>{value || 'N/A'}</div>
      </div>
    </div>
  );

  return (
    <div className="page-enter">
      {/* Header */}
      <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
        <div className="d-flex align-items-center gap-3">
          <button className="btn btn-sm" style={{ border: '1px solid var(--border)', background: 'var(--muted)' }}
            onClick={() => navigate('/students')}>
            <i className="bi bi-arrow-left" />
          </button>
          <div>
            <h4 className="mb-0 fw-bold" style={{ color: 'var(--foreground)' }}>Student Details</h4>
            <p className="mb-0 text-muted" style={{ fontSize: '0.82rem' }}>{student.rollNumber}</p>
          </div>
        </div>
        <div className="d-flex gap-2 no-print">
          <button className="btn btn-sm d-flex align-items-center gap-2"
            style={{ border: '1px solid var(--border)', background: 'var(--muted)', color: 'var(--foreground)' }}
            onClick={handlePrint}>
            <i className="bi bi-printer" /><span className="d-none d-sm-inline">Print ID</span>
          </button>
          <Link to={`/students/${id}/edit`} className="btn btn-sm btn-accent d-flex align-items-center gap-2">
            <i className="bi bi-pencil-fill" /><span className="d-none d-sm-inline">Edit</span>
          </Link>
          <button className="btn btn-sm btn-danger d-flex align-items-center gap-2" onClick={() => setShowDelete(true)}>
            <i className="bi bi-trash3-fill" /><span className="d-none d-sm-inline">Delete</span>
          </button>
        </div>
      </div>

      <div className="row g-4">
        {/* Left Column — Profile + ID Card */}
        <div className="col-12 col-lg-4">
          {/* Profile Card */}
          <div className="card mb-3">
            <div className="card-body text-center py-4">
              {student.profileImage
                ? <img src={getImageUrl(student.profileImage)} alt={student.fullName} style={{ width: 96, height: 96, borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--border)', marginBottom: 12 }} />
                : (
                  <div style={{ width: 96, height: 96, borderRadius: '50%', background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', fontSize: '2rem', fontWeight: 700 }}>
                    {getInitials(student.fullName)}
                  </div>
                )
              }
              <h5 className="fw-bold mb-1" style={{ color: 'var(--foreground)' }}>{student.fullName}</h5>
              <div><span className="badge-dept">{student.rollNumber}</span></div>
              <div className="mt-2">
                <span className="badge-year">{student.department}</span>
              </div>
              <div className="mt-3 p-3 rounded" style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}>
                <div style={{ fontSize: '0.72rem', color: '#6c757d', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 6 }}>Attendance</div>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, color: attendanceColor(student.attendancePercentage || 0) }}>
                  {student.attendancePercentage || 0}%
                </div>
                <div className="attendance-bar mt-1">
                  <div className={`attendance-fill ${(student.attendancePercentage || 0) >= 75 ? 'high' : (student.attendancePercentage || 0) >= 50 ? 'medium' : 'low'}`}
                    style={{ width: `${student.attendancePercentage || 0}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* ID Card Preview */}
          <div id="id-card-print" ref={printRef}>
            <div className="card mb-3" style={{ fontSize: '0.82rem' }}>
              <div className="card-header-custom">
                <h6 className="card-title-custom"><i className="bi bi-person-badge-fill me-2" />Student ID Card</h6>
              </div>
              <div className="card-body p-0">
                <div className="id-card">
                  <div className="id-card-accent-bar" />
                  <div className="id-card-header">
                    {student.profileImage
                      ? <img src={getImageUrl(student.profileImage)} alt="" className="avatar-lg" />
                      : (
                        <div className="avatar-lg" style={{ background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 700, color: '#fff' }}>
                          {getInitials(student.fullName)}
                        </div>
                      )
                    }
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '1rem' }}>{student.fullName}</div>
                      <div style={{ opacity: 0.7, fontSize: '0.78rem' }}>{student.rollNumber}</div>
                      <div style={{ opacity: 0.7, fontSize: '0.75rem', marginTop: 2 }}>{student.department}</div>
                    </div>
                  </div>
                  <div className="id-card-body">
                    <div className="id-card-field"><label>Year</label><span>{student.year}</span></div>
                    <div className="id-card-field"><label>Gender</label><span>{student.gender}</span></div>
                    <div className="id-card-field"><label>Phone</label><span>{student.phone}</span></div>
                    <div className="id-card-field"><label>Email</label><span style={{ wordBreak: 'break-all' }}>{student.email}</span></div>
                    <div className="id-card-field"><label>DOB</label><span>{formatDate(student.dateOfBirth)}</span></div>
                    <div className="id-card-field"><label>Issued</label><span>{formatDate(student.createdAt)}</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column — Info */}
        <div className="col-12 col-lg-8">
          <div className="card mb-3">
            <div className="card-header-custom">
              <h6 className="card-title-custom"><i className="bi bi-person-lines-fill me-2" />Personal Information</h6>
            </div>
            <div className="card-body">
              <div className="row g-0">
                <div className="col-12 col-md-6 pe-md-4">
                  <InfoRow label="Email"    value={student.email}              icon="bi-envelope-fill" />
                  <InfoRow label="Phone"    value={student.phone}              icon="bi-telephone-fill" />
                  <InfoRow label="Gender"   value={student.gender}             icon="bi-gender-ambiguous" />
                  <InfoRow label="Date of Birth" value={formatDate(student.dateOfBirth)} icon="bi-calendar-date-fill" />
                </div>
                <div className="col-12 col-md-6 ps-md-4">
                  <InfoRow label="Department" value={student.department}       icon="bi-building" />
                  <InfoRow label="Year"       value={student.year}             icon="bi-mortarboard-fill" />
                  <InfoRow label="Address"    value={student.address}          icon="bi-geo-alt-fill" />
                  <InfoRow label="Registered" value={formatDate(student.createdAt)} icon="bi-clock-fill" />
                </div>
              </div>
            </div>
          </div>

          {/* Created by */}
          {student.createdBy && (
            <div className="card">
              <div className="card-header-custom">
                <h6 className="card-title-custom"><i className="bi bi-shield-check me-2" />Record Metadata</h6>
              </div>
              <div className="card-body">
                <div className="d-flex align-items-center gap-3">
                  <div style={{ width: 40, height: 40, borderRadius: 8, background: 'var(--muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <i className="bi bi-person-check-fill" style={{ color: 'var(--primary)' }} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>Created by: <strong>{student.createdBy.name}</strong></div>
                    <div style={{ fontSize: '0.75rem', color: '#6c757d' }}>{student.createdBy.email}</div>
                  </div>
                  <div className="ms-auto text-muted" style={{ fontSize: '0.78rem' }}>{formatDate(student.createdAt)}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        show={showDelete}
        title="Delete Student"
        message={`Are you sure you want to delete ${student.fullName}? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setShowDelete(false)}
        loading={deleting}
      />
    </div>
  );
};

export default StudentDetail;
