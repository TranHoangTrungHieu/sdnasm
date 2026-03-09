import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import API from '../services/api'
import Toast from '../components/Toast'

const Signup = () => {
    const [formData, setFormData] = useState({ username: '', password: '', role: 'user' })
    const [toast, setToast] = useState(null)
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await API.post('/auth/signup', formData)
            setToast({ message: 'Account created! Please login.', type: 'success' })
            setTimeout(() => navigate('/login'), 1500)
        } catch (err) {
            setToast({ message: err.response?.data?.message || 'Signup failed', type: 'error' })
        }
    }

    return (
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
            <div className="card shadow-lg border-0 p-4" style={{ maxWidth: '400px', width: '100%', borderRadius: '20px' }}>
                <div className="text-center mb-4">
                    <h2 className="fw-bold text-primary">Join Us</h2>
                    <p className="text-muted small">Create an account to start your quiz journey</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label small fw-semibold">Username</label>
                        <input
                            type="text"
                            className="form-control bg-light border-0 shadow-none"
                            placeholder="Pick a username"
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label small fw-semibold">Password</label>
                        <input
                            type="password"
                            className="form-control bg-light border-0 shadow-none"
                            placeholder="Choose a password"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="form-label small fw-semibold">I am a...</label>
                        <select className="form-select bg-light border-0 shadow-none" value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })}>
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>
                    <button type="submit" className="btn btn-primary w-100 py-2 mb-3 shadow-sm rounded-pill">
                        Sign Up
                    </button>
                </form>

                <div className="text-center mt-3">
                    <p className="small text-muted mb-0">Already have an account?</p>
                    <Link to="/login" className="text-primary fw-semibold text-decoration-none small">
                        Login here
                    </Link>
                </div>
            </div>
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
        </div>
    )
}

export default Signup
