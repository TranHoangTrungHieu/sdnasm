import React, { useEffect } from 'react';

const Toast = ({ message, type = 'success', onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000);
        return () => clearTimeout(timer);
    }, [onClose]);

    const bgColor = type === 'success' ? 'bg-success' : 'bg-danger';

    return (
        <div
            className={`toast show position-fixed bottom-0 end-0 m-3 text-white ${bgColor}`}
            style={{
                zIndex: 1050,
                borderRadius: '12px',
                border: 'none',
                boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'
            }}
        >
            <div className="d-flex align-items-center p-3">
                <div className="toast-body">
                    <i className={`bi ${type === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill'} me-2`}></i>
                    {message}
                </div>
                <button
                    type="button"
                    className="btn-close btn-close-white ms-auto me-2"
                    onClick={onClose}
                ></button>
            </div>
        </div>
    );
};

export default Toast;
