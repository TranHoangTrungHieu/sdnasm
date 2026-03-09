import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import API from '../services/api'
import { loginSuccess } from '../store/authSlice'
import Toast from '../components/Toast'

const Login = () => {
    const [formData, setFormData] = useState({ username: '', password: '' })
    const [toast, setToast] = useState(null)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const { data } = await API.post('/auth/login', formData)
            dispatch(loginSuccess(data))
            setToast({ message: 'Welcome back!', type: 'success' })
            setTimeout(() => navigate('/'), 1000)
        } catch (err) {
            setToast({ message: err.response?.data?.message || 'Login failed', type: 'error' })
        }
    }

    return (
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
            <div className="card shadow-lg border-0 p-4" style={{ maxWidth: '400px', width: '100%', borderRadius: '20px' }}>
                <div className="text-center mb-4">
                    <h2 className="fw-bold text-primary">Login</h2>
                    <p className="text-muted small">Enter your credentials to access your account</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label small fw-semibold">Username</label>
                        <div className="input-group">
                            <span className="input-group-text bg-light border-0"><i className="bi bi-person text-muted"></i></span>
                            <input
                                type="text"
                                className="form-control bg-light border-0 shadow-none"
                                placeholder="Username"
                                value={formData.username}
                                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                required
                            />
                        </div>
                    </div>
                    <div className="mb-4">
                        <label className="form-label small fw-semibold">Password</label>
                        <div className="input-group">
                            <span className="input-group-text bg-light border-0"><i className="bi bi-lock text-muted"></i></span>
                            <input
                                type="password"
                                className="form-control bg-light border-0 shadow-none"
                                placeholder="Password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required
                            />
                        </div>
                    </div>
                    <button type="submit" className="btn btn-primary w-100 py-2 mb-3 shadow-sm rounded-pill">
                        Sign In
                    </button>
                </form>

                <div className="text-center mt-3">
                    <p className="small text-muted mb-0">Don't have an account?</p>
                    <Link to="/signup" className="text-primary fw-semibold text-decoration-none small">
                        Create an account
                    </Link>
                </div>
            </div>
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
        </div>
    )
}

export default Login
