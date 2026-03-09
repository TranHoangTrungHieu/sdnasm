import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../store/authSlice'

const Navbar = () => {
    const { user, token } = useSelector((state) => state.auth)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogout = () => {
        dispatch(logout())
        navigate('/login')
    }

    return (
        <nav className="navbar navbar-expand-lg sticky-top">
            <div className="container">
                <Link className="navbar-brand d-flex align-items-center" to="/">
                    <div className="bg-primary text-white d-flex justify-content-center align-items-center me-2 shadow-sm" style={{ width: '36px', height: '36px', borderRadius: '10px' }}>
                        <i className="bi bi-lightning-fill"></i>
                    </div>
                    <span className="fs-4">SimpleQuiz</span>
                </Link>

                <button className="navbar-toggler border-0 shadow-none text-muted" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <i className="bi bi-list fs-1"></i>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto align-items-center">
                        {token ? (
                            <>
                                <li className="nav-item">
                                    <span className="nav-link text-muted pe-4 small d-none d-lg-block">
                                        Logged in as <span className="text-primary fw-bold">{user?.username}</span>
                                    </span>
                                </li>
                                {user?.role === 'admin' && (
                                    <li className="nav-item">
                                        <Link className="nav-link text-muted fw-medium px-3 me-2 hover-text-primary transition-all rounded-pill" to="/admin">
                                            <i className="bi bi-layers me-1"></i> Admin Dashboard
                                        </Link>
                                    </li>
                                )}
                                <li className="nav-item">
                                    <button className="btn btn-outline-danger px-4 rounded-pill fw-medium btn-sm" onClick={handleLogout}>
                                        <i className="bi bi-box-arrow-right me-1"></i> Logout
                                    </button>
                                </li>
                            </>
                        ) : (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link text-muted fw-medium px-4" to="/login">Login</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="btn btn-primary px-4 rounded-pill shadow-sm py-2 ms-2" to="/signup">
                                        Get Started <i className="bi bi-rocket-takeoff ms-1"></i>
                                    </Link>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
