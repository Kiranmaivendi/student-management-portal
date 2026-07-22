import React, { useState, useRef, useEffect } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { searchStudents } from '../services/studentService';
import { getImageUrl, getInitials } from '../utils/helpers';
import { toast } from 'react-toastify';

const NAV_ITEMS = [
  { label: 'Dashboard', icon: 'bi-speedometer2', to: '/dashboard' },
  { label: 'All Students', icon: 'bi-people-fill', to: '/students' },
  { label: 'Add Student', icon: 'bi-person-plus-fill', to: '/students/add' },
  { label: 'My Profile', icon: 'bi-person-circle', to: '/profile' }
];

const MainLayout = () => {
  const { user, logout, darkMode, toggleDarkMode } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef(null);
  const searchTimer = useRef(null);

  // Close suggestions on outside click
  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    clearTimeout(searchTimer.current);
    if (val.trim().length < 2) { setSuggestions([]); setShowSuggestions(false); return; }
    searchTimer.current = setTimeout(async () => {
      try {
        const res = await searchStudents(val);
        setSuggestions(res.data.students || []);
        setShowSuggestions(true);
      } catch { /* silent */ }
    }, 300);
  };

  const handleSuggestionClick = (student) => {
    setShowSuggestions(false);
    setSearchQuery('');
    navigate(`/students/${student._id}`);
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully.');
    navigate('/login');
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <>
      {/* Sidebar Overlay */}
      <div className={`sidebar-overlay ${sidebarOpen ? 'open' : ''}`} onClick={closeSidebar} />

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="d-flex align-items-center gap-2">
            <div style={{
              width: 36, height: 36, borderRadius: 8,
              background: 'rgba(184,134,11,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <i className="bi bi-mortarboard-fill" style={{ color: '#D4A017', fontSize: '1.1rem' }} />
            </div>
            <div>
              <h5 className="mb-0" style={{ fontSize: '0.95rem' }}>StudentPortal</h5>
              <small>Management System</small>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-label">Menu</div>
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={closeSidebar}
            >
              <i className={`bi ${item.icon}`} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="d-flex align-items-center gap-2">
            {user?.profilePicture
              ? <img src={getImageUrl(user.profilePicture)} alt="" className="student-avatar" />
              : <div className="avatar-placeholder" style={{ width: 28, height: 28, fontSize: '0.65rem' }}>{getInitials(user?.name)}</div>
            }
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user?.name}
              </div>
              <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)' }}>{user?.role}</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Wrapper */}
      <div className="main-wrapper">
        {/* Top Navbar */}
        <header className="top-navbar">
          <button
            className="btn btn-sm d-lg-none me-1"
            style={{ border: '1px solid var(--border)', borderRadius: 6 }}
            onClick={() => setSidebarOpen(true)}
          >
            <i className="bi bi-list" style={{ fontSize: '1.1rem' }} />
          </button>

          {/* Search */}
          <div className="search-wrapper flex-grow-1" style={{ maxWidth: 400 }} ref={searchRef}>
            <div className="input-group" style={{ height: 36 }}>
              <span className="input-group-text" style={{ background: 'var(--muted)' }}>
                <i className="bi bi-search" style={{ fontSize: '0.85rem' }} />
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Search students…"
                value={searchQuery}
                onChange={handleSearch}
                onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
                style={{ height: 36 }}
              />
            </div>
            {showSuggestions && suggestions.length > 0 && (
              <div className="search-suggestions">
                {suggestions.map(s => (
                  <div key={s._id} className="search-suggestion-item" onClick={() => handleSuggestionClick(s)}>
                    {s.profileImage
                      ? <img src={getImageUrl(s.profileImage)} alt="" className="student-avatar" />
                      : <div className="avatar-placeholder">{getInitials(s.fullName)}</div>
                    }
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{s.fullName}</div>
                      <div style={{ fontSize: '0.75rem', color: '#6c757d' }}>{s.rollNumber} · {s.department}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="d-flex align-items-center gap-2 ms-auto">
            {/* Dark Mode Toggle */}
            <button
              className="btn btn-sm"
              onClick={toggleDarkMode}
              title={darkMode ? 'Light mode' : 'Dark mode'}
              style={{ border: '1px solid var(--border)', borderRadius: 6, width: 36, height: 36, padding: 0, background: 'var(--muted)' }}
            >
              <i className={`bi ${darkMode ? 'bi-sun-fill' : 'bi-moon-fill'}`} style={{ fontSize: '0.85rem', color: 'var(--foreground)' }} />
            </button>

            {/* User Dropdown */}
            <div className="dropdown">
              <button
                className="btn btn-sm d-flex align-items-center gap-2"
                data-bs-toggle="dropdown"
                style={{ border: '1px solid var(--border)', borderRadius: 6, background: 'var(--muted)', height: 36, padding: '0 0.6rem' }}
              >
                {user?.profilePicture
                  ? <img src={getImageUrl(user.profilePicture)} alt="" className="student-avatar" style={{ width: 24, height: 24 }} />
                  : <div className="avatar-placeholder" style={{ width: 24, height: 24, fontSize: '0.6rem' }}>{getInitials(user?.name)}</div>
                }
                <span className="d-none d-md-inline" style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--foreground)' }}>
                  {user?.name?.split(' ')[0]}
                </span>
                <i className="bi bi-chevron-down" style={{ fontSize: '0.65rem', color: '#6c757d' }} />
              </button>
              <ul className="dropdown-menu dropdown-menu-end" style={{ minWidth: 180, borderRadius: 8, border: '1px solid var(--border)' }}>
                <li>
                  <div className="px-3 py-2 border-bottom">
                    <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--foreground)' }}>{user?.name}</div>
                    <div style={{ fontSize: '0.72rem', color: '#6c757d' }}>{user?.email}</div>
                  </div>
                </li>
                <li>
                  <button className="dropdown-item d-flex align-items-center gap-2 py-2" style={{ fontSize: '0.85rem' }}
                    onClick={() => navigate('/profile')}>
                    <i className="bi bi-person-circle text-primary" />Profile
                  </button>
                </li>
                <li><hr className="dropdown-divider my-1" /></li>
                <li>
                  <button className="dropdown-item d-flex align-items-center gap-2 py-2 text-danger" style={{ fontSize: '0.85rem' }}
                    onClick={handleLogout}>
                    <i className="bi bi-box-arrow-right" />Logout
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="main-content page-enter">
          <Outlet />
        </main>
      </div>
    </>
  );
};

export default MainLayout;
