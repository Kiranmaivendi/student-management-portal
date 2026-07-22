import React from 'react';

const Spinner = ({ fullPage = false, size = 'md', text = '' }) => {
  const sizeClass = size === 'sm' ? 'spinner-border-sm' : '';

  if (fullPage) {
    return (
      <div
        className="d-flex flex-column align-items-center justify-content-center"
        style={{ minHeight: '100vh', background: 'var(--background)' }}
      >
        <div
          className={`spinner-border ${sizeClass}`}
          role="status"
          style={{ color: 'var(--primary)', width: 40, height: 40 }}
        >
          <span className="visually-hidden">Loading…</span>
        </div>
        {text && <p className="mt-3 text-muted small">{text}</p>}
      </div>
    );
  }

  return (
    <div className="d-flex align-items-center justify-content-center py-5">
      <div
        className={`spinner-border ${sizeClass}`}
        role="status"
        style={{ color: 'var(--primary)' }}
      >
        <span className="visually-hidden">Loading…</span>
      </div>
      {text && <span className="ms-2 text-muted small">{text}</span>}
    </div>
  );
};

export default Spinner;
