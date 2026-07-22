import React from 'react';

const ConfirmModal = ({ show, title, message, onConfirm, onCancel, loading = false, danger = true }) => {
  if (!show) return null;
  return (
    <>
      <div className="modal fade show d-block" tabIndex="-1" role="dialog" style={{ background: 'rgba(0,0,0,0.5)' }}>
        <div className="modal-dialog modal-dialog-centered" style={{ maxWidth: 420 }}>
          <div className="modal-content border-0" style={{ borderRadius: 10 }}>
            <div className="modal-header border-0 pb-0">
              <h5 className="modal-title fw-bold" style={{ color: 'var(--foreground)' }}>
                {danger && <i className="bi bi-exclamation-triangle-fill text-danger me-2" />}
                {title || 'Confirm Action'}
              </h5>
              <button className="btn-close" onClick={onCancel} disabled={loading} />
            </div>
            <div className="modal-body pt-2 pb-3">
              <p className="mb-0" style={{ color: '#6c757d', fontSize: '0.9rem' }}>{message}</p>
            </div>
            <div className="modal-footer border-0 pt-0">
              <button className="btn btn-secondary btn-sm px-4" onClick={onCancel} disabled={loading}>
                Cancel
              </button>
              <button
                className={`btn btn-sm px-4 ${danger ? 'btn-danger' : 'btn-primary-custom'}`}
                onClick={onConfirm}
                disabled={loading}
              >
                {loading
                  ? <><span className="spinner-border spinner-border-sm me-2" />Processing…</>
                  : 'Confirm'
                }
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ConfirmModal;
