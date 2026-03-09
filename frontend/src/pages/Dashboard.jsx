import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import API from '../services/api'
import { setQuizzes } from '../store/quizSlice'
import Toast from '../components/Toast'

const Dashboard = () => {
    const dispatch = useDispatch()
    const { list: quizzes } = useSelector((state) => state.quiz)
    const [loading, setLoading] = useState(true)
    const [toast, setToast] = useState(null)

    useEffect(() => {
        const fetchQuizzes = async () => {
            try {
                const { data } = await API.get('/quizzes')
                dispatch(setQuizzes(data))
            } catch (err) {
                setToast({ message: 'Failed to fetch quizzes', type: 'error' })
            } finally {
                setLoading(false)
            }
        }
        fetchQuizzes()
    }, [dispatch])

    if (loading) {
        return (
            <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        )
    }

    return (
        <div className="container py-5">
            <div className="mb-5 text-center">
                <h1 className="fw-bold display-5 mb-3">Welcome to <span className="text-primary">SimpleQuiz</span></h1>
                <p className="text-muted lead">Choose a challenge and test your knowledge!</p>
            </div>

            <div className="row g-4">
                {quizzes.map((quiz) => (
                    <div key={quiz._id} className="col-md-6 col-lg-4">
                        <div className="card border-0 shadow-sm h-100 overflow-hidden" style={{ borderRadius: '20px' }}>
                            <div className="card-body p-4 d-flex flex-column">
                                <div className="mb-3">
                                    <span className="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-2 rounded-pill small fw-bold">
                                        Quiz
                                    </span>
                                </div>
                                <h4 className="card-title fw-bold mb-2">{quiz.title}</h4>
                                <p className="card-text text-muted small flex-grow-1">
                                    {quiz.description || "Challenge yourself with this quiz and see how much you know about this topic."}
                                </p>
                                <div className="d-flex align-items-center justify-content-between mt-4">
                                    <div className="small text-muted">
                                        <i className="bi bi-question-circle me-1"></i>
                                        {quiz.questions?.length || 0} Questions
                                    </div>
                                    <Link to={`/quiz/${quiz._id}`} className="btn btn-primary px-4 rounded-pill shadow-sm">
                                        Start <i className="bi bi-arrow-right ms-1"></i>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
                {quizzes.length === 0 && (
                    <div className="col-12 text-center py-5">
                        <i className="bi bi-info-circle display-1 text-muted opacity-25"></i>
                        <p className="text-muted mt-3">No quizzes available right now. Check back later!</p>
                    </div>
                )}
            </div>
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
        </div>
    )
}

export default Dashboard
