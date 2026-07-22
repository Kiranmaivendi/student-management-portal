import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="d-flex flex-column align-items-center justify-content-center" style={{ minHeight: '100vh', background: 'var(--background)' }}>
    <div style={{ textAlign: 'center', maxWidth: 420, padding: '2rem' }}>
      <div style={{ fontSize: '6rem', fontWeight: 800, color: 'var(--primary)', lineHeight: 1 }}>404</div>
      <div style={{ width: 60, height: 4, background: 'var(--accent)', borderRadius: 2, margin: '1rem auto' }} />
      <h4 className="fw-bold mb-2" style={{ color: 'var(--foreground)' }}>Page Not Found</h4>
      <p className="text-muted mb-4" style={{ fontSize: '0.88rem' }}>
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link to="/dashboard" className="btn btn-primary-custom px-5">
        <i className="bi bi-house-fill me-2" />Back to Dashboard
      </Link>
    </div>
  </div>
);

export default NotFound;
