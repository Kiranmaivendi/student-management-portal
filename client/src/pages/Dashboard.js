import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getStats } from '../services/studentService';
import { getImageUrl, getInitials, formatDate } from '../utils/helpers';
import Spinner from '../components/Spinner';
import {
  Chart as ChartJS, ArcElement, Tooltip, Legend,
  CategoryScale, LinearScale, BarElement, Title
} from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const StatCard = ({ icon, iconClass, value, label }) => (
  <div className="col-6 col-xl-3">
    <div className="stat-card">
      <div className={`stat-icon ${iconClass}`}><i className={`bi ${icon}`} /></div>
      <div>
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStats()
      .then(res => setStats(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner text="Loading dashboard…" />;
  if (!stats) return <div className="alert alert-warning">Failed to load dashboard data.</div>;

  // Gender doughnut chart
  const genderData = {
    labels: ['Male', 'Female', 'Other'],
    datasets: [{
      data: [stats.maleCount, stats.femaleCount, stats.otherCount],
      backgroundColor: ['#1E3A5F', '#B8860B', '#6c757d'],
      borderWidth: 0,
    }]
  };

  // Department bar chart (top 6)
  const topDepts = stats.departmentStats.slice(0, 6);
  const deptData = {
    labels: topDepts.map(d => d._id),
    datasets: [{
      label: 'Students',
      data: topDepts.map(d => d.count),
      backgroundColor: 'rgba(30,58,95,0.75)',
      borderRadius: 4,
      borderSkipped: false,
    }]
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, ticks: { stepSize: 1, font: { size: 11 } }, grid: { color: 'rgba(0,0,0,0.05)' } },
      x: { ticks: { font: { size: 10 } }, grid: { display: false } }
    }
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { font: { size: 11 }, padding: 12, boxWidth: 12 } }
    },
    cutout: '65%'
  };

  return (
    <div className="page-enter">
      {/* Page Header */}
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h4 className="mb-0 fw-bold" style={{ color: 'var(--foreground)' }}>Dashboard</h4>
          <p className="mb-0 text-muted" style={{ fontSize: '0.82rem' }}>Overview of student records and statistics</p>
        </div>
        <div className="d-flex gap-2">
          <Link to="/students/add" className="btn btn-primary-custom btn-sm d-flex align-items-center gap-2">
            <i className="bi bi-person-plus-fill" />
            <span className="d-none d-md-inline">Add Student</span>
          </Link>
          <Link to="/students" className="btn btn-sm d-flex align-items-center gap-2"
            style={{ border: '1px solid var(--border)', background: 'var(--muted)', color: 'var(--foreground)' }}>
            <i className="bi bi-people-fill" />
            <span className="d-none d-md-inline">View All</span>
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="row g-3 mb-4">
        <StatCard icon="bi-people-fill"         iconClass="primary" value={stats.totalStudents}   label="Total Students" />
        <StatCard icon="bi-building"             iconClass="accent"  value={stats.totalDepartments} label="Departments" />
        <StatCard icon="bi-gender-male"          iconClass="success" value={stats.maleCount}       label="Male Students" />
        <StatCard icon="bi-gender-female"        iconClass="info"    value={stats.femaleCount}     label="Female Students" />
      </div>

      {/* Charts Row */}
      <div className="row g-3 mb-4">
        {/* Department Bar Chart */}
        <div className="col-12 col-lg-8">
          <div className="card h-100">
            <div className="card-header-custom">
              <h6 className="card-title-custom"><i className="bi bi-bar-chart-fill me-2" style={{ color: 'var(--primary)' }} />Students by Department</h6>
            </div>
            <div className="card-body" style={{ height: 260 }}>
              {topDepts.length > 0
                ? <Bar data={deptData} options={barOptions} />
                : <div className="d-flex align-items-center justify-content-center h-100 text-muted">No data available</div>
              }
            </div>
          </div>
        </div>

        {/* Gender Doughnut */}
        <div className="col-12 col-lg-4">
          <div className="card h-100">
            <div className="card-header-custom">
              <h6 className="card-title-custom"><i className="bi bi-pie-chart-fill me-2" style={{ color: 'var(--accent)' }} />Gender Distribution</h6>
            </div>
            <div className="card-body d-flex align-items-center justify-content-center" style={{ height: 260 }}>
              {stats.totalStudents > 0
                ? <div style={{ width: 200, height: 200 }}><Doughnut data={genderData} options={doughnutOptions} /></div>
                : <div className="text-muted">No data available</div>
              }
            </div>
          </div>
        </div>
      </div>

      {/* Recent Students + Quick Actions */}
      <div className="row g-3">
        {/* Recent Students */}
        <div className="col-12 col-lg-8">
          <div className="card">
            <div className="card-header-custom">
              <h6 className="card-title-custom"><i className="bi bi-clock-history me-2" style={{ color: 'var(--primary)' }} />Recently Added Students</h6>
              <Link to="/students" style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600 }}>View all →</Link>
            </div>
            <div className="table-responsive">
              <table className="table table-custom mb-0">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th className="d-none d-md-table-cell">Roll No.</th>
                    <th className="d-none d-md-table-cell">Department</th>
                    <th>Added</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentStudents.length === 0 ? (
                    <tr><td colSpan={5} className="text-center text-muted py-4">No students yet.</td></tr>
                  ) : stats.recentStudents.map(s => (
                    <tr key={s._id}>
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
                      <td className="d-none d-md-table-cell"><span className="badge-dept">{s.rollNumber}</span></td>
                      <td className="d-none d-md-table-cell">{s.department}</td>
                      <td style={{ fontSize: '0.8rem', color: '#6c757d' }}>{formatDate(s.createdAt)}</td>
                      <td>
                        <Link to={`/students/${s._id}`} className="btn-sm-icon view" title="View">
                          <i className="bi bi-eye" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="col-12 col-lg-4">
          <div className="card">
            <div className="card-header-custom">
              <h6 className="card-title-custom"><i className="bi bi-lightning-fill me-2" style={{ color: 'var(--accent)' }} />Quick Actions</h6>
            </div>
            <div className="card-body d-flex flex-column gap-2 py-3">
              {[
                { to: '/students/add', icon: 'bi-person-plus-fill', label: 'Add New Student',      desc: 'Register a new student record',    color: 'var(--primary)' },
                { to: '/students',     icon: 'bi-people-fill',      label: 'Manage Students',       desc: 'View, edit, and manage all records', color: 'var(--accent)' },
                { to: '/profile',      icon: 'bi-person-gear',      label: 'Update Profile',        desc: 'Edit your account information',    color: '#198754' },
              ].map(item => (
                <Link key={item.to} to={item.to} className="d-flex align-items-center gap-3 p-3 rounded text-decoration-none"
                  style={{ border: '1px solid var(--border)', transition: 'all 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--muted)'}
                  onMouseLeave={e => e.currentTarget.style.background = ''}
                >
                  <div style={{ width: 40, height: 40, borderRadius: 8, background: `${item.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <i className={`bi ${item.icon}`} style={{ color: item.color, fontSize: '1rem' }} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--foreground)' }}>{item.label}</div>
                    <div style={{ fontSize: '0.75rem', color: '#6c757d' }}>{item.desc}</div>
                  </div>
                  <i className="bi bi-chevron-right ms-auto" style={{ color: '#6c757d', fontSize: '0.8rem' }} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
