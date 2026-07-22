import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  getStudents, deleteStudent, bulkDeleteStudents, exportCSV
} from '../services/studentService';
import { getImageUrl, getInitials, formatDate, downloadBlob, getErrorMessage, DEPARTMENTS, YEARS } from '../utils/helpers';
import SkeletonTable from '../components/SkeletonTable';
import ConfirmModal from '../components/ConfirmModal';
import { toast } from 'react-toastify';

const LIMIT_OPTIONS = [10, 25, 50, 100];

const StudentList = () => {
  const navigate = useNavigate();

  // Filters & pagination
  const [params, setParams] = useState({
    page: 1, limit: 10, search: '', department: '', year: '', gender: '',
    sortBy: 'createdAt', sortOrder: 'desc'
  });
  const [searchInput, setSearchInput] = useState('');

  // Data
  const [students, setStudents] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);

  // Selection
  const [selected, setSelected] = useState([]);

  // Modals
  const [deleteTarget, setDeleteTarget] = useState(null);   // single delete id
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const [exporting, setExporting] = useState(false);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setSelected([]);
    try {
      const res = await getStudents(params);
      setStudents(res.data.students);
      setPagination(res.data.pagination);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => { fetchStudents(); }, [fetchStudents]);

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => {
      setParams(p => ({ ...p, search: searchInput, page: 1 }));
    }, 350);
    return () => clearTimeout(t);
  }, [searchInput]);

  const setFilter = (key, val) => setParams(p => ({ ...p, [key]: val, page: 1 }));
  const setSort = (col) => setParams(p => ({
    ...p, sortBy: col,
    sortOrder: p.sortBy === col && p.sortOrder === 'asc' ? 'desc' : 'asc',
    page: 1
  }));

  const SortIcon = ({ col }) => {
    if (params.sortBy !== col) return <i className="bi bi-arrow-down-up ms-1 text-muted" style={{ fontSize: '0.7rem' }} />;
    return <i className={`bi bi-sort-${params.sortOrder === 'asc' ? 'up' : 'down'}-alt ms-1`} style={{ fontSize: '0.7rem', color: 'var(--primary)' }} />;
  };

  // Selection
  const allSelected = students.length > 0 && selected.length === students.length;
  const toggleAll = () => setSelected(allSelected ? [] : students.map(s => s._id));
  const toggleOne = (id) => setSelected(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);

  // Single Delete
  const confirmDelete = async () => {
    setActionLoading(true);
    try {
      await deleteStudent(deleteTarget);
      toast.success('Student deleted.');
      setDeleteTarget(null);
      fetchStudents();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setActionLoading(false);
    }
  };

  // Bulk Delete
  const confirmBulkDelete = async () => {
    setActionLoading(true);
    try {
      await bulkDeleteStudents(selected);
      toast.success(`${selected.length} student(s) deleted.`);
      setShowBulkModal(false);
      fetchStudents();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setActionLoading(false);
    }
  };

  // CSV Export
  const handleExport = async () => {
    setExporting(true);
    try {
      const res = await exportCSV({ search: params.search, department: params.department, year: params.year, gender: params.gender });
      downloadBlob(res.data, 'students.csv');
      toast.success('CSV exported successfully.');
    } catch {
      toast.error('Export failed. Please try again.');
    } finally {
      setExporting(false);
    }
  };

  const AttendancePill = ({ pct }) => {
    const cls = pct >= 75 ? 'high' : pct >= 50 ? 'medium' : 'low';
    return (
      <div style={{ minWidth: 60 }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, marginBottom: 2 }}>{pct}%</div>
        <div className="attendance-bar"><div className={`attendance-fill ${cls}`} style={{ width: `${pct}%` }} /></div>
      </div>
    );
  };

  return (
    <div className="page-enter">
      {/* Page Header */}
      <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
        <div>
          <h4 className="mb-0 fw-bold" style={{ color: 'var(--foreground)' }}>Students</h4>
          <p className="mb-0 text-muted" style={{ fontSize: '0.82rem' }}>
            {pagination ? `${pagination.total} total record${pagination.total !== 1 ? 's' : ''}` : ''}
          </p>
        </div>
        <div className="d-flex gap-2 flex-wrap">
          {selected.length > 0 && (
            <button className="btn btn-danger btn-sm d-flex align-items-center gap-1"
              onClick={() => setShowBulkModal(true)}>
              <i className="bi bi-trash3-fill" />{selected.length} Delete
            </button>
          )}
          <button className="btn btn-sm d-flex align-items-center gap-2"
            style={{ border: '1px solid var(--border)', background: 'var(--muted)', color: 'var(--foreground)' }}
            onClick={handleExport} disabled={exporting}>
            {exporting
              ? <><span className="spinner-border spinner-border-sm" /> Exporting…</>
              : <><i className="bi bi-file-earmark-spreadsheet" /> Export CSV</>
            }
          </button>
          <Link to="/students/add" className="btn btn-primary-custom btn-sm d-flex align-items-center gap-2">
            <i className="bi bi-person-plus-fill" /><span className="d-none d-sm-inline">Add Student</span>
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="card mb-3">
        <div className="card-body py-3">
          <div className="row g-2 align-items-end">
            <div className="col-12 col-md-4">
              <label className="form-label mb-1">Search</label>
              <div className="input-group">
                <span className="input-group-text"><i className="bi bi-search" /></span>
                <input type="text" className="form-control" placeholder="Name, roll no, email…"
                  value={searchInput} onChange={e => setSearchInput(e.target.value)} />
                {searchInput && (
                  <button className="input-group-text" style={{ cursor: 'pointer' }}
                    onClick={() => { setSearchInput(''); }}>
                    <i className="bi bi-x" />
                  </button>
                )}
              </div>
            </div>
            <div className="col-6 col-md-2">
              <label className="form-label mb-1">Department</label>
              <select className="form-select" value={params.department} onChange={e => setFilter('department', e.target.value)}>
                <option value="">All</option>
                {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div className="col-6 col-md-2">
              <label className="form-label mb-1">Year</label>
              <select className="form-select" value={params.year} onChange={e => setFilter('year', e.target.value)}>
                <option value="">All</option>
                {YEARS.map(y => <option key={y}>{y}</option>)}
              </select>
            </div>
            <div className="col-6 col-md-2">
              <label className="form-label mb-1">Gender</label>
              <select className="form-select" value={params.gender} onChange={e => setFilter('gender', e.target.value)}>
                <option value="">All</option>
                {['Male','Female','Other'].map(g => <option key={g}>{g}</option>)}
              </select>
            </div>
            <div className="col-6 col-md-2">
              <label className="form-label mb-1">Per Page</label>
              <select className="form-select" value={params.limit}
                onChange={e => setParams(p => ({ ...p, limit: +e.target.value, page: 1 }))}>
                {LIMIT_OPTIONS.map(n => <option key={n}>{n}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card">
        <div className="table-responsive">
          <table className="table table-custom mb-0">
            <thead>
              <tr>
                <th style={{ width: 40 }}>
                  <input type="checkbox" className="form-check-input" checked={allSelected} onChange={toggleAll} />
                </th>
                <th style={{ cursor: 'pointer' }} onClick={() => setSort('fullName')}>
                  Student <SortIcon col="fullName" />
                </th>
                <th style={{ cursor: 'pointer' }} onClick={() => setSort('rollNumber')}>
                  Roll No. <SortIcon col="rollNumber" />
                </th>
                <th className="d-none d-lg-table-cell">Department</th>
                <th className="d-none d-md-table-cell">Year</th>
                <th className="d-none d-xl-table-cell">Attendance</th>
                <th style={{ cursor: 'pointer' }} onClick={() => setSort('createdAt')}>
                  <span className="d-none d-md-inline">Added <SortIcon col="createdAt" /></span>
                  <span className="d-md-none">Info</span>
                </th>
                <th style={{ width: 100 }}>Actions</th>
              </tr>
            </thead>
            {loading ? (
              <SkeletonTable rows={params.limit > 10 ? 10 : params.limit} cols={8} />
            ) : (
              <tbody>
                {students.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center py-5">
                      <i className="bi bi-inbox" style={{ fontSize: '2.5rem', color: '#ccc', display: 'block', marginBottom: 8 }} />
                      <div className="text-muted">No students found.</div>
                      <Link to="/students/add" className="btn btn-primary-custom btn-sm mt-3">
                        <i className="bi bi-person-plus-fill me-2" />Add First Student
                      </Link>
                    </td>
                  </tr>
                ) : students.map(s => (
                  <tr key={s._id} style={{ cursor: 'pointer' }}
                    onClick={() => navigate(`/students/${s._id}`)}>
                    <td onClick={e => e.stopPropagation()}>
                      <input type="checkbox" className="form-check-input"
                        checked={selected.includes(s._id)}
                        onChange={() => toggleOne(s._id)} />
                    </td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        {s.profileImage
                          ? <img src={getImageUrl(s.profileImage)} alt="" className="student-avatar" />
                          : <div className="avatar-placeholder">{getInitials(s.fullName)}</div>
                        }
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{s.fullName}</div>
                          <div style={{ fontSize: '0.72rem', color: '#6c757d' }}>{s.email}</div>
                        </div>
                      </div>
                    </td>
                    <td><span className="badge-dept">{s.rollNumber}</span></td>
                    <td className="d-none d-lg-table-cell" style={{ fontSize: '0.82rem' }}>{s.department}</td>
                    <td className="d-none d-md-table-cell"><span className="badge-year">{s.year}</span></td>
                    <td className="d-none d-xl-table-cell">
                      <AttendancePill pct={s.attendancePercentage || 0} />
                    </td>
                    <td style={{ fontSize: '0.8rem', color: '#6c757d' }}>{formatDate(s.createdAt)}</td>
                    <td onClick={e => e.stopPropagation()}>
                      <div className="d-flex gap-1">
                        <Link to={`/students/${s._id}`} className="btn-sm-icon view" title="View">
                          <i className="bi bi-eye" />
                        </Link>
                        <Link to={`/students/${s._id}/edit`} className="btn-sm-icon edit" title="Edit">
                          <i className="bi bi-pencil" />
                        </Link>
                        <button className="btn-sm-icon danger" title="Delete"
                          onClick={() => setDeleteTarget(s._id)}>
                          <i className="bi bi-trash3" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            )}
          </table>
        </div>

        {/* Pagination */}
        {pagination && pagination.totalPages > 1 && (
          <div className="d-flex align-items-center justify-content-between px-3 py-2 border-top" style={{ borderColor: 'var(--border)' }}>
            <span style={{ fontSize: '0.8rem', color: '#6c757d' }}>
              Page {pagination.page} of {pagination.totalPages}
            </span>
            <div className="d-flex gap-1">
              <button className="btn btn-sm" style={{ border: '1px solid var(--border)' }}
                onClick={() => setParams(p => ({ ...p, page: 1 }))} disabled={!pagination.hasPrevPage}>
                <i className="bi bi-chevron-double-left" />
              </button>
              <button className="btn btn-sm" style={{ border: '1px solid var(--border)' }}
                onClick={() => setParams(p => ({ ...p, page: p.page - 1 }))} disabled={!pagination.hasPrevPage}>
                <i className="bi bi-chevron-left" />
              </button>
              <button className="btn btn-sm" style={{ border: '1px solid var(--border)' }}
                onClick={() => setParams(p => ({ ...p, page: p.page + 1 }))} disabled={!pagination.hasNextPage}>
                <i className="bi bi-chevron-right" />
              </button>
              <button className="btn btn-sm" style={{ border: '1px solid var(--border)' }}
                onClick={() => setParams(p => ({ ...p, page: pagination.totalPages }))} disabled={!pagination.hasNextPage}>
                <i className="bi bi-chevron-double-right" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Delete Modals */}
      <ConfirmModal
        show={!!deleteTarget}
        title="Delete Student"
        message="Are you sure you want to delete this student? This action cannot be undone."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={actionLoading}
      />
      <ConfirmModal
        show={showBulkModal}
        title={`Delete ${selected.length} Students`}
        message={`You are about to permanently delete ${selected.length} selected student(s). This action cannot be undone.`}
        onConfirm={confirmBulkDelete}
        onCancel={() => setShowBulkModal(false)}
        loading={actionLoading}
      />
    </div>
  );
};

export default StudentList;
